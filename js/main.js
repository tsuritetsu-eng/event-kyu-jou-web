import { $, } from "./api.js";
import { loadMe, initAuth } from "./auth.js";
import { loadEvents, fillEventSelect, renderEventCards } from "./events.js";
import { initPosts, loadPosts } from "./posts.js";
async function start(){initAuth();await loadMe();try{await loadEvents();renderEventCards($("#eventList"));fillEventSelect($("#eventFilter"));fillEventSelect($("#postEventId"));}catch(e){console.error(e);}initPosts();await loadPosts();}
start();
