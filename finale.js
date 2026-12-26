/* Ordered playback: one reusable video element, automatic scene transitions, tap the circle to pause/resume. */
const finaleParticipants=Object.freeze(["Вероничка Филина","Маринка Штрафнисимова","Лена Паневина","Победа Исаева","Егор Сигареткин","Настя Кей","Майкл Горб","Саша Камата","Женек Осадчий","Дашка Бодрых","Глеб","Никита Таткр","Вика","Тольцен","Ксеня","Аля","Лиза","Ника и Кирилл","Миша Котарев"])
const finaleGroupParticipants=Object.freeze([...finaleParticipants.slice(0,15),'Аля и Лиза',...finaleParticipants.slice(17)])
function renderFinale(parent,onAlbum,initial=0,autoplay=true){
 const media=window.finaleMedia||{personal:{},group:{},assets:{}}
 const list=(kind,names)=>names.map((name,i)=>({name,code:media[kind]?.[i+1],index:i})).filter(x=>x.code)
 const personal=list('personal',finaleParticipants),group=list('group',finaleGroupParticipants)
 const poster=c=>media.assets?.[c]?.poster||'bonus-media/'+c+'.jpg'
 const source=c=>media.assets?.[c]?.video||'bonus-media/'+c+'.mp4'
 // Warm and decode the ending artwork while the greetings are playing.
 const heartArtwork=new Image();heartArtwork.src='bonus-media/heart-new.png';if(heartArtwork.decode)heartArtwork.decode().catch(()=>{})
 let page=Math.max(0,Math.min(3,initial)),personalIndex=0,groupIndex=0,layer=null,marker=null,activeCircle=null,activeClip=null,started=false,finished=false,paused=false,epoch=0,tileTimers=[],tiles=[],swipeX=0,swipeTime=0
 const root=document.createElement('section');root.className='finale-layout';root.setAttribute('aria-label','Поздравления');parent.append(root)
 const v=document.createElement('video');v.className='finale-video';v.playsInline=true;v.setAttribute('playsinline','');v.preload='auto';v.controls=false;v.muted=false;v.disablePictureInPicture=true
 function el(tag,cls,content,into=layer){const node=document.createElement(tag);node.className=cls||'';if(content)node.textContent=content;into.append(node);return node}
 const star=(cl,into=layer)=>el('span','finale-star '+cl,'',into)
 function activateCircle(circle,label,action){
  circle.tabIndex=0;circle.setAttribute('role','button');circle.setAttribute('aria-label',label)
  circle.onclick=e=>{e.stopPropagation();if(Date.now()-swipeTime>350)action()}
  circle.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();action()}}
 }
 function resetTimers(){tileTimers.forEach(clearTimeout);tileTimers=[]}
 function freeze(){if(!activeCircle||!v.isConnected)return;try{if(v.videoWidth&&v.readyState>=2){const c=document.createElement('canvas');c.width=v.videoWidth;c.height=v.videoHeight;c.getContext('2d').drawImage(v,0,0);const img=activeCircle.querySelector('img');if(img)img.src=c.toDataURL('image/jpeg',.86)}}catch{}}
 function stop(keepFrame=true){epoch++;resetTimers();if(keepFrame)freeze();v.onended=v.ontimeupdate=v.onplay=v.onpause=v.onerror=v.onloadeddata=v.onplaying=null;v.pause();v.remove();if(activeCircle)activeCircle.classList.remove('finale-active');activeCircle=null;activeClip=null}
 function dispose(){stop();v.removeAttribute('src');v.load();onAlbum()}
 function img(circle,code,name){const p=el('img','','',circle);p.src=poster(code);p.alt=name;return p}
 function updateMarker(f=0){if(!marker)return;let n=page===0?.03+.55*(personalIndex+f)/Math.max(1,personal.length):page===1?.58+.10*f:page===2?.69+.28*(groupIndex+f)/Math.max(1,group.length):.97+.02*f;if(finished)n=page===2?.97:.99;marker.style.left=(100*Math.min(.99,n))+'%'}
 function fadeLayer(){const old=layer;layer=document.createElement('div');layer.className='finale-screen';layer.dataset.page=String(page);root.dataset.page=String(page);root.append(layer);if(old){old.classList.add('finale-out');old.setAttribute('aria-hidden','true');old.inert=true;setTimeout(()=>old.remove(),720)}return layer}
 function play(){if(!activeClip)return;paused=false;started=true;root.classList.remove('finale-paused');v.play().catch(()=>{paused=true;root.classList.add('finale-paused');if(activeCircle)activeCircle.setAttribute('aria-label','Нажми, чтобы продолжить: '+activeClip.name)})}
 function toggle(){if(!activeClip)return;if(v.paused)play();else{paused=true;v.pause();root.classList.add('finale-paused')}}
 function attachClip(circle,clip,auto,next){
  const token=epoch;activeCircle=circle;activeClip=clip;circle.classList.add('finale-active')
  v.style.opacity=(page===1||page===3)?'0':'';v.muted=page===3;v.poster=poster(clip.code);v.src=source(clip.code);circle.append(v)
  const revealVideo=()=>{if(token===epoch&&v.readyState>=2)v.style.opacity='1'};v.onloadeddata=revealVideo;v.onplaying=revealVideo
  activateCircle(circle,'Воспроизвести: '+clip.name,toggle)
  v.onplay=()=>{if(token!==epoch)return;paused=false;root.classList.remove('finale-paused');circle.setAttribute('aria-label','Пауза: '+clip.name)}
  v.onpause=()=>{if(token===epoch)circle.setAttribute('aria-label','Продолжить: '+clip.name)}
  v.ontimeupdate=()=>{if(token===epoch&&v.duration>0)updateMarker(v.currentTime/v.duration)}
  v.onended=()=>{if(token===epoch){freeze();next()}}
  v.onerror=()=>{if(token===epoch){paused=true;circle.setAttribute('aria-label','Повторить загрузку: '+clip.name);activateCircle(circle,'Повторить загрузку: '+clip.name,()=>{v.load();play()})}}
  if(auto)play()
 }
 function common(){
  if(page===0||page===2){el('div','finale-chrome');el('div','finale-chrome-mask')}
  const head=el('header','finale-header');const back=el('button',page===3?'return finale-return':'finale-album',page===3?'← в альбом':'2026',head);back.style.marginLeft=page===3?'0':'auto';back.type='button';back.title='Вернуться в альбом';back.setAttribute('aria-label','Вернуться в альбом');back.onclick=dispose
 }
 function navigation(){
  const nav=el('nav','finale-nav');nav.setAttribute('aria-label','Экраны финала');const trail=el('div','finale-trail','',nav);for(let i=0;i<51;i++)el('i','','',trail);marker=star('finale-marker',trail);updateMarker()
  const labels=['Личные поздравления','Эдит воспоминаний','Общее поздравление']
  for(let i=0;i<3;i++){const h=el('button','finale-nav-hit','',nav);h.type='button';h.setAttribute('aria-label',labels[i]);if(i===page)h.setAttribute('aria-current','step');h.onclick=()=>{if(i!==page)go(i,true);else if(activeClip&&v.paused)play()}}
 }
 function go(i,auto=false){stop();page=Math.max(0,Math.min(3,i));finished=false;paused=!auto;root.classList.toggle('finale-paused',paused);fadeLayer();common()
  if(page===0){
   const h=el('h2','finale-intro');el('span','','от тех, кому',h);el('span','','с тобой хорошо',h);star('finale-star-big');star('finale-star-small')
   const circle=el('div','finale-circle finale-feature'),clip=personal[personalIndex]
   if(clip){img(circle,clip.code,clip.name);el('div','finale-name',clip.name);attachClip(circle,clip,auto,()=>{if(personalIndex+1<personal.length){personalIndex++;go(0,true)}else go(1,true)})}
   else{circle.classList.add('finale-empty');star('',circle);el('div','finale-name','поздравления');activateCircle(circle,'Продолжить',()=>go(1,true))}
  }else if(page===1){
   const surface=el('div','finale-edit-touch');img(surface,'edit','Эдит воспоминаний');
   attachClip(surface,{name:'Эдит воспоминаний',code:'edit'},auto,()=>go(2,true))
  }else if(page===2){
   groupIndex=0;tiles=[];const title=el('h2','finale-newyear-title');title.textContent='с новым годом, Лиля!'
   const grid=el('div','finale-grid');grid.setAttribute('aria-label',`${finaleGroupParticipants.length} поздравлений от ${finaleParticipants.length} участников`)
   for(let j=0;j<finaleGroupParticipants.length;j++){
    const name=finaleGroupParticipants[j],code=media.group?.[j+1],tile=el('div','finale-circle finale-tile finale-unrevealed','',grid);tiles.push(tile)
    if(code){img(tile,code,name);const ix=group.findIndex(x=>x.index===j);activateCircle(tile,'Воспроизвести: '+name,()=>selectGroup(ix,true))}
    else{tile.classList.add('finale-empty');star('',tile);tile.setAttribute('aria-label',name+' — пока не добавлено')}
   }
   const heart=el('div','finale-heart finale-unrevealed','♡',grid);tiles.push(heart);heart.setAttribute('aria-hidden','true')
   el('div','finale-signoff','с любовью, твои люди')
   if(group.length)showGroup(0,auto);else {revealThrough(tiles.length-1);if(auto)tileTimers.push(setTimeout(()=>go(3,true),2200))}
  }else{
   const surface=el('div','finale-end-touch');
   const artwork=el('img','finale-end-art','',surface);artwork.alt='Розовое глянцевое сердце';artwork.decoding='sync';artwork.src=heartArtwork.src;
   star('finale-end-star-a',surface);star('finale-end-star-b',surface);star('finale-end-star-c',surface);
   el('div','finale-end-caption','всё!!',surface);
   activateCircle(surface,'Повторить анимацию сердца',()=>go(3,true));finished=true;
  }
  navigation()
 }
 function revealThrough(index){let delay=0;for(let j=0;j<=index;j++){const t=tiles[j];if(t&&!t.classList.contains('finale-revealed')){t.classList.add('finale-revealed');t.style.transitionDelay=(delay++)*90+'ms'}}}
 function selectGroup(i,auto){if(i===groupIndex&&activeClip){toggle();return}showGroup(i,auto)}
 function showGroup(i,auto){
  resetTimers();if(activeCircle){const previous=activeCircle,oldIndex=groupIndex;freeze();stop(false);activateCircle(previous,'Воспроизвести: '+group[oldIndex].name,()=>selectGroup(oldIndex,true))}
  groupIndex=i;finished=false;const clip=group[i];if(!clip)return
  revealThrough(clip.index);const tile=tiles[clip.index]
  attachClip(tile,clip,auto,()=>{if(groupIndex+1<group.length){showGroup(groupIndex+1,true)}else{const last=activeCircle;freeze();stop(false);activateCircle(last,'Воспроизвести: '+clip.name,()=>showGroup(i,true));finished=true;revealThrough(tiles.length-1);updateMarker(1);const token=epoch;tileTimers.push(setTimeout(()=>{if(page===2&&epoch===token&&finished)go(3,true)},1700))}})
  updateMarker()
 }
 root.addEventListener('pointerdown',e=>{swipeX=e.clientX})
 root.addEventListener('pointerup',e=>{const d=e.clientX-swipeX;if(Math.abs(d)>55){swipeTime=Date.now();{const next=page+(d<0?1:-1);if(next>=0&&next<=2)go(next,true)}}})
 root.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();const n=page+(e.key==='ArrowLeft'?-1:1);if(n>=0&&n<=2)go(n,true)}else if(e.key===' '&&e.target===root){e.preventDefault();toggle()}})
 root.tabIndex=-1;go(page,autoplay)
}
