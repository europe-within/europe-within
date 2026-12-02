(()=>{
const intro=document.getElementById('intro'),video=document.getElementById('intro-video'),site=document.getElementById('site'),skip=document.getElementById('skip'),header=document.querySelector('.masthead img');
if(!intro||!header)return;
try{if(sessionStorage.getItem('ew-intro-seen')==='1')return}catch(e){}
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
let done=false,raf=0,timer;
function position(progress){
 const r=header.getBoundingClientRect(),o=intro.getBoundingClientRect();
 const w=Math.min(o.width,o.height*16/9),h=w*9/16;
 const start=[(o.width-w)/2,(o.height-h)/2,w,h],end=[r.left-o.left,r.top-o.top,r.width,r.height];
 const t=progress*progress*(3-2*progress);
 const a=start.map((v,i)=>v+(end[i]-v)*t);
 ['left','top','width','height'].forEach((k,i)=>video.style[k]=a[i]+'px');
}
 function frame(){if(done)return;const duration=video.duration;const p=Number.isFinite(duration)?Math.max(0,Math.min(1,(video.currentTime-duration+2.2)/0.5)):0;position(p);if(p>=1){finish();return}raf=requestAnimationFrame(frame)}
function finish(){if(done)return;done=true;clearTimeout(timer);cancelAnimationFrame(raf);position(1);video.pause();intro.hidden=true;site.inert=false;document.body.classList.remove('intro-active');try{sessionStorage.setItem('ew-intro-seen','1')}catch(e){}}
intro.hidden=false;site.inert=true;document.body.classList.add('intro-active');skip.focus({preventScroll:true});skip.addEventListener('click',finish);video.addEventListener('ended',finish);video.addEventListener('error',finish);document.addEventListener('keydown',e=>{if(e.key==='Escape')finish()});video.src=video.dataset.src;video.muted=true;position(0);raf=requestAnimationFrame(frame);timer=setTimeout(finish,30000);video.play().catch(finish);
})();
