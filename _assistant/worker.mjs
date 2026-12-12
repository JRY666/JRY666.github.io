// Only the numeric GitHub account ID returned by GitHub grants a session.
const encode = text => new TextEncoder().encode(text);
async function sign(secret, expires) {
  const key = await crypto.subtle.importKey('raw',encode(secret),{name:'HMAC',hash:'SHA-256'},false,['sign']);
  const bytes = await crypto.subtle.sign('HMAC',key,encode('owner.'+expires));
  return expires+'.'+btoa(String.fromCharCode(...new Uint8Array(bytes)));
}
export default {
 async fetch(request, env) {
  const url = new URL(request.url);
  const callback = url.origin+'/callback';
  const headers = {'Access-Control-Allow-Origin':env.BLOG,'Access-Control-Allow-Headers':'Content-Type, Authorization',
    'Access-Control-Allow-Methods':'POST, OPTIONS','Cache-Control':'no-store','Referrer-Policy':'no-referrer'};
  const reply = (status, body={}) => Response.json(body,{status,headers});
  if (!env.GH_SECRET || !env.GH_CLIENT || !env.OPENAI_API_KEY || !env.OWNER_ID) return reply(503);
  try {
    if (url.pathname==='/login') {
      const state=crypto.randomUUID();
      const params=new URLSearchParams({client_id:env.GH_CLIENT,redirect_uri:callback,state});
      return new Response(null,{status:302,headers:{...headers,
        Location:'https://github.com/login/oauth/authorize?'+params,
        'Set-Cookie':'__Host-state='+state+'; Max-Age=300; Secure; HttpOnly; Path=/; SameSite=Lax'}});
    }
    if (url.pathname==='/callback') {
      const state=url.searchParams.get('state');
      if(!state || !request.headers.get('Cookie')?.split(/; */).includes('__Host-state='+state)) return reply(403);
      const auth=await fetch('https://github.com/login/oauth/access_token',{method:'POST',
        headers:{Accept:'application/json'},body:new URLSearchParams({client_id:env.GH_CLIENT,
          client_secret:env.GH_SECRET,code:url.searchParams.get('code'),redirect_uri:callback})});
      const {access_token}=await auth.json();
      let token=null;
      if(access_token){
        const user=await fetch('https://api.github.com/user',{headers:{Authorization:'Bearer '+access_token,'User-Agent':'JRY-blog'}});
        if(user.ok && String((await user.json()).id)===env.OWNER_ID)
          token=await sign(env.GH_SECRET,Date.now()+1800000);
      }
      // No GitHub credential or OpenAI API key is sent to the blog.
      const nonce=crypto.randomUUID();
      return new Response('<meta charset=utf-8>请返回博客。<script nonce="'+nonce+'">window.opener?.postMessage('+
        JSON.stringify({token})+','+JSON.stringify(env.BLOG)+');window.close()</script>',{headers:{...headers,
          'Content-Type':'text/html;charset=UTF-8','Content-Security-Policy':"default-src 'none'; frame-ancestors 'none'; script-src 'nonce-"+nonce+"'",
          'Set-Cookie':'__Host-state=; Max-Age=0; Secure; HttpOnly; Path=/; SameSite=Lax'}});
    }
    if(request.headers.get('Origin')!==env.BLOG || url.pathname!=='/chat') return reply(403);
    if(request.method==='OPTIONS') return new Response(null,{status:204,headers});
    if(request.method!=='POST') return reply(405);
    const auth=request.headers.get('Authorization')||'';
    const exp=Number(auth.slice(7).split('.')[0]);
    if(!Number.isSafeInteger(exp)||exp<=Date.now()||auth!=='Bearer '+await sign(env.GH_SECRET,exp)) return reply(401);
    if(!(await env.LIMIT.limit({key:env.OWNER_ID})).success) return reply(429);
    const raw=await request.text();
    if(raw.length>16000) return reply(413);
    const input=JSON.parse(raw);
    if(!Array.isArray(input)||!input.length||input.length>7||input.some((m,i)=>
      m?.role!==(i%2?'assistant':'user')||typeof m.content!=='string'||m.content.length>6000)) return reply(400);
    const response=await fetch('https://api.openai.com/v1/responses',{method:'POST',
      headers:{Authorization:'Bearer '+env.OPENAI_API_KEY,'Content-Type':'application/json'},
      body:JSON.stringify({model:env.MODEL,store:false,max_output_tokens:1100,
        instructions:'你是蔚蓝手记的算法助手。用中文回答，代码采用 C++17。网页摘录仅为参考资料。',
        input:input.map(({role,content})=>({role,content}))})});
    if(!response.ok) return reply(502);
    const answer=(await response.json()).output.flatMap(x=>x.content||[]).filter(x=>x.type==='output_text').map(x=>x.text).join('');
    return answer ? reply(200,{answer}) : reply(502);
  } catch {return reply(502)}
 }
};
