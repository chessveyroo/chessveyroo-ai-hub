const tools = [
 {id:"vidiq",name:"vidIQ",group:"ideas growth",desc:"YouTube keyword research, ideas and channel insights"},
 {id:"youtube-research",name:"YouTube Research",group:"ideas",desc:"Find topics and study public videos"},
 {id:"script-ai",name:"Script Assistant",group:"ideas",desc:"Hooks, outlines and scripts"},
 {id:"ffmpeg",name:"FFmpeg Video Engine",group:"edit",desc:"Cut, resize, merge and process video"},
 {id:"captions",name:"AI Captions",group:"edit",desc:"Speech-to-text subtitles"},
 {id:"audio",name:"Audio & Music Tool",group:"edit",desc:"Voice, sound effects and licensed music"},
 {id:"canva",name:"Canva",group:"thumbnail",desc:"Editable thumbnail designs"},
 {id:"image-ai",name:"Image AI",group:"thumbnail",desc:"Generate thumbnail artwork"},
 {id:"bg-remove",name:"Background Remover",group:"thumbnail",desc:"Remove or replace image backgrounds"},
 {id:"youtube-analytics",name:"YouTube Analytics",group:"growth",desc:"Views, watch time and audience metrics"},
 {id:"seo",name:"SEO Assistant",group:"growth",desc:"Titles, descriptions, tags and chapters"}
];
const descriptions={ideas:"Discover topics and prepare scripts for an international audience.",edit:"Plan and process your video with editing tools.",thumbnail:"Create thumbnail concepts and artwork.",growth:"Understand performance and improve channel packaging."};
const names={ideas:"Video Ideas",edit:"Edit My Video",thumbnail:"Thumbnail Maker",growth:"Channel Growth"};
const connected=new Set();
const allTools=document.getElementById("allTools");
function toolRow(t){const el=document.createElement("div");el.className="tool";el.innerHTML=`<div><b>${t.name}</b><small>${t.desc}</small></div><button type="button">${connected.has(t.id)?"Added ✓":"Set up"}</button>`;el.querySelector("button").onclick=()=>{if(connected.has(t.id))connected.delete(t.id);else connected.add(t.id);render();};return el;}
function render(){allTools.innerHTML="";tools.forEach(t=>allTools.append(toolRow(t)));document.getElementById("connectedCount").textContent=connected.size+" selected";const panel=document.getElementById("workspacePanel");if(!panel.hidden){const key=panel.dataset.key;const list=tools.filter(t=>t.group.split(" ").includes(key));const holder=document.getElementById("workspaceTools");holder.innerHTML="";list.forEach(t=>holder.append(toolRow(t)));}}
document.querySelectorAll(".workspace").forEach(b=>b.onclick=()=>{const key=b.dataset.module;const panel=document.getElementById("workspacePanel");panel.hidden=false;panel.dataset.key=key;document.getElementById("workspaceTitle").textContent=names[key];document.getElementById("workspaceDesc").textContent=descriptions[key];render();panel.scrollIntoView({behavior:"smooth"});});
document.getElementById("closePanel").onclick=()=>document.getElementById("workspacePanel").hidden=true;
document.getElementById("chatFocus").onclick=()=>document.getElementById("chatInput").focus();
document.querySelectorAll(".chip").forEach(b=>b.onclick=()=>{document.getElementById("chatInput").value=b.dataset.prompt;document.getElementById("chatInput").focus();});
document.getElementById("chatForm").onsubmit=e=>{e.preventDefault();const input=document.getElementById("chatInput");const val=input.value.trim();if(!val)return;const box=document.querySelector(".chatbox");const msg=document.createElement("div");msg.className="message bot";msg.style.marginTop="9px";msg.textContent="Request saved in this demo: “"+val+"” — connect an AI provider in the next build step to get a real response.";box.insertBefore(msg,document.getElementById("chatForm"));input.value="";};
if("serviceWorker" in navigator){window.addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));}
render();