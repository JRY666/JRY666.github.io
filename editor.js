const form = document.getElementById('editor');
const fields = form.elements;
const get = id => document.getElementById(id);
const draftKey = 'jry-post-draft-v1';
const draftFields = ['heading', 'topic', 'slug', 'tags', 'problem', 'difficulty', 'source', 'summary', 'body'];
const area = fields.body;
const iframe = get('preview');
const tokenInput = get('github-token');
const status = get('status');
const repository = 'JRY666/JRY666.github.io';
const branch = 'main';

function stamp() {
  return new Date(Date.now() + 8 * 3600000).toISOString().slice(0, 19).replace('T', ' ');
}

function textOf(name) {
  return fields[name].value.trim();
}

function suggestSlug() {
  fields.slug.value = 'note-' + Date.now().toString(36);
}

function validSource(value) {
  if (!value) return true;
  try {
    const url = new URL(value);
    return url.protocol === 'https:' && Boolean(url.hostname) && !url.username && !url.password;
  } catch {
    return false;
  }
}

function updateFields() {
  get('path').textContent = '/posts/' + stamp().slice(0, 10) + '/' + textOf('slug') + '/';
  for (const name of ['heading', 'topic', 'slug', 'body']) {
    fields[name].setCustomValidity(textOf(name) ? '' : '请填写内容');
  }
  if (textOf('topic') === '全部') fields.topic.setCustomValidity('请选择具体分类');
  fields.source.setCustomValidity(validSource(textOf('source')) ? '' : '请输入 HTTPS 链接');
}

function sendPreview() {
  iframe.contentWindow?.postMessage({
    type: 'markdown-preview',
    markdown: area.value,
    dark: document.documentElement.classList.contains('dark')
  }, '*');
}

function saveDraft() {
  updateFields();
  get('publish').hidden = true;
  get('fallback').hidden = true;
  get('published').hidden = true;
  status.textContent = '';
  try {
    const draft = Object.fromEntries(draftFields.map(name => [name, fields[name].value]));
    localStorage.setItem(draftKey, JSON.stringify(draft));
    get('save').textContent = '草稿已保存在此浏览器';
  } catch {
    get('save').textContent = '无法保存草稿，请下载备份';
  }
  sendPreview();
}

try {
  const draft = JSON.parse(localStorage.getItem(draftKey));
  if (draft) {
    for (const name of draftFields) {
      if (typeof draft[name] === 'string') fields[name].value = draft[name];
    }
    get('solution').open = ['problem', 'difficulty', 'source'].some(textOf);
  }
  get('save').textContent = draft ? '已恢复本机草稿' : '草稿将保存在此浏览器';
} catch {
  get('save').textContent = '草稿暂不可用';
}
if (!fields.slug.value) suggestSlug();
updateFields();
form.addEventListener('input', event => {
  if (!draftFields.includes(event.target.name)) return;
  if (event.target === fields.problem && textOf('problem')) fields.topic.value = '题解';
  saveDraft();
});
get('clear').addEventListener('click', () => {
  if (!confirm('清空当前浏览器中的草稿？')) return;
  for (const name of draftFields) fields[name].value = fields[name].defaultValue;
  get('solution').open = false;
  suggestSlug();
  saveDraft();
});

function buildPost(date) {
  const metadata = [
    'title: ' + JSON.stringify(textOf('heading')),
    'topic: ' + JSON.stringify(textOf('problem') ? '题解' : textOf('topic')),
    'date: ' + date + ' +0800'
  ];
  const tags = [...new Set(textOf('tags').split(/[,，、]+/).map(tag => tag.trim()).filter(Boolean))];
  if (tags.length) metadata.push('tags: ' + JSON.stringify(tags));
  for (const name of ['problem', 'difficulty', 'source', 'summary']) {
    if (textOf(name)) metadata.push(name + ': ' + JSON.stringify(textOf(name)));
  }
  const body = area.value.replace(/\{(?=\{|%)/g, '{% raw %}{{% endraw %}');
  return ['---', ...metadata, '---', '', body, ''].join('\n');
}

async function publishPost(filename, markdown) {
  const token = tokenInput.value.trim();
  if (!token.startsWith('github_pat_')) {
    status.textContent = '请填写细粒度个人访问令牌。';
    tokenInput.focus();
    return;
  }
  const button = form.querySelector('[value=github]');
  if (button.disabled) return;
  button.disabled = true;
  get('published').hidden = true;
  status.textContent = '正在发布…';
  try {
    const content = btoa(Array.from(new TextEncoder().encode(markdown), byte => String.fromCharCode(byte)).join(''));
    const response = await fetch('https://api.github.com/repos/' + repository + '/contents/_posts/' + encodeURIComponent(filename), {
      method: 'PUT',
      headers: {
        Accept: 'application/vnd.github+json',
        Authorization: 'Bearer ' + token,
        'Content-Type': 'application/json',
        'X-GitHub-Api-Version': '2022-11-28'
      },
      credentials: 'omit',
      redirect: 'error',
      referrerPolicy: 'no-referrer',
      body: JSON.stringify({message: 'Publish ' + filename, content, branch})
    });
    if (response.status === 201) {
      get('published').href = 'https://github.com/' + repository + '/blob/' + branch + '/_posts/' + encodeURIComponent(filename);
      get('published').hidden = false;
      status.textContent = '已提交 ' + filename + '。GitHub Pages 构建完成后即可在博客查看。';
      return;
    }
    const errors = {
      401: '令牌无效或已过期。',
      403: '请检查令牌的仓库权限和分支写入权限。',
      404: '无法访问仓库。请检查令牌授权的仓库及 Contents 权限。',
      409: '发生提交冲突，请检查 GitHub 上的目标文件后重试。',
      422: 'GitHub 拒绝创建文件。请检查同名文章是否已存在，或改用新的网址后缀。'
    };
    status.textContent = errors[response.status] || 'GitHub 返回错误（' + response.status + '），请稍后重试。';
  } catch {
    status.textContent = '未收到 GitHub 确认。请先在 GitHub 检查目标文件，再决定是否重试。';
  } finally {
    tokenInput.value = '';
    button.disabled = false;
  }
}

form.addEventListener('submit', async event => {
  event.preventDefault();
  const date = stamp();
  const filename = date.slice(0, 10) + '-' + textOf('slug') + '.md';
  const markdown = buildPost(date);
  if (event.submitter?.value === 'github') {
    await publishPost(filename, markdown);
    return;
  }
  if (event.submitter?.value === 'download') {
    const download = document.createElement('a');
    const url = URL.createObjectURL(new Blob([markdown], {type: 'text/markdown;charset=utf-8'}));
    download.href = url;
    download.download = filename;
    download.click();
    setTimeout(() => URL.revokeObjectURL(url), 10000);
    status.textContent = '下载文件名为 ' + filename + '。';
    return;
  }
  const link = get('publish');
  link.href = 'https://github.com/' + repository + '/new/' + branch + '/_posts?filename=' + encodeURIComponent(filename);
  link.hidden = false;
  try {
    await navigator.clipboard.writeText(markdown);
    status.textContent = '已复制。可打开 GitHub 粘贴并提交 ' + filename + '。';
  } catch {
    const box = get('fallback');
    box.value = markdown;
    box.hidden = false;
    box.select();
    status.textContent = '请手动复制下方全文。';
  }
});

const snippets = {
  inline: ['$', 'O(n\\log n)', '$'],
  block: ['\n\n$$\n', '\\sum_{i=1}^{n} a_i', '\n$$\n\n'],
  cpp: ['\n\n```cpp\n', '// 在这里写 C++ 代码', '\n```\n\n']
};
for (const button of form.querySelectorAll('[data-insert]')) {
  button.addEventListener('click', () => {
    const [left, hint, right] = snippets[button.dataset.insert];
    const start = area.selectionStart;
    const value = area.value.slice(start, area.selectionEnd) || hint;
    area.setRangeText(left + value + right, start, area.selectionEnd, 'end');
    area.focus();
    area.setSelectionRange(start + left.length, start + left.length + value.length);
    saveDraft();
  });
}

const tabButtons = [...document.querySelectorAll('.editor-tabs [role=tab]')];
const mobile = matchMedia('(max-width:740px)');
function setTab(tab) {
  document.querySelector('.editor-split').dataset.view = tab.getAttribute('aria-controls');
  for (const button of tabButtons) {
    button.setAttribute('aria-selected', String(button === tab));
    button.tabIndex = button === tab ? 0 : -1;
  }
}
function setPanelRoles() {
  for (const tab of tabButtons) {
    const panel = get(tab.getAttribute('aria-controls'));
    if (mobile.matches) {
      panel.setAttribute('role', 'tabpanel');
      panel.setAttribute('aria-labelledby', tab.id);
    } else {
      panel.removeAttribute('role');
      panel.removeAttribute('aria-labelledby');
    }
  }
}
for (const tab of tabButtons) {
  tab.addEventListener('click', () => setTab(tab));
  tab.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const next = event.key === 'Home' ? tabButtons[0] : event.key === 'End' ? tabButtons[1] : tabButtons.find(button => button !== tab);
    setTab(next);
    next.focus();
  });
}
setPanelRoles();
mobile.addEventListener('change', setPanelRoles);
form.addEventListener('invalid', event => {
  if (event.target === area) setTab(get('write-tab'));
  if (get('solution').contains(event.target)) get('solution').open = true;
}, true);

function configureMath() {
  window.MathJax = {
    tex: {
      inlineMath: [['$', '$'], ['\\(', '\\)']],
      displayMath: [['$$', '$$'], ['\\[', '\\]']],
      packages: {'[-]': ['autoload', 'require']}
    },
    loader: {load: ['ui/safe']},
    startup: {typeset: false}
  };
}

function startPreview() {
  const output = document.getElementById('output');
  const notice = document.getElementById('notice');
  let parser;
  if (window.markdownit) {
    parser = window.markdownit({
      html: false,
      highlight(code, lang) {
        const language = lang === 'c++' ? 'cpp' : lang;
        if (!window.hljs?.getLanguage(language)) return '';
        return window.hljs.highlight(code, {language, ignoreIllegals: true}).value;
      }
    });
    // Keep preview interactions inside the frame and avoid requests to URLs in drafts.
    parser.renderer.rules.link_open = () => '<span class="link">';
    parser.renderer.rules.link_close = () => '</span>';
    parser.renderer.rules.image = (tokens, index) =>
      '<span class="image">[图片：' + parser.utils.escapeHtml(tokens[index].content) + ']</span>';
    parser.inline.ruler.before('escape', 'math_inline', (state, silent) => {
      const start = state.pos;
      const opening = state.src.startsWith('$', start) ? '$' : state.src.startsWith('\\(', start) ? '\\(' : '';
      if (!opening || state.src.startsWith('$$', start)) return false;
      const closing = opening === '$' ? '$' : '\\)';
      let end = start + opening.length;
      for (; end < state.posMax && state.src[end] !== '\n'; end++) {
        if (state.src.startsWith(closing, end)) break;
        if (state.src[end] === '\\') end++;
      }
      if (end === start + opening.length || !state.src.startsWith(closing, end)) return false;
      if (!silent) state.push('math_inline', 'span', 0).content = state.src.slice(start, end + closing.length);
      state.pos = end + closing.length;
      return true;
    });
    parser.renderer.rules.math_inline = (tokens, index) =>
      '<span>' + parser.utils.escapeHtml(tokens[index].content) + '</span>';
    parser.block.ruler.before('fence', 'math_block', (state, startLine, endLine, silent) => {
      const first = state.src.slice(state.bMarks[startLine] + state.tShift[startLine], state.eMarks[startLine]);
      const opening = first.startsWith('$$') ? '$$' : first.startsWith('\\[') ? '\\[' : '';
      if (!opening || state.sCount[startLine] - state.blkIndent >= 4) return false;
      const closing = opening === '$$' ? '$$' : '\\]';
      const lines = [first];
      let line = startLine;
      if (!first.slice(opening.length).trimEnd().endsWith(closing)) {
        for (line++; line < endLine; line++) {
          const next = state.src.slice(state.bMarks[line] + state.tShift[line], state.eMarks[line]);
          lines.push(next);
          if (next.trimEnd().endsWith(closing)) break;
        }
        if (line === endLine) return false;
      }
      if (!silent) {
        state.line = line + 1;
        state.push('math_block', 'div', 0).content = lines.join('\n');
      }
      return true;
    }, {alt: ['paragraph']});
    parser.renderer.rules.math_block = (tokens, index) =>
      '<div class="math">' + parser.utils.escapeHtml(tokens[index].content) + '</div>\n';
  } else {
    notice.textContent = 'Markdown 组件加载失败，正在显示原文。';
  }

  let previous;
  let next;
  let working = false;
  async function render() {
    if (working) return;
    working = true;
    try {
      while (next !== previous) {
        previous = next;
        window.MathJax?.typesetClear?.([output]);
        if (!previous.trim()) {
          output.innerHTML = '<p class="empty">正文预览会显示在这里。</p>';
        } else if (parser) {
          output.innerHTML = parser.render(previous);
          try {
            await window.MathJax?.startup?.promise;
            await window.MathJax?.typesetPromise?.([output]);
          } catch {
            notice.textContent = '部分公式无法渲染。';
          }
        } else {
          output.textContent = previous;
          output.classList.add('plain');
        }
      }
    } finally {
      working = false;
    }
  }

  window.addEventListener('message', event => {
    const data = event.data;
    if (event.source === window.parent && data?.type === 'scroll-preview') {
      window.scrollTo(0, data.fraction * Math.max(0,document.documentElement.scrollHeight-innerHeight));
      return;
    }
    if (event.source !== window.parent || data?.type !== 'markdown-preview' || typeof data.markdown !== 'string') return;
    document.documentElement.classList.toggle('dark', data.dark === true);
    next = data.markdown;
    render();
  });
}

area.addEventListener('scroll', () => {
  if(!mobile.matches)iframe.contentWindow?.postMessage({type:'scroll-preview',fraction:area.scrollTop/Math.max(1,area.scrollHeight-area.clientHeight)},'*');
});
iframe.addEventListener('load', sendPreview);
window.addEventListener('themechange', sendPreview);
window.addEventListener('pagehide', () => { tokenInput.value = ''; });
const previewNonce = btoa(String.fromCharCode(...crypto.getRandomValues(new Uint8Array(16))));
iframe.srcdoc = `<!doctype html>
<html lang="zh-CN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="referrer" content="no-referrer">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; script-src 'nonce-${previewNonce}' 'strict-dynamic' https://cdn.jsdelivr.net; style-src 'unsafe-inline'; img-src data:; font-src https://cdn.jsdelivr.net; connect-src 'none'; base-uri 'none'; form-action 'none'">
<title>Markdown 预览</title>
<style>
:root{color-scheme:light;--background:#fff;--ink:#243e54;--muted:#486687;--line:#c3dfed;--accent:#0079ba;--inline:#e6f4fb}
:root.dark{color-scheme:dark;--background:#14283e;--ink:#e9f5ff;--muted:#a0b9ca;--line:#36546e;--accent:#76d6ff;--inline:#203a51}
body{margin:0;padding:12px 16px;color:var(--ink);background:var(--background);font:16px/1.75 Arial,"PingFang SC","Microsoft YaHei",sans-serif;overflow-wrap:anywhere}
h1,h2,h3,h4{line-height:1.35}
h1{font-size:1.6em}h2{font-size:1.35em}h3{font-size:1.15em}
.empty,#notice,.image{color:var(--muted)}
#notice:empty{display:none}
.link{color:var(--accent);text-decoration:underline}
blockquote{margin:1em 0;padding:0 12px;border-inline-start:3px solid var(--accent);color:var(--muted)}
code,pre{font:0.94em/1.6 ui-monospace,monospace}
code{padding:2px 4px;background:var(--inline);border-radius:4px}
pre{overflow:auto;padding:12px;border-radius:9px;background:#152d47;color:#edf7ff;tab-size:4}
pre code{background:transparent;padding:0;font-size:inherit}
.hljs-keyword,.hljs-type,.hljs-literal,.hljs-built_in{color:#ffadd2}
.hljs-string,.hljs-meta-string{color:#9ce5a8}
.hljs-comment{color:#a6bed0}
.hljs-number,.hljs-title,.hljs-meta{color:#9fd9ff}
table{display:block;border-collapse:collapse;overflow:auto}
td,th{padding:6px 10px;border:1px solid var(--line)}
hr{border:0;border-top:1px solid var(--line)}
.math{overflow:auto}.plain{white-space:pre-wrap}
</style>
<script nonce="${previewNonce}">(${configureMath})();<\/script>
<script nonce="${previewNonce}" src="https://cdn.jsdelivr.net/npm/markdown-it@14.1.0/dist/markdown-it.min.js"><\/script>
<script nonce="${previewNonce}" src="https://cdn.jsdelivr.net/npm/@highlightjs/cdn-assets@11.11.1/highlight.min.js"><\/script>
<script nonce="${previewNonce}" async src="https://cdn.jsdelivr.net/npm/mathjax@3.2.2/es5/tex-chtml.js"><\/script>
</head>
<body>
<div id="notice" role="status"></div>
<div id="output"></div>
<script nonce="${previewNonce}">(${startPreview})();<\/script>
</body>
</html>`;
