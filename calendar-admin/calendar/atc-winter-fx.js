/* ATC Calendar Christmas visual effects. No calendar data or shift logic is touched. */
(()=>{'use strict';
const END=new Date(2027,0,1,0,0,0,0).getTime();
if(Date.now()>=END||document.getElementById('atcWinterFX'))return;
const root=document.createElement('div');root.id='atcWinterFX';root.setAttribute('aria-hidden','true');
root.innerHTML='<canvas></canvas><div class="atc-winter-sleigh"><span>🦌</span><span>🦌</span><span>🦌</span><span>🛷</span><span>🎅</span></div>';
document.body.insertBefore(root,document.body.firstChild);
document.body.classList.add('atc-winter-active');
const canvas=root.querySelector('canvas'),ctx=canvas.getContext('2d',{alpha:true});
if(!ctx)return;
let w=0,h=0,flakes=[],raf=0,last=0;
const reduced=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function resize(){const dpr=Math.min(window.devicePixelRatio||1,1.5);w=window.innerWidth;h=window.innerHeight;canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr);ctx.setTransform(dpr,0,0,dpr,0,0);const count=reduced?22:(w<600?55:95);flakes=Array.from({length:count},()=>({x:Math.random()*w,y:Math.random()*h,r:1+Math.random()*2.5,v:.45+Math.random()*1.25,drift:(Math.random()-.5)*.55,phase:Math.random()*Math.PI*2,alpha:.35+Math.random()*.55}));}
function frame(t){if(Date.now()>=END){cancelAnimationFrame(raf);root.remove();document.body.classList.remove('atc-winter-active');return;}if(t-last<28){raf=requestAnimationFrame(frame);return;}last=t;ctx.clearRect(0,0,w,h);for(const f of flakes){f.y+=f.v;f.x+=f.drift+Math.sin(t/950+f.phase)*.28;if(f.y>h+5){f.y=-5;f.x=Math.random()*w;}if(f.x>w+5)f.x=-5;if(f.x< -5)f.x=w+5;ctx.beginPath();ctx.fillStyle='rgba(255,255,255,'+f.alpha+')';ctx.arc(f.x,f.y,f.r,0,Math.PI*2);ctx.fill();}raf=requestAnimationFrame(frame);}
resize();window.addEventListener('resize',resize,{passive:true});document.addEventListener('visibilitychange',()=>{if(document.hidden){cancelAnimationFrame(raf);}else if(Date.now()<END){last=0;raf=requestAnimationFrame(frame);}});
if(!document.hidden)raf=requestAnimationFrame(frame);
})();
