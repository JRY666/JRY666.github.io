(() => {
  const root = document.querySelector('.prose');
  const make = (tag,cls,text) => {
    const node = document.createElement(tag);
    node.className = cls;
    node.textContent = text;
    return node;
  };
  for (const code of root.querySelectorAll('pre > code')) {
    const pre = code.parentNode;
    const source = code.textContent;
    const lang = (code.closest('[class*="language-"]')?.className.match(/language-([\w+#-]+)/)?.[1] || 'text').toLowerCase();
    const name = ['cpp','c++','cxx','cc'].includes(lang) ? 'C++' : lang.toUpperCase();
    const box = make('section','listing','');
    const head = make('div','code-head','');
    const copy = make('button','copy','复制代码');
    copy.type = 'button';
    copy.setAttribute('aria-live','polite');
    const lines = source.replace(/\n$/,'').split('\n').length;
    const nums = make('div','numbers',Array.from({length:lines},(_,i)=>i+1).join('\n'));
    nums.setAttribute('aria-hidden','true');
    head.append(make('strong','lang',name),make('span','count',lines+' 行'),copy);
    const panel = make('div','code-panel','');
    pre.before(box);
    panel.append(nums,pre);
    box.append(head,panel);
    let timer;
    copy.onclick = async () => {
      let ok = false;
      try {
        await navigator.clipboard.writeText(source);
        ok = true;
      } catch {
        const field = make('textarea','copy-source',source);
        document.body.append(field);
        field.select();
        try { ok = document.execCommand('copy'); } catch {}
        field.remove();
        copy.focus({preventScroll:true});
      }
      if (!ok) {
        const range = document.createRange();
        range.selectNodeContents(code);
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
      }
      copy.textContent = ok ? '✓ 已复制' : '已选中，请手动复制';
      clearTimeout(timer);
      timer = setTimeout(()=>copy.textContent='复制代码',2000);
    };
  }

  // Older Kramdown output uses inert TeX scripts.
  for (const el of root.querySelectorAll('script[type^="math/tex"]')) {
    const block = el.type.includes('display');
    el.replaceWith(document.createTextNode((block?'\\[':'\\(')+el.textContent+(block?'\\]':'\\)')));
  }
  if (!/\\[([]|\$/.test(root.textContent)) return;
  window.MathJax = {
    tex: {inlineMath:[['$','$'],['\\(','\\)']],displayMath:[['$$','$$'],['\\[','\\]']],processEscapes:true},
    options:{skipHtmlTags:['script','noscript','style','textarea','pre','code','annotation','annotation-xml']},
    startup:{elements:['.prose']}
  };
  function load(url, backup) {
    const script = document.createElement('script');
    script.src = url;
    if (backup) script.onerror = () => load(backup);
    document.head.append(script);
  }
  load('https://cdn.jsdelivr.net/npm/mathjax@3.2.2/es5/tex-chtml.js',
       'https://cdnjs.cloudflare.com/ajax/libs/mathjax/3.2.2/es5/tex-chtml.min.js');
})();