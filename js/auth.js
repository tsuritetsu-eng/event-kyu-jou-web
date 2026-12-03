import { $, api, state } from "./api.js";
export function updateAccountButton(){const button=$("#accountButton");if(button)button.textContent=state.user?"ログアウト":"ログイン / 登録";}
export function openAuth(){const dialog=$("#authDialog");if(!dialog)return;state.authMode="login";updateAuthMode();$("#authMessage").textContent="";dialog.showModal();}
function updateAuthMode(){const register=state.authMode==="register";$("#authTitle").textContent=register?"アカウント登録":"ログイン";$("#authSubmit").textContent=register?"登録する":"ログイン";$("#toggleAuth").textContent=register?"ログインはこちら":"アカウントを新規作成する";$("#authPassword").autocomplete=register?"new-password":"current-password";}
export async function loadMe(){if(!state.token){state.user=null;updateAccountButton();return;}try{const d=await api("/api/me");state.user=d.user;}catch{state.token="";state.user=null;localStorage.removeItem("kyujou_token");}updateAccountButton();}
export function requireAuth(callback){if(state.user){callback?.();return true;}state.afterAuth=callback||null;openAuth();return false;}
export function initAuth(){const account=$("#accountButton");if(account)account.onclick=()=>{if(state.user){if(confirm("ログアウトしますか？")){state.token="";state.user=null;localStorage.removeItem("kyujou_token");location.reload();}}else openAuth();};
 const form=$("#authForm");if(!form)return;
 form.addEventListener("submit",async e=>{e.preventDefault();const message=$("#authMessage"),submit=$("#authSubmit");message.textContent="処理中…";submit.disabled=true;try{const d=await api("/api/auth/"+(state.authMode==="register"?"register":"login"),{method:"POST",body:JSON.stringify({email:$("#authEmail").value.trim(),password:$("#authPassword").value})});state.token=d.token;state.user=d.user;localStorage.setItem("kyujou_token",state.token);$("#authDialog").close();updateAccountButton();const next=state.afterAuth;state.afterAuth=null;if(next)next();}catch(error){message.textContent=error.message;}finally{submit.disabled=false;}});
 $("#toggleAuth").onclick=()=>{state.authMode=state.authMode==="login"?"register":"login";$("#authMessage").textContent="";updateAuthMode();};
}
