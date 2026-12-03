export const API_BASE = "https://event-kyu-jou-api.mrtsuritetsu.workers.dev";
export const $ = (selector, root=document) => root.querySelector(selector);
export const state = {token:localStorage.getItem("kyujou_token")||"",user:null,events:[],posts:[],afterAuth:null,authMode:"login",myPostsOnly:false};
export const esc = (value="") => String(value).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
export async function api(path,options={}) {
  const headers={"Content-Type":"application/json",...(options.headers||{})};
  if(state.token) headers.Authorization="Bearer "+state.token;
  let response;
  try { response=await fetch(API_BASE+path,{...options,headers}); }
  catch { throw new Error("サーバーに接続できません。通信環境を確認してください。"); }
  const data=await response.json().catch(()=>({error:"サーバーから正しい応答がありません。"}));
  if(!response.ok) throw new Error(data.error||"処理に失敗しました。");
  return data;
}
