export async function onRequest({request,env,next}){const u=new URL(request.url);const res=await next();
 if(request.method!=='GET'||!(u.pathname==='/'||u.pathname==='/index.html'))return res;
 const h=new Headers(res.headers);h.set('cache-control','no-store');
 const c=env.BV&&await env.BV.get('cfg');
 let html=await res.text();
 if(c){const m=html.match(/<script id="bvpub" type="application\/json">([\s\S]*?)<\/script>/);
  const ts=s=>{const x=/"_ts":(\d+)/.exec(s||'');return x?+x[1]:0};
  if(m&&ts(c)>ts(m[1]))html=html.slice(0,m.index)+'<script id="bvpub" type="application/json">'+c+'</script>'+html.slice(m.index+m[0].length)}
 return new Response(html,{status:res.status,headers:h})}
