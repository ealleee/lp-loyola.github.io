"use strict";
const $=(s,c=document)=>c.querySelector(s),$$=(s,c=document)=>[...c.querySelectorAll(s)];
const body=document.body,navbar=$("#navbar"),sidebar=$("#sidebar"),overlay=$("#overlay"),menuToggle=$("#menuToggle"),modal=$("#projectModal");
function setMenu(open){if(!sidebar||!overlay||!menuToggle)return;sidebar.classList.toggle("open",open);overlay.classList.toggle("open",open);body.classList.toggle("no-scroll",open);menuToggle.setAttribute("aria-expanded",String(open));}
menuToggle?.addEventListener("click",()=>setMenu(!sidebar.classList.contains("open")));$("#menuClose")?.addEventListener("click",()=>setMenu(false));overlay?.addEventListener("click",()=>setMenu(false));$$("#sidebar a").forEach(a=>a.addEventListener("click",()=>setMenu(false)));
const revealEls=$$(".reveal,.reveal-left,.reveal-right");if("IntersectionObserver" in window){const obs=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");obs.unobserve(e.target)}}),{threshold:.1});revealEls.forEach(e=>obs.observe(e));}else revealEls.forEach(e=>e.classList.add("visible"));
if("IntersectionObserver" in window){const co=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;const el=e.target,t=+el.dataset.count,s=el.dataset.suffix||"";if(t>100)el.textContent=t+s;else{let n=0;const timer=setInterval(()=>{el.textContent=++n+s;if(n>=t)clearInterval(timer)},70)}co.unobserve(el)}),{threshold:.4});$$("[data-count]").forEach(e=>co.observe(e));}
const roles=["business applications.","enterprise systems.","database solutions.","workflow automation."];let ri=0,ci=0,deleting=false;function typeRole(){const el=$("#typeText");if(!el)return;const w=roles[ri];ci+=deleting?-1:1;el.textContent=w.slice(0,ci);let delay=deleting?35:65;if(!deleting&&ci===w.length){deleting=true;delay=1500}else if(deleting&&ci===0){deleting=false;ri=(ri+1)%roles.length;delay=300}setTimeout(typeRole,delay)}setTimeout(typeRole,900);
const projects=[
{id:"etds",short:"ETDS",num:"01",type:"ENTERPRISE SYSTEM",title:"Employee Ticket Distribution System",desc:"A business application focused on employee ticket distribution and structured operational processing.",tags:["Laravel","SQL Server"],images:[
{src:"projects/ETDS/ETDS_LoginPage1.png",title:"Login Page 1"},{src:"projects/ETDS/ETDS_LoginPage2.png",title:"Login Page 2"},{src:"projects/ETDS/ETDS_Prev1.png",title:"ETDS Preview 1"},{src:"projects/ETDS/ETDS_Prev2.png",title:"ETDS Preview 2"},{src:"projects/ETDS/ETDS_Prev3.png",title:"ETDS Preview 3"},{src:"projects/ETDS/ETDS_Prev4.png",title:"ETDS Preview 4"},{src:"projects/ETDS/ETDS_Prev5.png",title:"ETDS Preview 5"},{src:"projects/ETDS/ETDS_Prev6.png",title:"ETDS Preview 6"},{src:"projects/ETDS/ETDS_Prev7.png",title:"ETDS Preview 7"},{src:"projects/ETDS/ETDS_Prev8.png",title:"ETDS Preview 8"}]},
{id:"edps",short:"EDPS",num:"02",type:"DATA PROCESSING",title:"Employee Data Processing System",desc:"An employee data processing solution integrating desktop development, SQL Server and IBM AS400 data.",tags:["VB.NET","SQL Server","IBM AS400"],images:[{src:"projects/EDPS/EDPS_Preview.png",title:"EDPS Preview"}]},
{id:"miswia",short:"MIS-WIA",num:"03",type:"DOCUMENT MANAGEMENT",title:"MIS Work Instruction Archives",desc:"A document management solution designed to organize and provide access to MIS work instruction archives.",tags:["Document Management","Archive","Workflow"],images:[]},
{id:"lbms",short:"LBMS",num:"04",type:"MONITORING SYSTEM",title:"Line Barcode Monitoring System",desc:"A monitoring application supporting barcode-related line operations using web development and IBM AS400 integration.",tags:["CodeIgniter 4","IBM AS400"],images:[{src:"projects/LBMS/LBMS_Prev1.png",title:"LBMS Preview 1"},{src:"projects/LBMS/LBMS_Prev2.png",title:"LBMS Preview 2"},{src:"projects/LBMS/LBMS_Prev3.png",title:"LBMS Preview 3"},{src:"projects/LBMS/LBMS_Prev4.png",title:"LBMS Preview 4"},{src:"projects/LBMS/LBMS_Prev5.png",title:"LBMS Preview 5"}]},
{id:"oars",short:"OARS",num:"05",type:"REPORTING SYSTEM",title:"Overtime Analysis Report System",desc:"A reporting system focused on overtime information, analysis and easier review of operational data.",tags:["Reporting","Analysis"],images:[]},
{id:"eams",short:"EAMS",num:"06",type:"ATTENDANCE SYSTEM",title:"Employee Attendance Monitoring System",desc:"An application for monitoring employee attendance information and supporting attendance-related reporting.",tags:["Attendance","Monitoring"],images:[{src:"projects/EAMS/EAMS_Prev1.png",title:"EAMS Preview 1"},{src:"projects/EAMS/EAMS_Prev2.png",title:"EAMS Preview 2"},{src:"projects/EAMS/EAMS_Prev3.png",title:"EAMS Preview 3"},{src:"projects/EAMS/EAMS_Prev4.png",title:"EAMS Preview 4"},{src:"projects/EAMS/EAMS_Prev5.png",title:"EAMS Preview 5"}]}
];
let activeProject=0,activeImage=0;
function showImage(index){const images=projects[activeProject].images||[];if(!images.length)return;activeImage=(index+images.length)%images.length;const img=images[activeImage];$("#modalScreenshot").src=img.src;$("#modalScreenshot").alt=projects[activeProject].title+" - "+img.title;$("#modalScreenshotCaption").textContent=img.title;$$(".project-thumbnail").forEach((b,i)=>b.classList.toggle("active",i===activeImage));}
function renderModal(index){activeProject=(index+projects.length)%projects.length;activeImage=0;const p=projects[activeProject];$("#modalNumber").textContent=p.num;$("#modalShort").textContent=p.short;$("#modalType").textContent=p.type;$("#modalTitle").textContent=p.title;$("#modalDescription").textContent=p.desc;$("#modalTags").innerHTML=p.tags.map(t=>`<span>${t}</span>`).join("");const media=$("#modalMedia"),placeholder=$("#modalMediaPlaceholder"),gallery=$("#modalThumbnailGallery"),images=p.images||[];if(images.length){media.style.display="block";placeholder.style.display="none";$("#screenshotCount").textContent=`${images.length} ${images.length===1?"screenshot":"screenshots"}`;gallery.innerHTML=images.map((im,i)=>`<button type="button" class="project-thumbnail ${i===0?"active":""}" data-index="${i}" aria-label="View ${im.title}"><img src="${im.src}" alt="${im.title}" loading="lazy"></button>`).join("");gallery.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>showImage(+b.dataset.index)));showImage(0);}else{media.style.display="none";placeholder.style.display="block";gallery.innerHTML="";$("#modalScreenshot").removeAttribute("src");}}
// Keep the closed dialog from intercepting clicks on project cards.
// The stylesheet still controls the modal appearance and animations.
if(modal){
  const modalInteractionStyle=document.createElement("style");
  modalInteractionStyle.textContent="#projectModal:not(.open){pointer-events:none!important}#projectModal.open{pointer-events:auto!important}";
  document.head.appendChild(modalInteractionStyle);
}
let lastProjectTrigger=null;
function openProject(id,trigger=null){
  if(!modal)return;
  const i=projects.findIndex(p=>p.id===id);
  if(i<0)return;
  lastProjectTrigger=trigger;
  renderModal(i);
  modal.classList.add("open");
  modal.setAttribute("aria-hidden","false");
  body.classList.add("no-scroll");
  $("#modalClose")?.focus({preventScroll:true});
}
function closeProject(){
  if(!modal||!modal.classList.contains("open"))return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden","true");
  body.classList.toggle("no-scroll",!!sidebar?.classList.contains("open"));
  lastProjectTrigger?.focus({preventScroll:true});
}
// Delegation keeps project buttons working after repeated open/close cycles.
document.addEventListener("click",e=>{
  const trigger=e.target.closest(".project-open[data-modal]");
  if(trigger){e.preventDefault();openProject(trigger.dataset.modal,trigger);}
});
$("#modalClose")?.addEventListener("click",closeProject);
$("#modalPrev")?.addEventListener("click",()=>renderModal(activeProject-1));$("#modalNext")?.addEventListener("click",()=>renderModal(activeProject+1));$("#imagePrev")?.addEventListener("click",()=>showImage(activeImage-1));$("#imageNext")?.addEventListener("click",()=>showImage(activeImage+1));modal?.addEventListener("click",e=>{if(e.target===modal)closeProject()});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeProject();setMenu(false)}if(!modal?.classList.contains("open"))return;if(e.key==="ArrowLeft")showImage(activeImage-1);if(e.key==="ArrowRight")showImage(activeImage+1)});
const sections=$$("main section[id]"),links=$$("#sidebar a[href^='#']");function onScroll(){const y=scrollY;navbar?.classList.toggle("scrolled",y>20);const max=document.documentElement.scrollHeight-innerHeight;$("#progress").style.width=(max?y/max*100:0)+"%";let cur="home";sections.forEach(s=>{if(y>=s.offsetTop-170)cur=s.id});links.forEach(a=>a.classList.toggle("active",a.getAttribute("href")==="#"+cur))}addEventListener("scroll",onScroll,{passive:true});onScroll();