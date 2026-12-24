(()=>{
 document.querySelectorAll('dialog.cinema').forEach(box=>{
 const film=box.closest('article');
 if(!box.showModal)return;
 const get=s=>box.querySelector(s),v=get('video'),bar=get('input'),play=get('[data-play]'),full=get('[data-full]'),mute=get('[data-mute]'),start=film.querySelector('.film-actions button');
 const duration=Number(bar.max);
 const time=n=>Math.floor(n/60)+':'+String(Math.floor(n%60)).padStart(2,'0');
 function update(){
  const total=v.duration||duration;
  bar.max=total;bar.value=v.currentTime;
  get('.clock').textContent=time(v.currentTime)+' / '+time(Math.round(total));
  bar.setAttribute('aria-valuetext',get('.clock').textContent);
  play.textContent=v.ended?'重播':v.paused?'播放':'暂停';
  mute.textContent=v.muted?'开声':'静音';
 }
 function run(){v.play().catch(()=>{if(v.error)get('.clock').textContent='加载失败';updatePlay()})}
 function updatePlay(){play.textContent=v.paused?'播放':'暂停'}
 function toggle(){if(v.paused)run();else v.pause()}
 function open(){box.showModal();run()}
 start.hidden=false;start.onclick=open;
 film.querySelector('.film-poster').onclick=e=>{if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();open()};
 play.onclick=v.onclick=toggle;
 mute.onclick=()=>{v.muted=!v.muted};
 bar.oninput=()=>{v.currentTime=Number(bar.value)};
 for(const name of ['timeupdate','loadedmetadata','play','pause','ended','volumechange'])v.addEventListener(name,update);
 full.hidden=!document.fullscreenEnabled;
 full.onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else await document.documentElement.requestFullscreen()}catch{full.hidden=true}};
 document.addEventListener('fullscreenchange',()=>full.textContent=box.open&&document.fullscreenElement?'退出':'全屏');
 get('[data-close]').onclick=()=>box.close();
 box.onclick=e=>{if(e.target===box)box.close()};
 box.onclose=()=>{v.pause();if(document.fullscreenElement===document.documentElement)document.exitFullscreen();start.textContent=v.currentTime&&!v.ended?'▶ 继续播放':'▶ 播放作品'};
 box.onkeydown=e=>{if(e.code==='Space'&&e.target.tagName!=='BUTTON'){e.preventDefault();toggle()}};
 });
})();
