const api = ''; // Set to the deployed HTTPS Worker origin (no trailing slash).
const host=document.createElement('div');
host.id='blog-assistant';
const root=host.attachShadow({mode:'open'});
root.innerHTML=`
<style>
*{box-sizing:border-box}
:host{font:15px/1.55 system-ui;color:var(--ink);--edge:max(16px,env(safe-area-inset-bottom))}
button,textarea{color:inherit;font:inherit}
button,a{cursor:pointer;border:none;background:none;color:var(--accent);padding:6px;font-weight:600;text-decoration:none}
button:disabled{opacity:.55;cursor:wait}
button:hover,a:hover{filter:brightness(1.15)}
.primary{background:var(--accent);color:var(--surface);border-radius:15px;padding:9px 16px}
#open,dialog{position:fixed;left:auto;top:auto;right:16px;border:1px solid var(--line);box-shadow:0 8px 36px #124d8129;backdrop-filter:blur(22px);background:var(--glass);color:var(--ink)}
#open{bottom:calc(var(--edge) + 68px);border-radius:30px;display:flex;align-items:center;gap:7px;padding:10px 14px;z-index:80}
img{width:26px;height:26px}
dialog{bottom:var(--edge);width:min(390px,100vw - 24px);height:min(580px,100dvh - 32px);margin:0;right:12px;padding:0;border-radius:24px}
dialog[open]{display:flex;flex-direction:column}
dialog::backdrop{background:#08244022}
header,footer,.row{display:flex;align-items:center;gap:7px}
header,section,footer{padding:12px 15px}
header,section{border-bottom:1px solid var(--line)}
header strong,.grow{flex:1}
#close{font-size:24px;line-height:1}
#log{overflow:auto;padding:12px;flex:1;overscroll-behavior:contain}
p{margin:0 0 10px;white-space:pre-wrap;overflow-wrap:anywhere;background:var(--surface);padding:11px 14px;border-radius:15px;max-width:92%;width:fit-content}
p.mine{margin-left:auto;background:var(--accent);color:var(--surface)}
small,footer,#status{font-size:13px;color:var(--muted)}
footer{padding-top:0;flex-wrap:wrap}
footer a,footer button{padding:4px}
#status{padding:0 15px;min-height:20px}
form{padding:10px 14px}
textarea{border:1px solid var(--line);border-radius:15px;background:var(--surface);padding:10px;min-width:0;resize:none;font-size:16px}
</style>
<button id="open" aria-haspopup="dialog"><img src="/plane.svg" alt="">问 AI</button>
<dialog aria-label="蔚蓝助手">
<header><img src="/plane.svg" alt=""><strong>蔚蓝助手</strong><button id="clear">清空</button><button id="close" aria-label="关闭">×</button></header>
<section><strong id="mode"></strong><br><small id="hint"></small></section>
<div id="log" role="log"></div>
<div id="status" role="status"></div>
<form><div class="row"><textarea aria-label="提问" class="grow" maxlength="1400" rows="2" placeholder="输入算法问题…"></textarea><button class="primary">发送</button></div></form>
<footer><a href="/templates/">模板库</a><button id="context">引用本文</button><span class="grow"></span><button id="login">站长登录</button><a href="https://chatgpt.com/" target="_blank" rel="noopener noreferrer">ChatGPT ↗</a></footer>
</dialog>`;
document.body.append(host);
const $=selector=>root.querySelector(selector);
const dialog=$('dialog'), log=$('#log'), input=$('textarea'), status=$('#status'), send=$('form button');
const article=document.querySelector('.prose');
let token='',popup,worker,controller,busy=false,history=[],consent=false;
$('#login').hidden=!api;
$('#context').hidden=!article;
function message(text,mine=false){
  const p=document.createElement('p');
  p.textContent=text;
  if(mine) p.className='mine';
  log.append(p);
  log.scrollTop=log.scrollHeight;
}
function ready(){
  busy=false;
  send.textContent=token||consent?'发送':'下载并发送';
  send.disabled=false;
  input.readOnly=false;
}
function cancel(){
  controller?.abort();
  worker?.terminate();
  controller=worker=null;
  ready();
  status.textContent='已停止';
}
function reset(){
  cancel();
  history=[];
  log.replaceChildren();
  input.value=status.textContent='';
  $('#login').textContent=token?'退出站长':'站长登录';
  $('#mode').textContent=token?'站长 · OpenAI API':'本机 · Qwen2.5 0.5B';
  $('#hint').textContent=token?'消息将发往 OpenAI，使用站长 API 额度。关闭对话即退出。':
    '模型下载约 540 MB（Hugging Face、jsDelivr），缓存失败时要重新下载。对话只在本机处理，回答请核实。';
  message(article?'想了解这篇文章？点「引用本文」把摘录放入输入框，确认后再发。':'可以问我算法思路，或打开模板库查找完整代码。');
}
reset();
$('#open').onclick=()=>{dialog.showModal();input.focus()};
$('#close').onclick=()=>dialog.close();
dialog.onclose=()=>{popup=null;if(token){token='';reset()}else if(busy) cancel()};
$('#clear').onclick=reset;
$('#context').onclick=()=>{
  if(busy) return;
  if(!input.value) input.value='请解释这段内容：';
  input.value=(input.value+'\n'+article.innerText.trim()).slice(0,1400);
  input.focus();
};
$('#login').onclick=()=>{
  if(token){token='';reset();return}
  popup=window.open(api+'/login','_blank','popup,width=560,height=700');
  status.textContent=popup?'等待 GitHub 验证…':'请允许登录弹窗';
};
window.addEventListener('message',event=>{
  if(!api||!popup||event.origin!==api||event.source!==popup) return;
  popup=null;
  if(!event.data?.token){status.textContent='仅限站长账号使用';return}
  token=event.data.token;
  reset();
});
input.onkeydown=e=>{
  if(e.key==='Enter'&&!e.shiftKey&&!e.isComposing){
    e.preventDefault();
    if(!busy&&(consent||token)) $('form').requestSubmit();else if(!busy) send.focus();
  }
};
$('form').onsubmit=async e=>{
  e.preventDefault();
  if(busy){cancel();return}
  const content=input.value.trim();
  if(!content){input.focus();return}
  const messages=[...history.slice(-4),{role:'user',content}];
  busy=true;
  send.textContent='停止';
  input.readOnly=true;
  message(content,true);
  const job=controller=new AbortController();
  status.textContent='正在思考…';
  try{
    let answer;
    if(token){
      const r=await fetch(api+'/chat',{method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},
        body:JSON.stringify(messages),signal:job.signal});
      if(controller!==job) return;
      if(r.status===401){token='';reset();status.textContent='会话已过期，请重新登录';return}
      if(!r.ok) throw Error(r.status===429?'请求较多，请稍后再试':'OpenAI 服务暂时不可用');
      answer=(await r.json()).answer;
    }else{
      consent=true;
      if(!worker) status.textContent='正在准备本机模型…';
      worker??=new Worker('/local-ai.js',{type:'module'});
      answer=await new Promise((resolve,reject)=>{
        const fail=()=>reject(Error('本机模型加载失败，请检查网络和可用内存，或使用模板库。'));
        worker.onerror=fail;
        worker.onmessage=({data})=>{
          if(data.error) fail();
          else if(data.answer) resolve(data.answer);
          else status.textContent=data.progress>=100?'本机正在计算…':'正在下载模型 '+data.progress+'%';
        };
        job.signal.onabort=()=>reject(Error('已停止'));
        worker.postMessage([{role:'system',content:'你是算法助手，请用中文简洁回答。'},...messages]);
      });
    }
    if(controller!==job) return;
    message(answer);
    history=[...messages,{role:'assistant',content:answer.slice(0,3000)}];
    input.value=status.textContent='';
  }catch(err){
    if(controller!==job) return;
    worker?.terminate();
    worker=null;
    status.textContent=err.message;
  }finally{if(controller===job) ready()}
};
