(()=>{
const html=document.documentElement,system=matchMedia('(prefers-color-scheme: dark)'),key='jry-theme-v2';
const defaults={mode:'auto',sky:'auto',blur:5,alpha:87,size:17,color:'blue',effects:true};
let cfg={...defaults};
try{Object.assign(cfg,JSON.parse(localStorage.getItem(key)))}catch{}
let random=Math.random()<.5;
function apply(){
 const dark=cfg.mode==='dark'||(cfg.mode==='auto'&&system.matches);
 html.classList.toggle('dark',dark);
 html.classList.toggle('dusk',cfg.sky==='random'?random:cfg.sky==='auto'?dark:cfg.sky==='night');
 html.classList.toggle('still',!cfg.effects);
 html.dataset.color=cfg.color;
 for(const [name,v] of Object.entries({blur:cfg.blur+'px',alpha:cfg.alpha+'%',size:cfg.size+'px'}))html.style.setProperty('--'+name,v);
 window.dispatchEvent(new Event('themechange'));
}
apply(); system.addEventListener('change',apply);
function init(){
 const dialog=document.createElement('dialog');dialog.className='preferences';
 dialog.innerHTML='<form method="dialog"><div class="prefs-title"><strong>外观设置</strong><button aria-label="关闭设置">×</button></div><label>显示模式<select name="mode"><option value="auto">跟随系统</option><option value="light">浅色</option><option value="dark">深色</option></select></label><label>背景插画<select name="sky"><option value="auto">跟随模式</option><option value="day">夏日天台</option><option value="night">星夜学园</option><option value="random">每次随机</option></select></label><label>主题色<select name="color"><option value="blue">天空蓝</option><option value="mint">薄荷青</option><option value="iris">鸢尾紫</option><option value="rose">樱花粉</option></select></label><label>背景虚化 <output></output><input name="blur" type="range" min="0" max="22"></label><label>卡片不透明度 <output></output><input name="alpha" type="range" min="55" max="100"></label><label>正文字号 <output></output><input name="size" type="range" min="14" max="23"></label><label>粒子与动态效果<input type="checkbox" name="effects"></label><div class="prefs-title"><button type="button">恢复默认</button><button class="chip active">完成</button></div></form>';
 document.body.append(dialog);
 const form=dialog.querySelector('form');
 function refresh(){
  for(const k of Object.keys(defaults)){
   const el=form.elements[k];if(k==='effects')el.checked=cfg[k];else el.value=cfg[k];
   if(el.type==='range') el.previousElementSibling.textContent=cfg[k]+(k==='alpha'?'%':'px');
  }
 }
 function save(){apply();refresh();try{localStorage.setItem(key,JSON.stringify(cfg))}catch{}}
 form.oninput=e=>{const t=e.target;cfg[t.name]=t.type==='checkbox'?t.checked:t.value;if(t.value==='random')random=Math.random()<.5;save()};
 form.querySelector('[type=button]').onclick=()=>{cfg={...defaults};save()};
 document.querySelectorAll('[data-settings]').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();refresh();dialog.showModal()}));
 dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
 const hero=document.querySelector('.hero');
 if(hero){
  const fx=document.createElement('div');fx.className='glints';fx.setAttribute('aria-hidden','true');hero.append(fx);
  for(let i=0;i<24;i++){let p=document.createElement('span');p.style.cssText='left:'+Math.random()*100+'%;top:'+Math.random()*105+'%;animation-delay:-'+Math.random()*12+'s';fx.append(p)}
  hero.addEventListener('pointermove',e=>{if(!cfg.effects||e.pointerType==='touch')return;fx.style.background='radial-gradient(160px at '+e.clientX+'px '+(e.clientY-hero.getBoundingClientRect().top)+'px,#ffffff4a,transparent)'});
  hero.onpointerleave=()=>fx.style.background='';
 }
 const loader=document.createElement('div');loader.className='sky-load';loader.innerHTML='<img alt="" src="/plane.svg"><div></div>';document.body.append(loader);
 const done=()=>{loader.classList.add('done');setTimeout(()=>loader.remove(),350)};
 if(document.readyState==='complete')done();else {window.addEventListener('load',done,{once:true});setTimeout(done,2000)}
}
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init();
})();
