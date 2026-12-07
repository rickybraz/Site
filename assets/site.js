'use strict';
const one=(s,p=document)=>p.querySelector(s),all=s=>Array.from(document.querySelectorAll(s));
const toggle=one('.toggle'),nav=one('#nav');
function menu(on){nav.classList.toggle('open',on);toggle.setAttribute('aria-expanded',String(on))}
toggle.onclick=()=>menu(!nav.classList.contains('open'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){menu(false);toggle.focus()}});
document.addEventListener('click',e=>{if(!e.target.closest('header')||e.target.closest('#nav a'))menu(false)});
const mobile=matchMedia('(max-width:820px)');
function resize(){toggle.hidden=!mobile.matches;menu(false)}
resize();mobile.addEventListener('change',resize);document.documentElement.classList.add('js');
const slides=all('template[data-slide]');
if(slides.length){
 let current=0;
 function move(d){current=(current+d+slides.length)%slides.length;const slide=slides[current];one('.scene').replaceChildren(slide.content.cloneNode(true));one('.caption').textContent=slide.dataset.slide}
 one('.controls .prev').onclick=()=>move(-1);one('.controls .next').onclick=()=>move(1);one('.controls').hidden=false;
}
const box=one('dialog'),photos=all('.photo');
if(box&&box.showModal){
 let index=0,origin;
 one('figure',box).prepend(document.createElement('img'));
 function show(i){index=(i+photos.length)%photos.length;const a=photos[index],im=one('img',box);im.alt=one('img',a).alt;im.src=a.href;one('figcaption',box).textContent=a.dataset.caption+' · '+(index+1)+' / '+photos.length}
 photos.forEach((a,i)=>{a.setAttribute('aria-haspopup','dialog');a.onclick=e=>{if(e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return;e.preventDefault();origin=a;show(i);box.showModal()}});
 one('.close',box).onclick=()=>box.close();one('.prev',box).onclick=()=>show(index-1);one('.next',box).onclick=()=>show(index+1);
 box.onkeydown=e=>{if(e.key==='ArrowLeft')show(index-1);if(e.key==='ArrowRight')show(index+1)};
 box.onclose=()=>origin?.focus();box.onclick=e=>{const r=box.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)box.close()};
}
