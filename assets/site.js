// A file preview needs the explicit index filename that web servers resolve automatically.
if (location.protocol === 'file:') {
 for (const link of document.querySelectorAll('a[href]')) {
  const url = new URL(link.href);
  if (url.protocol === 'file:' && url.pathname.endsWith('/')) {
   url.pathname += 'index.html';
   link.href = url.href;
  }
 }
}
const panel = document.getElementById('sidepanel');
const toggle = document.querySelector('.drawer-toggle');
const compact = matchMedia('(max-width: 900px)');
function syncPanel() {
 if (panel.matches(':modal')) panel.close();
 // The desktop sidebar is persistent navigation. Showing it must not move focus.
 panel.toggleAttribute('open', !compact.matches);
 toggle.setAttribute('aria-expanded','false');
}
syncPanel();
compact.addEventListener('change',syncPanel);
toggle.addEventListener('click',()=>{
 panel.showModal();
 toggle.setAttribute('aria-expanded','true');
 panel.querySelector('.drawer-close').focus();
});
panel.querySelector('.drawer-close').addEventListener('click',()=>panel.close());
panel.addEventListener('click',event=>{
 if(event.target!==panel || !compact.matches) return;
 const bounds=panel.getBoundingClientRect();
 if(event.clientX>bounds.right || event.clientY>bounds.bottom) panel.close();
});
panel.addEventListener('close',()=>{
 if(compact.matches && !panel.open){
  if(toggle.getAttribute('aria-expanded')==='true') toggle.focus();
  toggle.setAttribute('aria-expanded','false');
 }
});
const buttons = document.querySelectorAll('[data-filter]');
buttons.forEach(button=>button.addEventListener('click',()=>{
 const selected=button.dataset.filter;
 let count=0;
 document.querySelectorAll('[data-group]').forEach(item=>{
  item.hidden=Boolean(selected && item.dataset.group!==selected);
  if(!item.hidden) count++;
 });
 buttons.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
 document.querySelector('[role=status]').textContent=count+' entries shown';
}));
const canvas=document.querySelector('canvas');
if(canvas){
 const ctx=canvas.getContext('2d');
 // A projected, folded lattice, drawn as an illustration rather than a molecular structure.
 const points=[];
 for(let r=0;r<20;r++){
  points[r]=[];
  for(let c=0;c<34;c++){
   const u=(c-16.5)/16.5,v=(r-9.5)/9.5;
   const phase=u*4.3+v*2.1;
   points[r][c]=[400+u*326+v*51+Math.sin(phase)*34,303+v*113-u*102+Math.sin(phase)*83+Math.cos(v*3-u)*30];
  }
 }
 for(let r=0;r<20;r++)for(let c=0;c<34;c++){
  const [x,y]=points[r][c];
  for(const next of [points[r][c+1],(r+c)%2===0?points[r+1]?.[c]:null]){
   if(!next)continue;
   ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(...next);ctx.strokeStyle='rgba(207,233,136,'+(0.39+r/45)+')';ctx.lineWidth=1.65;ctx.stroke();
  }
  ctx.fillStyle=(r+c)%13===0?'#e0ff8c':'#a2c279';ctx.beginPath();ctx.arc(x,y,(r+c)%13===0?4.5:1.9,0,Math.PI*2);ctx.fill();
 }
}

const theme = document.querySelector('.theme');
function setTheme(dark){
 document.documentElement.dataset.theme = dark ? 'dark' : 'light';
 theme.setAttribute('aria-pressed', String(dark));
 theme.textContent = dark ? 'Light mode' : 'Dark mode';
}
setTheme(document.documentElement.dataset.theme === 'dark');
theme.addEventListener('click',()=>{
 setTheme(document.documentElement.dataset.theme!=='dark');
 try {localStorage.setItem('borun-theme',document.documentElement.dataset.theme);} catch {}
});
