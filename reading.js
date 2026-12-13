(() => {
  const root = document.querySelector('.prose');
  if (!root) return;
  const make = (tag,cls,text) => {
    const node = document.createElement(tag);
    node.className = cls;
    node.textContent = text;
    return node;
  };
  const paper = root.closest('.paper');
  const progress = document.querySelector('[data-reading-progress]');
  const sidebar = document.querySelector('[data-outline]');
  const outline = sidebar.querySelector('details');
  const list = outline.querySelector('ul');
  const desktop = window.matchMedia('(min-width: 1050px)');
  const headings = [...root.querySelectorAll('h2, h3, h4, h5, h6')]
    .filter(heading => heading.textContent.trim());
  const ids = new Set([...document.querySelectorAll('[id]')].map(node => node.id));
  const shallowest = Math.min(...headings.map(heading => Number(heading.tagName[1])));
  const links = headings.map(heading => {
    const title = heading.textContent.trim();
    if (!heading.id) {
      const base = title.toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '') || 'section';
      let id = base;
      for (let suffix = 2; ids.has(id); suffix++) id = base + '-' + suffix;
      heading.id = id;
      ids.add(id);
    }
    const item = make('li', '', '');
    const link = make('a', '', title);
    item.style.setProperty('--indent', Math.min(Number(heading.tagName[1]) - shallowest, 3));
    link.href = '#' + encodeURIComponent(heading.id);
    item.append(link);
    list.append(item);
    return link;
  });

  if (headings.length) {
    sidebar.hidden = false;
    outline.open = desktop.matches;
    desktop.addEventListener('change', event => { outline.open = event.matches; });
    outline.addEventListener('click', event => {
      if (event.target.closest('a') && !desktop.matches) outline.open = false;
    });
  }

  let activeIndex = -1;
  let updatePending = false;
  function updateReading() {
    updatePending = false;
    const start = paper.getBoundingClientRect().top;
    const end = root.getBoundingClientRect().bottom;
    const distance = Math.max(0, end - start - window.innerHeight);
    const amount = distance ? Math.max(0, Math.min(1, -start / distance)) : Number(start <= 0);
    progress.style.transform = 'scaleX(' + amount + ')';

    let index = -1;
    for (const [position, heading] of headings.entries()) {
      if (heading.getBoundingClientRect().top > 112) break;
      index = position;
    }
    if (index === activeIndex) return;
    links[activeIndex]?.removeAttribute('aria-current');
    links[index]?.setAttribute('aria-current', 'location');
    activeIndex = index;
  }

  function scheduleReadingUpdate() {
    if (updatePending) return;
    updatePending = true;
    requestAnimationFrame(updateReading);
  }

  window.addEventListener('scroll', scheduleReadingUpdate, {passive: true});
  window.addEventListener('resize', scheduleReadingUpdate);
  if ('ResizeObserver' in window) new ResizeObserver(scheduleReadingUpdate).observe(paper);
  scheduleReadingUpdate();

  const loadComments = document.querySelector('[data-load-comments]');
  const commentStatus = document.querySelector('[data-comments-status]');
  const widget = document.querySelector('[data-comments-widget]');
  const repo = 'JRY666/JRY666.github.io';
  const repoId = 'R_kgDOWQp2ew';
  const giscus = 'https://giscus.app';
  const commentTheme = () => document.documentElement.classList.contains('dark') ? 'dark' : 'light';

  function showCommentStatus(message) {
    commentStatus.textContent = message;
    commentStatus.hidden = !message;
  }

  async function loadCategory() {
    let categories = [];
    const configResponse = await fetch('/giscus-config.json');
    if (configResponse.ok) {
      const config = await configResponse.json();
      if (config.repositoryId === repoId && Array.isArray(config.categories)) {
        categories = config.categories;
      }
    }
    if (!categories.length) {
      const response = await fetch('https://api.github.com/repos/' + repo + '/discussions?per_page=50');
      if (!response.ok) throw new Error('GitHub discussion categories unavailable');
      const discussions = await response.json();
      categories = discussions.flatMap(({category}) =>
        category?.node_id ? [{name: category.name, id: category.node_id}] : []);
    }
    return categories.find(item => item.name === 'Announcements')
      ?? categories.find(item => item.name === 'General')
      ?? categories[0];
  }

  loadComments.hidden = false;
  loadComments.addEventListener('click', async () => {
    loadComments.disabled = true;
    showCommentStatus('正在加载评论…');
    try {
      const repoResponse = await fetch('https://api.github.com/repos/' + repo);
      if (repoResponse.ok && (await repoResponse.json()).has_discussions === false) {
        showCommentStatus('此仓库尚未开启 GitHub Discussions。开启后即可在这里加载评论。');
        return;
      }

      const category = await loadCategory();
      if (!category?.id || !category.name) {
        showCommentStatus('评论分类尚未配置。你可以前往 GitHub Discussions 查看。');
        return;
      }

      const script = document.createElement('script');
      script.src = giscus + '/client.js';
      script.crossOrigin = 'anonymous';
      script.async = true;
      Object.assign(script.dataset, {
        repo, repoId, category: category.name, categoryId: category.id,
        mapping: 'pathname', strict: '1', reactionsEnabled: '1', inputPosition: 'top',
        theme: commentTheme(), lang: 'zh-CN'
      });
      await new Promise((resolve, reject) => {
        script.onload = resolve;
        script.onerror = () => {
          script.remove();
          reject(new Error('Giscus client unavailable'));
        };
        widget.append(script);
      });
      loadComments.hidden = true;
      showCommentStatus('');
    } catch {
      showCommentStatus('暂时无法加载评论。你可以重试，或打开 GitHub Discussions 查看。');
    } finally {
      loadComments.disabled = false;
    }
  });

  new MutationObserver(() => {
    widget.querySelector('iframe.giscus-frame')?.contentWindow?.postMessage(
      {giscus: {setConfig: {theme: commentTheme()}}}, giscus
    );
  }).observe(document.documentElement, {attributes: true, attributeFilter: ['class']});

  for (const code of root.querySelectorAll('pre > code')) {
    const pre = code.parentNode;
    // Preserve the submission's tabs and final newline when Markdown normalizes them.
    const source = code === root.querySelector('pre > code') && root.hasAttribute('data-original-code')
      ? root.dataset.originalCode : code.textContent;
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
