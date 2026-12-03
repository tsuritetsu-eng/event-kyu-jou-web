import { loadMe, initAuth } from "./auth.js";
import { initEventManagement } from "./events.js";
async function start(){initAuth();await loadMe();await initEventManagement();}
start();
