(()=>{
const $=s=>document.querySelector(s),all=(s,r=document)=>[...r.querySelectorAll(s)];
const view=document.body.dataset.view||'home',timeline=view==='archives';
const list=$('#list'),query=$('#query'),filters=$('#filters');
const tagsOf=node=>all('.labels button',node).map(b=>b.textContent);
const posts=all('.entry').map(node=>{
 const tags=tagsOf(node),topic=node.dataset.topic;
 return {node,tags,topic,template:topic==='算法模板',solution:topic==='题解',date:Number(node.dataset.date),body:node.querySelector('.body-text').textContent.replace(/\s+/g,' '),text:node.textContent.toLowerCase(),month:node.dataset.month};
});
// Use the same collection for all views. A problem number is metadata only.
posts.sort((a,b)=>b.date-a.date);
const visible=posts.filter(p=>view==='templates'?p.template:view==='solutions'?p.solution:true);
const tags=[...new Set(visible.flatMap(p=>[p.topic,...p.tags]))];
const params=new URLSearchParams(location.search);
const selected=new Set(params.getAll('tag').filter(t=>tags.includes(t)));
query.value=params.get('q')||'';
$('.views a[data-view="'+view+'"]').setAttribute('aria-current','page');
const stats=[['全部',posts.length],['题解',posts.filter(p=>p.solution).length],['模板',posts.filter(p=>p.template).length]];
$('.numbers-card').innerHTML=stats.map(([s,n])=>'<div><b>'+n+'</b>'+s+'</div>').join('');
function resetSearch(){
 query.value='';
 selected.clear();
 render();
}
$('#reset-search').onclick=resetSearch;
function toggleTag(tag){
 if(selected.has(tag))selected.delete(tag);
 else selected.add(tag);
 render();
}
function chip(tag,root){
 const btn=document.createElement('button');btn.textContent=tag;
 btn.onclick=()=>{
  if(tag==='全部')resetSearch();
  else toggleTag(tag);
  if(root!==filters)filters.scrollIntoView({block:'center'});
 };
 root.append(btn);
}
for(const tag of ['全部',...tags])chip(tag,filters);
for(const tag of new Set(visible.flatMap(p=>p.tags)))chip(tag,$('.cloud'));
function match(text,word){
 const direct=text.indexOf(word);
 if(direct>=0)return text.slice(direct,direct+word.length);
 if(word.length<2||word.length>40||/^(?:[a-z]+)?\d+$/.test(word))return '';
 // Allow small gaps and a single typo in longer ASCII keywords.
 for(let i=text.indexOf(word[0]);i>=0;i=text.indexOf(word[0],i+1)){
  let j=i+1,k=1;
  while(k<word.length&&j<text.length&&j-i<word.length+3){if(text[j]===word[k])k++;j++}
  if(k===word.length)return text.slice(i,j);
 }
 if(/^[a-z0-9]{4,}$/i.test(word)){
  for(const token of text.match(/[a-z0-9]+/g)||[]){
   if(Math.abs(token.length-word.length)>1)continue;
   let i=0;while(i<token.length&&token[i]===word[i])i++;
   if(token.slice(i+Number(token.length>=word.length))===word.slice(i+Number(word.length>=token.length)))return token;
  }
 }
 return '';
}
function highlight(el,hits){
 const str=el.textContent,low=str.toLowerCase();
 let start=0;
 el.replaceChildren();
 while(start<str.length){
  let next=str.length,hit='';
  for(const h of hits){const i=low.indexOf(h,start);if(i>=0&&i<next){next=i;hit=h}}
  el.append(str.slice(start,next));if(!hit)break;
  const m=document.createElement('mark');m.textContent=str.slice(next,next+hit.length);el.append(m);start=next+hit.length;
 }
}
function render(save=true){
 const words=query.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
 for(const b of all('#filters button,.cloud button'))b.setAttribute('aria-pressed',b.textContent==='全部'?!selected.size&&!words.length:selected.has(b.textContent));
 const results=[];
 for(const p of visible){
  if([...selected].some(t=>t!==p.topic&&!p.tags.includes(t)))continue;
  const hits=words.map(w=>/^[pb]\d{4,}$/.test(w)
    ? (p.node.dataset.id.toLowerCase().split(/\s+/)[0]===w?w:'')
    : match(p.text,w));if(hits.some(h=>!h))continue;
  results.push({p,hits,score:words.reduce((n,w)=>n+Number(p.text.includes(w))+2*Number(p.node.querySelector('.post-title').textContent.toLowerCase().includes(w)),0)});
 }
 const grouped=view==='home'&&!words.length&&!selected.size;
 if(grouped)results.sort((a,b)=>Number(a.p.template)-Number(b.p.template));
 else if(!timeline)results.sort((a,b)=>b.score-a.score);
 list.replaceChildren();list.classList.toggle('timeline',timeline);
 let last='';
 for(const {p,hits} of results){
  if(grouped&&last!==p.template){
   last=p.template;
   const h=document.createElement('h2');
   h.className='catalog-group';
   h.textContent=p.template?'算法模板 · '+stats[2][1]:'博客文章 · '+(posts.length-stats[2][1]);
   list.append(h);
  }
  if(timeline&&last!==p.month){last=p.month;const h=document.createElement('h2');h.textContent=last.replace('-',' 年 ')+' 月';list.append(h)}
  const card=p.node.cloneNode(true);card.querySelector('.body-text').remove();
  const desc=card.querySelector('.desc');
  if(words.length){
   const pos=hits.map(h=>p.body.toLowerCase().indexOf(h)).find(i=>i>=0);
   if(pos!==undefined)desc.textContent=(pos>26?'…':'')+p.body.slice(Math.max(0,pos-26),pos+90)+(pos+90<p.body.length?'…':'');
   for(const el of all('.post-title,.desc,.meta,.labels button',card))highlight(el,hits);
  }
  for(const b of all('.labels button',card))b.onclick=()=>{toggleTag(b.textContent);filters.scrollIntoView({block:'center'})};
  list.append(card);
 }
 const filtering=!!(selected.size||words.length);
 $('#reset-search').hidden=!filtering;
 $('#count').textContent=(filtering?'匹配 '+results.length+' / '+visible.length:'共 '+visible.length)+' 篇'+(selected.size>1?' · 同时匹配所选标签':'');
 if(!results.length)list.textContent=filtering?'没有匹配结果，请更换关键词或清除筛选。':'该栏目暂无内容。';
 if(save){
  const url=new URL(location.href);url.searchParams.delete('tag');url.searchParams.delete('q');
  if(query.value.trim())url.searchParams.set('q',query.value.trim());
  for(const t of selected)url.searchParams.append('tag',t);
  if(view==='home')url.hash='posts';
  history.replaceState(null,'',url);
 }
}
query.addEventListener('input',()=>render());render(false);
if(view!=='home')return;
for(const el of all('[data-open="about"]'))el.onclick=()=>$('#profile').scrollIntoView({block:'center'});
$('[data-open="categories"]').onclick=()=>{
 filters.scrollIntoView({block:'center'});
 filters.querySelector('button').focus({preventScroll:true});
};
$('#search').onclick=()=>{query.focus({preventScroll:true});$('#posts').scrollIntoView()};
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
})();
