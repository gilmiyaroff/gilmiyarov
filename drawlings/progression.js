/* MYSYQ: local, sequential lesson progression. */
window.DL=(()=>{
const lessons=[
{id:1,name:'Апельсин',art:'assets/09-waving-cat.png',description:'Дружелюбный котик'},
{id:2,name:'Дымок',art:'assets/08-british-grey.png',description:'Спокойный британец'},
{id:3,name:'Мозаика',art:'assets/14-calico-yarn.png',description:'Игривая трёхцветная кошечка'},
{id:4,name:'Тостик',art:'assets/06-toast-cat.png',description:'Котик в хлебушке'},
{id:5,name:'Соня',art:'assets/22-sleepy-star-tabby.png',description:'Сонный полосатый котик со звёздочками'},
{id:6,name:'Elegant Black',art:'assets/16-elegant-black.png',description:'Элегантный чёрный кот с золотыми глазами'},
{id:7,name:'Цветочек',art:'assets/28-floral-pot-tabby.png',description:'Весёлый полосатый котёнок с цветами'}
];
function cats(){try{const a=JSON.parse(localStorage.getItem('drawlings-cats')||'[]');return Array.isArray(a)?a.filter(c=>c&&typeof c.src==='string'):[]}catch{return []}}
function lessonId(c){return Number(c.lessonId)||1}
function validArt(src){return typeof src==='string'&&src.startsWith('data:image/png;')}
function completed(id,a=cats()){return a.some(c=>lessonId(c)===id&&(id!==3||validArt(c.toySrc))&&(id!==4||validArt(c.foodSrc))&&(id!==5||validArt(c.bedSrc))&&(id!==7||validArt(c.plantSrc)))}
function unlocked(id,a=cats()){return lessons.some(l=>l.id===id)&&lessons.filter(l=>l.id<id).every(l=>completed(l.id,a))}
function next(a=cats()){return lessons.find(l=>unlocked(l.id,a)&&!completed(l.id,a))||lessons[0]}
function yarn(a=cats()){return a.find(c=>lessonId(c)===3&&typeof c.toySrc==='string'&&c.toySrc.startsWith('data:image/png;'))?.toySrc||null}
function bread(a=cats()){return a.find(c=>lessonId(c)===4&&validArt(c.foodSrc))?.foodSrc||null}
function bed(a=cats()){return a.find(c=>lessonId(c)===5&&validArt(c.bedSrc))?.bedSrc||null}
function plant(a=cats()){return a.find(c=>lessonId(c)===7&&validArt(c.plantSrc))?.plantSrc||null}
const total=32,pageSize=9;
function style(){
 if(document.getElementById('dl-album-style'))return;
 const s=document.createElement('style');s.id='dl-album-style';s.textContent=`
.secretgrid.dl-album{display:block;width:100%;min-width:0}
.dl-album .dl-top,.dl-album .dl-nav{display:flex;align-items:center;justify-content:space-between;gap:8px;color:#756c5e;font-size:13px}
.dl-album .dl-top{margin-bottom:10px}
.dl-album .dl-top strong{color:#526c50}
.dl-album .dl-track{display:flex;overflow-x:auto;overflow-y:hidden;scroll-snap-type:x mandatory;scrollbar-width:none;overscroll-behavior-x:contain;touch-action:pan-x pan-y;width:100%;border-radius:14px}
.dl-album .dl-track::-webkit-scrollbar{display:none}
.dl-album .dl-page{flex:0 0 100%;min-width:0;scroll-snap-align:start;scroll-snap-stop:always;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;align-content:start}
.dl-album .secretcard{padding:7px;min-width:0;gap:4px;border-radius:13px;box-shadow:none;cursor:default;border:1px solid #e0d6c6}
.dl-album .secretcard.available{border:2px solid #526c50;padding:6px;cursor:pointer}
.dl-album .secretcard.locked{opacity:.74}
.dl-album .secretcard.discovered{border-color:#a9b99d}
.dl-album .secretcard.selected{border:2px solid #526c50;padding:6px;background:#edf1e6}
.dl-album .secretart{height:clamp(48px,12dvh,114px);aspect-ratio:auto;width:100%;border-radius:9px;position:relative}
.dl-album .secretart span{font:700 clamp(22px,5dvh,44px) Georgia,serif}
.dl-album .secretart svg{width:clamp(20px,4dvh,35px);height:clamp(20px,4dvh,35px);stroke:#9b8c77;fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.dl-album .secretcard strong{font-size:clamp(11px,2.8vw,14px);line-height:1.15;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.dl-album .secretcard small{font-size:10px;line-height:1.2;min-height:12px}
.dl-album .dl-number{position:absolute;top:4px;left:5px;font:600 10px system-ui;color:#8e806d}
.dl-album .dl-pair{display:grid;grid-template-columns:1fr 1fr;gap:3px;width:100%;height:100%;padding:3px}
.dl-album .dl-pair>div{min-width:0;display:flex;flex-direction:column;align-items:center;justify-content:center;overflow:hidden}
.dl-album .dl-pair img{width:100%;min-height:0;flex:1;object-fit:contain}
.dl-album .dl-pair small{font-size:8px;min-height:0;white-space:nowrap}
.dl-album .dl-actions{display:flex;gap:4px;flex-wrap:wrap}
.dl-album .dl-actions button,.dl-album .dl-actions a{font:600 10px system-ui;text-align:center;padding:5px 4px;border-radius:7px;border:1px solid #d8d0c0;background:#fffaf1;color:#526c50;flex:1;text-decoration:none;cursor:pointer}
.dl-album .dl-actions button.dl-use{background:#526c50;color:white;border-color:#526c50}
.dl-album .dl-variants{width:100%;font:11px system-ui;border:1px solid #d8d0c0;border-radius:6px;background:#fffaf1;color:#43372e}
.dl-album .dl-nav{margin-top:10px}
.dl-album .dl-nav button{width:40px;height:36px;border-radius:10px;border:1px solid #e0d6c6;background:#fffaf1;color:#526c50;font:700 23px system-ui;display:grid;place-items:center;cursor:pointer}
.dl-album .dl-nav button:disabled{opacity:.35;cursor:default}
.dl-album .dl-dots{display:flex;align-items:center;gap:5px}
.dl-album .dl-dots button{width:24px;height:24px;border:0;background:none;font-size:0;padding:0}
.dl-album .dl-dots button:after{content:'';width:7px;height:7px;background:#c9bba6;border-radius:50%}
.dl-album .dl-dots button[aria-current=true]:after{width:18px;border-radius:9px;background:#526c50}
@media(max-height:600px) and (orientation:landscape){.dl-album .secretart{height:clamp(24px,8dvh,46px)}.dl-album .secretcard{padding:4px;gap:2px}.dl-album .secretcard.available,.dl-album .secretcard.selected{padding:3px}.dl-album .dl-page{gap:5px}.dl-album .dl-top{margin-bottom:5px}.dl-album .dl-nav{margin-top:5px}.dl-album .dl-nav button{height:28px}.dl-album .secretcard small{font-size:9px}.dl-album .dl-actions button,.dl-album .dl-actions a{padding:3px}}
`;document.head.append(s)
}
function cards(root,a=cats(),opts={}){
 style();root.replaceChildren();root.classList.add('dl-album');
 const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n};
 const count=Array.from({length:total},(_,i)=>i+1).filter(i=>completed(i,a)).length;
 const header=el('div','dl-top');header.append(el('strong','', 'Открыто '+count+' из '+total),el('span','','Листай ← →'));
 const track=el('div','dl-track');track.tabIndex=0;track.setAttribute('aria-label','Страницы коллекции котиков');
 const pageCount=Math.ceil(total/pageSize);
 const byKey=opts.key||((c,i)=>c.id||'legacy-'+i);
 for(let p=0;p<pageCount;p++){
  const grid=el('div','dl-page');grid.setAttribute('aria-label','Страница '+(p+1));
  for(let id=p*pageSize+1;id<=Math.min(total,(p+1)*pageSize);id++){
   const l=lessons.find(x=>x.id===id),done=!!l&&completed(id,a),open=!!l&&unlocked(id,a);
   const pending=!l&&id>1&&completed(id-1,a);
   const card=el(open&&!done?'a':'div','secretcard '+(done?'discovered':open?'available':'locked'));
   if(open&&!done)card.href='studio.html?lesson='+id;
   if(!open)card.setAttribute('aria-disabled','true');
   const art=el('div','secretart'),title=el('strong'),hint=el('small');
   title.textContent=done?l.name:'Котик №'+String(id).padStart(2,'0');
   if(done){
    const variants=a.map((c,i)=>({c,i})).filter(({c})=>lessonId(c)===id);
    let chosen=variants.find(({c,i})=>byKey(c,i)===opts.activeKey)||variants[0];
    const pair=el('div','dl-pair'),makeArt=(src,label)=>{const d=el('div'),im=el('img');im.src=src;im.alt=label;im.draggable=false;d.append(im,el('small','',label));return [d,im]};
    const [original]=makeArt(l.art,'Прообраз'),[own,ownImg]=makeArt(chosen.c.src,'Мой котик');pair.append(original,own);art.append(pair);
    const update=()=>{ownImg.src=chosen.c.src;hint.textContent=chosen.c.name||'Мой котик';card.classList.toggle('selected',byKey(chosen.c,chosen.i)===opts.activeKey)};
    update();card.append(art,title,hint);
    if(variants.length>1){const sel=el('select','dl-variants');sel.setAttribute('aria-label','Выбрать рисунок котика '+id);variants.forEach((v,j)=>{const opt=el('option','',v.c.name||'Рисунок '+(j+1));opt.value=String(j);sel.append(opt)});sel.value=String(variants.indexOf(chosen));sel.onchange=()=>{chosen=variants[Number(sel.value)];update()};card.append(sel)}
    const actions=el('div','dl-actions');
    if(opts.onSelect){const use=el('button','dl-use','Выбрать');use.type='button';use.onclick=()=>opts.onSelect(chosen.c,chosen.i);actions.append(use)}
    const redraw=el('a','','Рисовать ещё');redraw.href='studio.html?lesson='+id;actions.append(redraw);card.append(actions)
   }else{
    const num=el('b','dl-number',String(id).padStart(2,'0'));art.append(num);
    if(open){art.append(el('span','','?'))}else{
     const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
     const rect=document.createElementNS(ns,'rect');rect.setAttribute('x','5');rect.setAttribute('y','10');rect.setAttribute('width','14');rect.setAttribute('height','11');rect.setAttribute('rx','2');
     const arc=document.createElementNS(ns,'path');arc.setAttribute('d','M8 10V7a4 4 0 0 1 8 0v3M12 14v3');svg.append(rect,arc);art.append(svg)
    }
    hint.textContent=open?'Рисовать и открыть':pending?'Урок готовится':'Закрыт';
    card.append(art,title,hint)
   }
   grid.append(card)
  }
  track.append(grid)
 }
 const nav=el('div','dl-nav'),prev=el('button','','‹'),nextButton=el('button','','›'),dots=el('div','dl-dots'),label=el('span');
 prev.type=nextButton.type='button';prev.setAttribute('aria-label','Предыдущая страница');nextButton.setAttribute('aria-label','Следующая страница');label.setAttribute('aria-live','polite');
 let page=0;const dotList=[];
 function sync(){page=Math.max(0,Math.min(pageCount-1,Math.round(track.scrollLeft/(track.clientWidth||1))));prev.disabled=page===0;nextButton.disabled=page===pageCount-1;label.textContent=(page+1)+' / '+pageCount;dotList.forEach((b,i)=>b.setAttribute('aria-current',String(i===page)))}
 function go(p){p=Math.max(0,Math.min(pageCount-1,p));track.scrollTo({left:p*track.clientWidth,behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'})}
 for(let p=0;p<pageCount;p++){const b=el('button');b.type='button';b.setAttribute('aria-label','Страница '+(p+1));b.onclick=()=>go(p);dots.append(b);dotList.push(b)}
 prev.onclick=()=>go(page-1);nextButton.onclick=()=>go(page+1);
 track.addEventListener('scroll',sync,{passive:true});
 root.addEventListener('keydown',e=>{if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.stopPropagation();if(e.target.tagName==='SELECT')return;e.preventDefault();go(page+(e.key==='ArrowRight'?1:-1))}});
 nav.append(prev,dots,label,nextButton);root.append(header,track,nav);sync();
}
return {lessons,total,pageSize,cats,lessonId,completed,unlocked,next,yarn,bread,bed,plant,cards};
})();
