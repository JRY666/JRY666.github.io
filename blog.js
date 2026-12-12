const $ = s => document.querySelector(s);
const posts = Array.from(document.querySelectorAll('#list a'), link => ({
  tag: link.dataset.topic, link, text: link.textContent.toLowerCase()
}));
const dialog = $('dialog'), article = $('article');
function show(title) {
  article.replaceChildren();
  const heading = document.createElement('h2');
  heading.textContent = title;
  article.append(heading);
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}
function rows(root, items) {
  root.replaceChildren();
  for (const item of items) root.append(item.link.cloneNode(true));
  if (!items.length) root.textContent = '没有找到相关文章，换个关键词试试。';
}
function filters(root, selected) {
  root.replaceChildren();
  for (const tag of new Set(['全部', ...posts.map(item => item.tag)])) {
    const button = document.createElement('button');
    button.textContent = tag;
    button.className = tag === selected ? 'chip active' : 'chip';
    button.onclick = () => {
      if (dialog.open) dialog.close();
      render(tag);
      $('#posts').scrollIntoView();
    };
    root.append(button);
  }
}
function render(tag) {
  filters($('#filters'),tag);
  rows($('#list'),posts.filter(item => tag === '全部' || item.tag === tag));
}
render('全部');
document.querySelectorAll('[data-open="about"]').forEach(button => button.onclick = () => {
  show('关于我');
  article.insertAdjacentHTML('beforeend','<p>你好，我是 JRY666。这里是我的个人博客「蔚蓝手记」，用来分享编程笔记和日常随笔。</p><p>本站是《蔚蓝档案》主题的非官方个人站，首页插画由 AI 生成。</p><a href="https://github.com/JRY666">前往 GitHub ↗</a>');
});
$('[data-open="categories"]').onclick = () => {
  show('文章分类');
  const box = document.createElement('div');
  article.append(box);
  filters(box);
};
$('#search').onclick = () => {
  show('搜索文章');
  const input = document.createElement('input'), results = document.createElement('div');
  input.type = 'search';
  input.placeholder = '输入标题、分类或正文关键词';
  input.setAttribute('aria-label', input.placeholder);
  article.append(input,results);
  input.oninput = () => rows(results,posts.filter(p => p.text.includes(input.value.trim().toLowerCase())));
  input.oninput();
  input.focus();
};
$('#close').onclick = () => dialog.close();
dialog.onclick = e => { if(e.target === dialog) dialog.close(); };
const eye = $('#eye');
eye.onclick = () => {
  const clean = $('.hero').classList.toggle('clean');
  eye.setAttribute('aria-pressed', String(clean));
  eye.title = clean ? '返回主页' : '欣赏壁纸';
  eye.setAttribute('aria-label',eye.title);
};
document.addEventListener('keydown',e => {
  if(e.key === 'Escape' && $('.clean')) eye.click();
});
function clock() {
  $('time').textContent = new Date().toTimeString().slice(0,5);
}
clock();
setInterval(clock,1000);