export async function onRequest({request,env,next}){const u=new URL(request.url);const res=await next();
 if(request.method!=='GET'||!(u.pathname==='/'||u.pathname==='/index.html'))return res;
 const h=new Headers(res.headers);h.set('cache-control','no-store');
 const c=env.BV&&await env.BV.get('cfg');if(!c)return new Response(res.body,{status:res.status,headers:h});
 const out=new HTMLRewriter().on('script#bvpub',{element(e){e.setInnerContent(c,{html:true})}}).transform(res);
 return new Response(out.body,{status:out.status,headers:h})}
