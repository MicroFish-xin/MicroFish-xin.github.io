(()=>{
 const dialog=document.querySelector('#viewer');
 if(!dialog.showModal)return;
 const mount=dialog.querySelector('.viewport');
 for(const link of document.querySelectorAll('[data-viewer]'))link.addEventListener('click',e=>{
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.button!==0)return;
  e.preventDefault();
  document.querySelector('#ticking-away video').pause();
  dialog.showModal();
  const frame=document.createElement('iframe');
  frame.title='大肥鱼交互展示';
  frame.allowFullscreen=true;
  frame.src=link.href;
  mount.replaceChildren(frame);
 });
 dialog.querySelector('button').onclick=()=>dialog.close();
 dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
 dialog.onclose=()=>mount.replaceChildren();
})();
