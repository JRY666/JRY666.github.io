// 新文章放在数组开头。body 中每个字符串对应一段正文。
const posts = [
  {title:'你好，基沃托斯！', tag:'随笔', body:[
    '欢迎来到蔚蓝手记，我是 JRY666。这里会用来写代码笔记，也留一点地方放日常随想。',
    '给首页留了一个小彩蛋。点右下角的眼睛，文字和图标就会收起来，露出完整的天空。再点一次，就能回到主页。'
  ]},
  {title:'C++ 笔记 · 从一份空模板开始', tag:'编程', body:[
    '写第一份 C++ 模板时，先留一个能编译运行的小程序，后面再按题目需要添加函数。',
    '如果只用 cin 和 cout，可以在读入前调用 ios::sync_with_stdio(false)，关闭 C++ 流与 C 标准输入输出的同步。之后尽量避免混用 scanf 和 cin。',
    '再写上 cin.tie(nullptr)，就能取消每次读入前自动刷新 cout 的行为。做交互题时，记得在输出询问后用 cout << flush 主动刷新。'
  ]}
];
const $ = s => document.querySelector(s);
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
  for (const item of items) {
    const button = document.createElement('button');
    button.className = 'row';
    for (const [tag, value] of [['small',item.tag],['strong',item.title]]) {
      const el = document.createElement(tag);
      el.textContent = value;
      button.append(el);
    }
    button.onclick = () => {
      show(item.title);
      for (const line of item.body) {
        const p = document.createElement('p');
        p.textContent = line;
        article.append(p);
      }
      $('#close').focus();
    };
    root.append(button);
  }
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
  input.oninput = () => rows(results,posts.filter(p => [p.title,p.tag,...p.body].join(' ').toLowerCase().includes(input.value.trim().toLowerCase())));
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