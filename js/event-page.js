import { $, } from "./api.js";
import { loadMe, initAuth } from "./auth.js";
import { renderEventDetail } from "./events.js";
import { initPosts, loadPosts } from "./posts.js";
async function start(){initAuth();await loadMe();const id=new URLSearchParams(location.search).get("id");if(!id){$("#eventTitle").textContent="イベントが指定されていません";return;}try{await renderEventDetail(id);initPosts({eventId:id});await loadPosts({eventId:id});}catch(e){$("#eventTitle").textContent=e.message;}}
start();
