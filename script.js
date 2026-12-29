const introScreen=document.getElementById("introScreen");
const introVideo=document.getElementById("introVideo");
const invitation=document.getElementById("invitation");
const openInvite=document.getElementById("openInvite");
const pages=Array.from(document.querySelectorAll(".page"));
const prevBtn=document.getElementById("prevBtn");
const nextBtn=document.getElementById("nextBtn");
const pageCount=document.getElementById("pageCount");
const pageDots=document.getElementById("pageDots");
const homeBtn=document.getElementById("homeBtn");
let currentPage=0;

function showInvitation(){
  introVideo.pause();
  introScreen.classList.add("hidden");
  invitation.classList.remove("hidden");
  showPage(0);
  window.scrollTo({top:0,behavior:"smooth"});
}
function showPage(index){
  currentPage=Math.max(0,Math.min(index,pages.length-1));
  pages.forEach((page,i)=>page.classList.toggle("active",i===currentPage));
  pageCount.textContent=`பக்கம் ${currentPage+1} / ${pages.length}`;
  prevBtn.disabled=currentPage===0;
  nextBtn.textContent=currentPage===pages.length-1?"மீண்டும் தொடங்கு ↻":"அடுத்தது →";
  Array.from(pageDots.children).forEach((dot,i)=>dot.classList.toggle("active",i===currentPage));
  window.scrollTo({top:0,behavior:"smooth"});
}
pages.forEach((page,i)=>{
  const dot=document.createElement("button");
  dot.className="dot";dot.type="button";
  dot.title=page.dataset.title||`பக்கம் ${i+1}`;
  dot.setAttribute("aria-label",dot.title);
  dot.addEventListener("click",()=>showPage(i));
  pageDots.appendChild(dot);
});
openInvite.addEventListener("click",showInvitation);
prevBtn.addEventListener("click",()=>showPage(currentPage-1));
nextBtn.addEventListener("click",()=>showPage(currentPage===pages.length-1?0:currentPage+1));
homeBtn.addEventListener("click",()=>showPage(0));

function updateCountdown(){
  const target=new Date("2027-03-10T09:00:00+05:30").getTime();
  const distance=target-Date.now();
  const el=document.getElementById("countdown");
  if(!el)return;
  if(distance<=0){el.textContent="திருமண நாள் வந்துவிட்டது!";return;}
  const d=Math.floor(distance/86400000);
  const h=Math.floor((distance%86400000)/3600000);
  const m=Math.floor((distance%3600000)/60000);
  const s=Math.floor((distance%60000)/1000);
  el.textContent=`${d} நாள் · ${h} மணி · ${m} நிமிடம் · ${s} விநாடி`;
}
updateCountdown();
setInterval(updateCountdown,1000);

// ஒலியுடன் காணொளி: உலாவிகள் தானியங்கி ஒலியைத் தடுக்கலாம்.
// பார்வையாளர் காணொளியின் Play பொத்தானை அழுத்தும்போது ஒலி இயங்கும்.
introVideo.muted=false;
introVideo.volume=1;
introVideo.addEventListener("ended",()=>{
  openInvite.textContent="காணொளி முடிந்தது – அழைப்பிதழைத் திறக்க";
});
