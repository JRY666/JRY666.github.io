import assert from 'node:assert/strict';
import app from './worker.mjs';
const env={BLOG:'https://blog.example',GH_CLIENT:'id',GH_SECRET:'dev',OPENAI_API_KEY:'mock',OWNER_ID:'123',MODEL:'test',LIMIT:{limit:async()=>({success:true})}};
const call=(path,options)=>app.fetch(new Request('https://example.com'+path,options),env);
const chat=(token,body=[{role:'user',content:'hi'}])=>call('/chat',{method:'POST',headers:{Origin:env.BLOG,Authorization:'Bearer '+token},body:JSON.stringify(body)});
let owner=false,requests=0;
global.fetch=async (url,opt)=>{
 if(url.endsWith('/access_token')) return Response.json({access_token:'fake'});
 if(url.endsWith('/user')) return Response.json({id:owner?123:321});
 assert.equal(url,'https://api.openai.com/v1/responses');
 requests++;
 assert.equal(JSON.parse(opt.body).model,'test');
 return Response.json({output:[{content:[{type:'output_text',text:'ok'}]}]});
};
async function login(){
 const res=await call('/login');
 const state=new URL(res.headers.get('location')).searchParams.get('state');
 const cb=await call('/callback?code=123&state='+state,{headers:{Cookie:res.headers.get('set-cookie').split(';')[0]}});
 return JSON.parse((await cb.text()).match(/postMessage\((\{.*?\}),/)[1]).token;
}
assert.equal((await call('/callback?state=no')).status,403);
assert.equal((await chat('123')).status,401);
assert.equal(await login(),null);
owner=true;
const token=await login();
assert.ok(token);
assert.equal((await chat(token+'X')).status,401);
assert.equal((await chat(token,[{role:'system',content:'test'}])).status,400);
assert.equal(requests,0);
assert.equal((await (await chat(token)).json()).answer,'ok');
env.LIMIT.limit=async()=>({success:false});
assert.equal((await chat(token)).status,429);
assert.equal(requests,1);
console.log('OAuth, owner check, signed session, model routing and rate limit OK (mock services)');
