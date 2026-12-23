
const viewport=document.querySelector('main'),m=viewport.querySelector('.stage'),params=new URLSearchParams(location.search),test=params.get('test')===checkKey,storeKey='lily26'
const numberFor=k=>items.findIndex(v=>v&&v[0]===k)
let current=numberFor(params.get('m')),selected=1,seen=new Set(),available=new Set()
function read(){
 if(test)return
 try{for(const n of JSON.parse(localStorage.getItem(storeKey)||'[]'))if(items[n])seen.add(n)}catch{}
 for(const n of seen)available.add(n)
}
function save(){
 if(test)return
 read()
 try{localStorage.setItem(storeKey,JSON.stringify([...seen]))}catch{note('Сохрани ссылку на прогресс в альбоме')}
}
function note(msg){
 let e=add('div','note');e.textContent=msg;setTimeout(()=>e.remove(),3400)
}
read()
if(test){for(let n=1;n<=50;n++){seen.add(n);available.add(n)}current=40}
if(location.hash.startsWith('#save=')){
 for(const k of location.hash.slice(6).split('.')){let n=numberFor(k);if(n>0)seen.add(n)}
 save();history.replaceState(null,'',location.pathname)
}
if(current>0)available.add(current)
if(current>0){let poster=new Image();poster.src=current+'.jpg'}
selected=current>0?current:[...seen].pop()||1
window.addEventListener('storage',()=>{read();if(scene===2)play(2)})
window.addEventListener('pageshow',()=>{read();if(scene===2)play(2)})
function backup(){
 let url=location.origin+location.pathname+'#save='+[...seen].map(n=>items[n][0]).join('.')
 if(!seen.size)return note('Посмотри первое видео, чтобы сохранить прогресс')
 if(navigator.share){navigator.share({title:'Мой альбом · '+seen.size+' / 50',url}).catch(e=>{if(e.name!=='AbortError')prompt('Сохрани ссылку для восстановления',url)})}
 else if(navigator.clipboard)navigator.clipboard.writeText(url).then(()=>note('Ссылка скопирована. Сохрани её для восстановления.')).catch(()=>prompt('Скопируй ссылку',url))
 else prompt('Скопируй ссылку',url)
}
function finalScreen(b){
 const file=window.finalFilm
 if(!file){play(2);return}
 b.replaceChildren()
 const v=add('video','','inset:10% 0;height:78%',b);v.controls=v.playsInline=true;v.src=file;v.play().catch(()=>{})
 const a=add('a','','position:absolute;bottom:5%;right:8%;color:white',b);a.download='Лиле-2026.mp4';a.href=file;a.textContent='скачать видео'
 let btn=add('button','','position:absolute;bottom:5%;left:8%;margin:0',b);btn.textContent='мой альбом';btn.onclick=()=>play(2)
}

let activeURL=null,lastPhoto=1;let seq=0,scene,base,pos
function add(tag,cl,css='',parent=m){let e=document.createElement(tag);e.className=cl;e.style.cssText=css;parent.append(e);return e}
function box(x,y,w,h){return 'left:'+x+'%;top:'+y+'%;width:'+w+'%;height:'+h+'%'}
function part(x,y,w,h,cl=''){let e=add('div','part '+cl,box(x,y,w,h));add('i',base,box(-100*x/w,-100*y/h,10000/w,10000/h),e);return e}
function hot(x,y,w,h,name,fn){let e=add('button','hot',box(x,y,w,h));e.setAttribute('aria-label',name);e.onclick=fn;return e}
let manual=false,autoDismissed=false,previousLandscape=innerWidth>innerHeight
function updateView(){
 const landscape=innerWidth>innerHeight
 if(landscape!==previousLandscape){manual=false;autoDismissed=false;previousLandscape=landscape}
 const media=[1,5,6].includes(scene)
 const auto=landscape&&(matchMedia('(pointer:coarse)').matches||innerHeight<=620)&&!autoDismissed
 const expanded=media&&(manual||auto)
 document.body.classList.toggle('cinema',expanded)
 document.body.classList.toggle('sideways',expanded&&!landscape)
 const ctrl=m.querySelector('.rotate')
 if(ctrl){ctrl.title=expanded?'Вернуть обычный вид':'Повернуть экран';ctrl.setAttribute('aria-label',ctrl.title);ctrl.setAttribute('aria-pressed',String(expanded))}
}
function toggleView(){
 if(document.body.classList.contains('cinema')){manual=false;autoDismissed=true}
 else{manual=true;autoDismissed=false}
 updateView()
}
window.addEventListener('resize',updateView)
window.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.body.classList.contains('cinema'))toggleView()})

function play(i){
let id=++seq;scene=i;viewport.dataset.scene=i;manual=false;autoDismissed=false;updateView();const later=(ms,f)=>setTimeout(()=>{if(id===seq)f()},ms)
m.querySelector('video')?.pause();if(activeURL){URL.revokeObjectURL(activeURL);activeURL=null}m.replaceChildren();m.onpointermove=m.onpointerleave=null


base=[0,3].includes(i)?'b':'a';pos=[0,0,50,50,100][i];viewport.style.setProperty('--x',pos+'%')
if(i>4||i===1){viewport.style.setProperty('--x','0%');example(i);return}
let bg=add('div',base);bg.style.animation='fade .45s both'
function dust(x,y,n){for(let k=0;k<n;k++){let t=add('i','',box(x,y,1,1)+';pointer-events:none;color:#f4bdcc;position:absolute;font:normal '+(1+Math.random()*2)+'cqw monospace;z-index:8');t.textContent='лиля♡летосцена'[k%13];let a=t.animate([{opacity:1},{transform:'translate('+(Math.random()*38-19)+'cqw,'+(-Math.random()*48)+'cqw) rotate(60deg)',opacity:0}],{duration:500+Math.random()*1300});a.onfinish=()=>t.remove()}}
if(i===0){
add('div','startcover');let h=add('div','logo');h.setAttribute('aria-label','Архив воспоминаний Лили Сапрыкиной 2026');h.animate([{opacity:0,transform:'translateY(9px)'},{opacity:1,transform:'none'}],{duration:1200});add('div','starsign').innerHTML='<svg viewBox="0 0 100 100"><path fill="#fffaf7" d="M0 50Q49 50 50 0Q51 49 100 50Q51 51 50 100Q49 51 0 50"/><path fill="#d299ae" d="M18 50L50 49L50 10L53 49L86 50L50 51L50 90L47 51Z"/></svg>'
add('div','year').textContent='2026'
let mask=add('div','',box(11,56,78,5)+';position:absolute;display:grid;place-items:center')
let bar=add('div','','width:90%;height:2px;background:#ffffff30',mask)
add('div','','height:100%;background:#ffcad8;box-shadow:0 0 10px #f4a8ba;transform-origin:left',bar).animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:3650,fill:'both'})
for(let k=0;k<16;k++)later(k*95,()=>dust(12+k*4,52,2))
hot(0,0,100,100,'К фото',()=>play(current>0?1:2));later(4000,()=>play(current>0?1:2))}
if(i===2){
 let n=selected,open=available.has(n),done=seen.size===50
 let top=add('div','counter');top.textContent=seen.size+' / 50'
 // Cover the baked-in front disc with an empty tray; the original background remains behind it.
 let tray=add('div','albumTray',box(10,32,80.3,38.2))
 let lid=part(10,32,80.3,38.2,'albumLid');lid.style.cssText+=';border-radius:3%;transform-origin:left center'
 const covers=['c5.webp','chrome-stars.webp','c4.webp','c6.webp','c7.webp']
 const art=n=>covers[n%covers.length]
 const skin=art(n)
 if(n!==40)add('div','case','background-image:url('+skin+')',lid)
 if(open)add('div','portrait','background-image:url(t'+n+'.jpg)',lid)
 let gloss=add('div','','position:absolute;inset:0;mix-blend-mode:screen',lid)
 m.onpointermove=e=>{let b=m.getBoundingClientRect(),x=(e.clientX-b.left)/b.width;lid.style.transform='rotateY('+(x-.5)*10+'deg)';gloss.style.background='linear-gradient(115deg,transparent '+(x*100-20)+'%,#fff3 '+x*100+'%,transparent '+(x*100+20)+'%)'}
 m.onpointerleave=()=>{lid.style.transform='';gloss.style.background=''}
 if(!open)add('div','locked','',lid).innerHTML='<span class="lock"></span>отсканируй фото № '+String(n).padStart(2,'0')
 let prev=hot(0,0,38,8,'Назад',()=>current>0?play(1):note('Отсканируй код на обороте фотографии'))
 prev.classList.add('return');prev.textContent='‹  назад'
 if(current<1){prev.classList.add('home');prev.textContent='архив · 2026';prev.ariaLabel='Как открыть фото'}
 let pane=add('div','pane')
 function move(to){selected=(to+49)%50+1;play(2)}
 function key(title,fn,parent=pane){let e=add('button','','',parent);e.textContent=title;e.onclick=fn;return e}
 let row=add('div','row','',pane)
 key('‹',()=>move(n-1),row).ariaLabel='Предыдущая обложка'
 add('span','','',row).textContent=String(n).padStart(2,'0')
 key('›',()=>move(n+1),row).ariaLabel='Следующая обложка'
 let caption=add('div','caption','',pane)
 if(open){
  let label=add('img','albumLabel','',caption)
  label.alt=items[n][1];label.src='label'+n+'.svg'
 }else caption.textContent='воспоминание закрыто'
 let strip=add('div','strip','',pane)
 for(let k=-2;k<48;k++){
 const j=(n+k+49)%50+1
 let t=key('',()=>move(j),strip);t.ariaLabel='Фото '+j;t.style.backgroundImage='url('+(available.has(j)?'t'+j+'.jpg':art(j))+')'
 if(!available.has(j))t.innerHTML='<i class="lock"></i>'
 if(j===n)t.className='chosen'
 }
 strip.scrollLeft=0
 let feet=add('div','feet','',pane)
 if(done)key('открыть подарок ♡',()=>play(3),feet)
 if(!test)key('сохранить прогресс',backup,feet)
 let hit=hot(5,24,90,49,'Открыть футляр',e=>{
 if(!open)return note('QR-код на обороте откроет эту фотографию')
 e.currentTarget.disabled=true;m.onpointermove=m.onpointerleave=null
 // Use the exact visible cover as the disc texture, in its original coordinates.
 // The transparent opening lid and empty tray never expose a second artwork.
 let disk=add('div','part albumDisc',box(14,33.2,73,36.5))
 let texture=lid.cloneNode(true)
 texture.className='part albumDiscArt'
 texture.style.cssText=box((10-14)/73*100,(32-33.2)/36.5*100,80.3/73*100,38.2/36.5*100)+';border-radius:3%'
 texture.lastElementChild.remove() // transient pointer gloss
 disk.append(texture)
 add('div','albumDiscGlow','',disk)
 m.insertBefore(disk,lid)
 lid.classList.add('opening')
 lid.animate([{transform:'rotateY(0)'},{transform:'rotateY(-130deg)'}],{duration:780,fill:'forwards'})
 disk.animate([{transform:'none'},{transform:'translateY(-12%) rotate(180deg) scale(1.15)'},{transform:'rotate(320deg) scale(3)',opacity:0}],{delay:400,duration:950,fill:'both'})
 later(1350,()=>{current=n;play(1)})
 })
 let x
 hit.onpointerdown=e=>{x=e.clientX;hit.setPointerCapture(e.pointerId)}
 hit.onpointerup=e=>{if(Math.abs(e.clientX-x)>36){hit.onclick=null;move(n+(e.clientX<x?1:-1))}}
}







if(i===3){bg.style.animation='reveal 1.65s both';let prev=0
m.onpointermove=e=>{if(performance.now()-prev<35)return;prev=performance.now();let b=m.getBoundingClientRect();dust((e.clientX-b.left)*100/b.width,(e.clientY-b.top)*100/b.height,5)}
hot(0,0,100,100,'К подарку',()=>play(4))}
if(i===4){
let label=add('div','open-label');label.textContent='открыть подарок'
let cover=add('div','','position:absolute;inset:0;clip-path:polygon(0 0,100% 0,100% 44%,53% 54.45%,0 45%)')
let cd=add('div','record','',cover)
hot(0,21,100,76,'Открыть подарок',e=>{
e.currentTarget.disabled=true
label.remove();bg.animate([{opacity:1},{opacity:0}],{duration:1150,fill:'forwards'})
cover.animate([{clipPath:'polygon(0 0,100% 0,100% 44%,53% 54.45%,0 45%)'},{clipPath:'polygon(0 0,100% 0,100% 100%,53% 100%,0 100%)'}],{duration:1200,fill:'forwards'})
cd.animate([{transform:'none'},{transform:'translateY(-46%) scale(1.05)',offset:.55},{transform:'translateY(-11%) scale(1.32)'}],{duration:1700,easing:'ease-in-out',fill:'forwards'})
later(1700,()=>{let go=hot(0,18,100,65,'Дальше',ev=>{
ev.currentTarget.disabled=true;ev.currentTarget.innerHTML=''
cd.animate([{transform:'translateY(-11%) scale(1.32)'},{transform:'rotate(320deg) scale(2.6)',opacity:0}],{duration:1200,fill:'forwards',easing:'ease-in'})
later(1050,()=>{let b=add('div','bonus');b.innerHTML='<div class="script" style="font-size:8.1cqw;line-height:1.04">Лиль, а теперь<br>отсканируй все 50<br>фотографий<br>в обратном порядке…</div><div class="script punch">Шучу. Включай звук ♡</div><button style="position:absolute;bottom:3%;left:30%;width:40%;font-size:3cqw;animation:fade .6s 3.2s both">мой альбом</button>';let action=b.querySelector('button');if(window.finalFilm)action.textContent='смотреть видео';action.onclick=()=>finalScreen(b)})})
go.innerHTML='<span style="position:absolute;bottom:2%;left:0;width:100%;animation:fade .7s both">нажми на диск ♡</span>'})})}
}
function example(i){
const id=seq,number=current,wide=items[number][2],original=false,photo=number+'.jpg';selected=current

let root=add('div',wide?'wide':'','position:absolute;inset:0')
if(!original)add('div','glow','background-image:url('+photo+')',root)
let sheet=add('div','sheet','',root)
if(original)add('div','a poster40','',sheet)
{
 if(wide||original)add('div','glow','background-image:url('+photo+')',sheet)
 add('div','surface','background-image:url('+photo+')',sheet)
 add('div','mat','',sheet)
 add('div','topbar','',sheet).innerHTML='<span><i></i>альбом</span><span>'+number+' / 50</span>'
let hand=add('div','hand','',sheet);hand.innerHTML='<img src="'+number+'.svg" alt="'+items[number][1]+'">'
 add('div','trail','--pct:'+((number-1)*2)+'%',sheet)
 if(original)Array.from(sheet.children).slice(1).forEach(el=>{if(!el.classList.contains('trail'))el.classList.add('alt40')})
}
let icon=part(72.9,82,20.2,10.1,'disc shine');root.append(icon)
let player=add('div','player','',root),v=add('video','','',player)
v.playsInline=true;v.preload='auto';v.controls=true
const fitVideo=()=>v.classList.toggle('vertical',v.videoHeight>v.videoWidth)
v.addEventListener('loadedmetadata',fitVideo)
v.addEventListener('resize',fitVideo)
v.src=number+'.mp4'
v.onended=()=>{if(id===seq&&seen.size===50&&!root.querySelector('.gift')){let gift=add('button','gift','',root);gift.textContent='50 / 50  ·  открыть подарок ♡';gift.onclick=()=>play(3)}}
v.onplay=()=>root.querySelector('.gift')?.remove()


add('div','flare','',root)
let album=hot(0,0,47,10,'Альбом',()=>{lastPhoto=i;play(2)})
let button=hot(0,10,100,90,'Смотреть видео',start)
let back=add('button','movieButton','left:4%',root),full=add('button','movieButton','right:4%',root)
back.textContent='‹ к фото';full.textContent='на весь экран'
back.hidden=full.hidden=true
let rotate=add('button','rotate')
rotate.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><rect x="7.5" y="4.3" width="9" height="15.4" rx="1.7" transform="rotate(-42 12 12)"/><path d="M13 2a9 9 0 0 1 9 9l-3-2m3 2 1-3M11 22a9 9 0 0 1-9-9l3 2m-3-2-1 3"/></svg>'
rotate.onclick=toggleView
updateView()
let cycle=0
function start(){
 let turn=++cycle
 button.disabled=true;root.classList.add('turning')
 let done=false
 function reveal(){
  if(done||id!==seq||turn!==cycle||v.readyState<2||v.paused)return
  done=true;seen.add(number);save();button.hidden=album.hidden=true;root.classList.add('going')
  back.hidden=full.hidden=false
 }
 v.onplaying=()=>{
  if(v.requestVideoFrameCallback)v.requestVideoFrameCallback(reveal)
  else requestAnimationFrame(reveal)
  setTimeout(reveal,180)
 }
 if(v.ended)v.currentTime=0
 v.play().catch(()=>{if(turn!==cycle||id!==seq)return;button.disabled=false;root.classList.remove('turning');note('Не удалось загрузить видео. Нажми ещё раз.');v.load()})
}
back.onclick=()=>{
 ++cycle;v.pause();v.onplaying=null;root.classList.remove('going','turning');root.querySelector('.gift')?.remove()
 full.hidden=back.hidden=true;album.hidden=button.hidden=false
 setTimeout(()=>{if(id===seq&&!root.classList.contains('going')){v.currentTime=0;button.disabled=false}},730)
}
full.onclick=()=>{if(v.requestFullscreen)v.requestFullscreen().catch(()=>v.webkitEnterFullscreen?.());else v.webkitEnterFullscreen?.()}
}
play(0)
