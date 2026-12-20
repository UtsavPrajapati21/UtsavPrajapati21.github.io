const $=s=>document.querySelector(s),nav=$('nav'),menu=$('#menu')
function toggle(open){nav.classList.toggle('open',open);menu.setAttribute('aria-expanded',open);menu.textContent=open?'×':'☰'}
menu.onclick=()=>toggle(!nav.classList.contains('open'))
document.addEventListener('click',e=>{if(!menu.contains(e.target))toggle(false)})
document.onkeydown=e=>{if(e.key==='Escape')toggle(false)}
function active(){let id='about';for(let s of document.querySelectorAll('section'))if(s.getBoundingClientRect().top<innerHeight*.35)id=s.id
if(scrollY+innerHeight>=document.documentElement.scrollHeight-3)id='contact'
for(let a of nav.children)a.classList.toggle('active',a.hash==='#'+id)}
onscroll=active;active()
for(let art of document.querySelectorAll('.art')){let sound=art.matches('.sound');for(let i=0;i<(sound?65:23);i++){let el=document.createElement('i');el.style.height=(sound?5+Math.pow(Math.sin(i*Math.PI/64),2)*(36+18*Math.sin(i*.5)+16*Math.cos(i*2.3)):10+i*2+13*Math.sin(i*.8)**2+9*Math.cos(i*2)**2)+'%';art.append(el)}}
const c=$('canvas'),ctx=c.getContext('2d'),motion=matchMedia('(prefers-reduced-motion: reduce)')
let phase=0,light=false
try{light=localStorage.theme==='light'}catch{}
function draw(){
document.body.classList.toggle('light',light)
let w=c.clientWidth,h=c.clientHeight,d=Math.min(2,devicePixelRatio)
c.width=w*d;c.height=h*d;ctx.scale(d,d)
let rand=123
const random=()=>((rand=rand*16807%2147483647)/2147483647)
for(let i=0;i<1250;i++){
let x=random(),y=random(),r=random()**4*1.4+.28
ctx.fillStyle='hsla('+(202+random()*65)+',100%,'+(light?45:77)+'%,'+Math.max(0,(x-.33)*random())+')'
ctx.beginPath();ctx.arc(x*w,y*h,r,0,7);ctx.fill()}
const {sin,cos,exp}=Math
for(let j=0;j<110;j++){
let z=j/109
for(let i=0;i<200;i++){
let x=.33+i*.0034,t=(x-.33)/.67
let y=.54+.31*sin(6*t+.7+z*1.9+phase)*(.35+.65*sin(3.14*t))+.26*(z-.5)+.065*cos(13*t+z*5)+.035*sin(17*t-3*z)
let fade=Math.min(1,Math.max(0,(x-.415)*5.6))**2
let a=fade*(.24+.65*(.5+.5*cos(z*12+t*6))+.1*sin(21*t))
let hue=185+82*z+24*sin(5*t+1)
ctx.fillStyle='hsla('+hue+',100%,'+(light?44:63+10*sin(9*t+z*2))+'%,'+a+')'
let r=(.62+z*.81)*Math.min(1,w/980)
ctx.beginPath();ctx.arc(w*x,y*h,r,0,7);ctx.fill()
}}}
$('#theme').onclick=()=>{light=!light;try{localStorage.theme=light?'light':'dark'}catch{}draw()}
onresize=draw;draw()
c.parentNode.onpointermove=e=>{if(!motion.matches&&e.pointerType==='mouse'){phase=(e.clientX/innerWidth-.5)*.22;if(!c.frame)c.frame=requestAnimationFrame(()=>{draw();c.frame=0})}}
