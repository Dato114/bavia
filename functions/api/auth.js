import {authOk} from '../../lib/bv.js';
export async function onRequestPost({env,request}){if(!env.BV)return new Response('no storage',{status:503});return new Response(null,{status:(await authOk(env,request,true))?204:401})}
