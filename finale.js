/* The final gift storyboard. Media stays separate until the complete film is approved. */
const finaleParticipants = Object.freeze([
 "Вероничка Филина",
 "Маринка Штрафнисимова",
 "Лена Паневина",
 "Победа Исаева",
 "Егор Сигареткин",
 "Настя Кей",
 "Майкл Горб",
 "Саша Камата",
 "Женька Сосадчий",
 "Дашка Бодрых",
 "Глеб",
 "Никита Таткр",
 "Эля Микрюкова",
 "Тольцен",
 "Ксеня",
 "Аля",
 "Лиза",
 "Миша Котарев"
])
const finaleGroupParticipants = Object.freeze([...finaleParticipants.slice(0,15),finaleParticipants[15]+' и '+finaleParticipants[16],finaleParticipants[17]])
function renderFinale(parent,onAlbum,initial=0){
 const previews=Array.from({length:6},(_,i)=>'bonus-previews/'+String(i+1).padStart(2,'0')+'.jpg')
 for(const src of ['40.jpg',...previews]){const image=new Image();image.src=src}
 let page=Math.max(0,Math.min(2,initial)),startX=0
 const root=document.createElement('section')
 root.className='finale-layout'
 root.setAttribute('aria-label','Бонус-трек')
 parent.append(root)
 function el(tag,cls,content,into=root){
  const node=document.createElement(tag);node.className=cls||''
  if(content)node.textContent=content
  into.append(node);return node
 }
 function star(cls,into=root){return el('span','finale-star '+cls,'',into)}
 function change(i){page=Math.max(0,Math.min(2,i));draw()}
 function draw(){
  root.replaceChildren();root.dataset.page=page
  if(page===1)el('div','finale-poster')
  else{el('div','finale-chrome');el('div','finale-chrome-mask')}
  const head=el('header','finale-header')
  const album=el('button','finale-album','2026',head);album.style.marginLeft='auto';album.type='button';album.title='Вернуться в альбом';album.setAttribute('aria-label','Вернуться в альбом');album.onclick=onAlbum
  if(page===0){
   const heading=el('h2','finale-intro')
   el('span','','от тех, кому',heading);el('span','','с тобой хорошо',heading)
   star('finale-star-big');star('finale-star-small')
   const circle=el('div','finale-circle finale-feature')
   const img=el('img','','',circle);img.src=previews[0];img.alt=finaleParticipants[9]
   el('div','finale-name',finaleParticipants[9])
  }else if(page===1){
   const title=el('h2','finale-edit-title')
   el('span','','ещё один год',title);el('span','','вместе ♡',title)
  }else{
   const title=el('h2','finale-newyear-title')
   el('span','','с новым годом,',title);el('span','','Лиль!',title)
   const grid=el('div','finale-grid')
   grid.setAttribute('aria-label','17 поздравлений от 18 участников')
   for(let i=0;i<finaleGroupParticipants.length;i++){
    const circle=el('div','finale-circle finale-tile',null,grid)
    if(previews[i]){const img=el('img','','',circle);img.src=previews[i];img.alt=i===0?finaleParticipants[9]:i===4?finaleGroupParticipants[15]:'Кадр поздравления'}
    else{circle.classList.add('finale-empty');star('',circle)}
   }
   const heart=el('div','finale-heart','♡',grid);heart.setAttribute('aria-hidden','true')
   el('div','finale-signoff','с любовью, твои люди')
  }
  const nav=el('nav','finale-nav')
  nav.setAttribute('aria-label','Экраны финала')
  const trail=el('div','finale-trail',null,nav)
  for(let i=0;i<51;i++)el('i','',null,trail)
  const marker=star('finale-marker',trail);marker.style.left=[19,63,99][page]+'%'
  const names=['Личные поздравления','Эдит воспоминаний','Общее поздравление']
  for(let i=0;i<3;i++){
   const hit=el('button','finale-nav-hit',null,nav);hit.type='button'
   hit.setAttribute('aria-label',names[i]);hit.title=names[i]
   if(i===page)hit.setAttribute('aria-current','step')
   hit.onclick=()=>change(i)
  }
  const prev=el('button','finale-prev','‹');prev.type='button';prev.setAttribute('aria-label','Предыдущий экран');prev.hidden=page===0;prev.onclick=()=>change(page-1)
  const next=el('button','finale-next','›');next.type='button';next.setAttribute('aria-label','Следующий экран');next.hidden=page===2;next.onclick=()=>change(page+1)
 }
 root.addEventListener('pointerdown',e=>{startX=e.clientX})
 root.addEventListener('pointerup',e=>{const d=e.clientX-startX;if(Math.abs(d)>45)change(page+(d<0?1:-1))})
 root.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();change(page+(e.key==='ArrowRight'?1:-1))}})
 draw()
}
