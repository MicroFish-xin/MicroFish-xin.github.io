(()=>{
const $=s=>document.querySelector(s);
const links=[...document.querySelectorAll('nav a')];
let pending=false;
function track(){
 pending=false;
 let a=links.filter(link=>$(link.hash).getBoundingClientRect().top<innerHeight*.35).pop();
 if(scrollY+innerHeight>=document.documentElement.scrollHeight-3)a=links.at(-1);
 links.forEach(l=>l===a?l.setAttribute('aria-current','location'):l.removeAttribute('aria-current'));
}
function schedule(){if(!pending){pending=true;requestAnimationFrame(track)}}
addEventListener('scroll',schedule,{passive:true});addEventListener('resize',schedule);track();
$('.hello').onclick=()=>$('.fish-talk').click();
const canMove=matchMedia('(prefers-reduced-motion:no-preference) and (hover:hover) and (pointer:fine)');
const animate=window.Motion?.animate;
let loops=[];
function drift(){
 loops.forEach(a=>a.cancel());loops=[];
 if(!canMove.matches||!animate||document.hidden)return;
 document.querySelectorAll('.orbit i').forEach((b,i)=>loops.push(animate(b,{y:[0,-9-i,0]},{duration:4+i*.6,repeat:Infinity,ease:'easeInOut'})));
}
canMove.addEventListener('change',drift);document.addEventListener('visibilitychange',drift);drift();
document.querySelectorAll('.lab').forEach(card=>{
 const details=card.querySelector('details'),button=card.querySelector('.copy'),prompt=card.querySelector('.prompt');
 details.ontoggle=()=>{schedule();if(details.open&&animate&&canMove.matches)animate(card.querySelector('.inside'),{opacity:[0,1],y:[-7,0]},{duration:.23})};
 let timer;
 button.onclick=async()=>{
 clearTimeout(timer);
 try{await navigator.clipboard.writeText(prompt.textContent);button.textContent='已复制 ✓'}
 catch{
 const range=document.createRange();range.selectNodeContents(prompt);const sel=getSelection();sel.removeAllRanges();sel.addRange(range);
 let copied=false;try{copied=document.execCommand('copy')}catch{}
 button.textContent=copied?'已复制 ✓':'已选中，请手动复制'
 }
 timer=setTimeout(()=>button.textContent='复制试题',2600)
 };
 card.onchange=()=>card.querySelector('output').textContent=card.querySelectorAll('input:checked').length+' / 3 分';
});
})();
