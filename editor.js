const form = document.querySelector('#editor');
const fields = form.elements;
const get = id => document.getElementById(id);
const key = 'jry-post-draft-v1';
const names = ['heading','topic','slug','body'];
const link = get('publish');
function stamp() {
  return new Date(Date.now()+8*3600000).toISOString().slice(0,19).replace('T',' ');
}
function update() {
  link.hidden = true;
  get('fallback').hidden = true;
  get('status').textContent = '';
  get('path').textContent = '/posts/'+stamp().slice(0,10)+'/'+fields.slug.value+'/';
  for (const n of names) fields[n].setCustomValidity(fields[n].value.trim() ? '' : '请填写内容');
  if (fields.topic.value.trim() === '全部') fields.topic.setCustomValidity('“全部”用于显示所有文章，请换一个分类');
}
function saveDraft() {
  update();
  try {
    localStorage.setItem(key, JSON.stringify(Object.fromEntries(names.map(n=>[n,fields[n].value]))));
    get('save').textContent = '草稿已保存在此浏览器';
  } catch { get('save').textContent = '无法保存草稿，请下载备份'; }
}
try {
  const draft = JSON.parse(localStorage.getItem(key));
  if (draft) for(const n of names) fields[n].value = draft[n] || '';
  get('save').textContent = draft ? '已恢复本机草稿' : '草稿仅保存在此浏览器';
} catch { get('save').textContent = '草稿暂不可用'; }
if (!fields.slug.value) fields.slug.value = 'note-'+Date.now().toString(36);
update();
form.oninput = saveDraft;
get('clear').onclick = () => {
  if (!confirm('清空当前浏览器中的这篇草稿？已发布的文章不受影响。')) return;
  form.reset();
  fields.slug.value = 'note-'+Date.now().toString(36);
  saveDraft();
};
form.onsubmit = async e => {
  e.preventDefault();
  const date = stamp();
  const filename = date.slice(0,10)+'-'+fields.slug.value+'.md';
  const md = ['---','title: '+JSON.stringify(fields.heading.value.trim()),
    'topic: '+JSON.stringify(fields.topic.value.trim()),'date: '+date+' +0800','---','',
    fields.body.value.replace(/\{(?=\{|%)/g, "{% raw %}{{% endraw %}"),''].join('\n');
  const status = get('status');
  if (e.submitter?.value === 'download') {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([md],{type:'text/markdown;charset=utf-8'}));
    a.download = filename;
    a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),10000);
    status.textContent = '将 '+filename+' 上传到仓库的 _posts 目录即可发布。';
    return;
  }
  link.href = 'https://github.com/JRY666/JRY666.github.io/new/main/_posts?filename='+encodeURIComponent(filename);
  link.hidden = false;
  try {
    await navigator.clipboard.writeText(md);
    status.textContent = '已复制。下一步打开 GitHub，粘贴并提交 '+filename;
  } catch {
    const box = get('fallback');
    box.value = md;
    box.hidden = false;
    box.select();
    status.textContent = '请手动复制下方全文，再打开 GitHub。';
  }
};
const area = fields.body;
const snippets = {
  inline: ['$','O(n\\log n)','$'],
  block: ['\n\n$$\n','\\sum_{i=1}^{n} a_i','\n$$\n\n'],
  cpp: ['\n\n```cpp\n','// 在这里写 C++ 代码','\n```\n\n']
};
for (const button of form.querySelectorAll('[data-insert]')) {
  button.onclick = () => {
    const [left, hint, right] = snippets[button.dataset.insert];
    const start = area.selectionStart;
    const value = area.value.slice(start,area.selectionEnd) || hint;
    area.setRangeText(left+value+right,start,area.selectionEnd,'end');
    area.focus();
    area.setSelectionRange(start+left.length,start+left.length+value.length);
    saveDraft();
  };
}