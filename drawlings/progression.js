/* MYSYQ: local, sequential lesson progression. */
window.DL=(()=>{
const lessons=[
{id:1,name:'Апельсин',art:'assets/09-waving-cat.png',description:'Дружелюбный котик'},
{id:2,name:'Дымок',art:'assets/08-british-grey.png',description:'Спокойный британец'},
{id:3,name:'Мозаика',art:'assets/14-calico-yarn.png',description:'Игривая трёхцветная кошечка'},
{id:4,name:'Тостик',art:'assets/06-toast-cat.png',description:'Котик в хлебушке'},
{id:5,name:'Соня',art:'assets/22-sleepy-star-tabby.png',description:'Сонный полосатый котик со звёздочками'},
{id:6,name:'Elegant Black',art:'assets/16-elegant-black.png',description:'Элегантный чёрный кот с золотыми глазами'},
{id:7,name:'Цветочек',art:'assets/28-floral-pot-tabby.png',description:'Весёлый полосатый котёнок с цветами'},
{id:8,name:'Тим и Том',art:'assets/11-hugging-cats.png',description:'Неразлучные друзья'},
{id:9,name:'Коробочка',art:'assets/12-cat-in-box.png',description:'Любопытный любитель пряток'},
{id:10,name:'Ириска',art:'assets/new-10-cream-siamese.webp',description:'Ласковый кремовый котёнок с голубыми глазами'},
{id:11,name:'Барсик',art:'assets/new-11-silver-bengal.webp',description:'Игривый серебристый бенгал'},
{id:12,name:'Рыжинка',art:'assets/new-12-ginger-white.webp',description:'Белая пушистая кошечка с рыжими пятнышками'},
{id:13,name:'Облачко',art:'assets/new-13-blue-fluff.webp',description:'Пушистый голубовато-серый котёнок с янтарными глазками'},
{id:14,name:'Пятнышко',art:'assets/new-14-tuxedo.webp',description:'Забавный чёрно-белый котик, который любит играть'},
{id:15,name:'Лучик',art:'assets/new-15-golden-tabby.webp',description:'Золотистый пушистый полосатый котик'}
];
function cats(){try{const a=JSON.parse(localStorage.getItem('drawlings-cats')||'[]');return Array.isArray(a)?a.filter(c=>c&&typeof c.src==='string'):[]}catch{return []}}
function lessonId(c){return Number(c.lessonId)||1}
function validArt(src){return typeof src==='string'&&src.startsWith('data:image/png;')}
function completed(id,a=cats()){return a.some(c=>lessonId(c)===id&&(id!==3||validArt(c.toySrc))&&(id!==4||validArt(c.foodSrc))&&(id!==5||validArt(c.bedSrc))&&(id!==7||validArt(c.plantSrc))&&(id!==9||validArt(c.boxSrc)))}
function unlocked(id,a=cats()){return lessons.some(l=>l.id===id)&&lessons.filter(l=>l.id<id).every(l=>completed(l.id,a))}
function next(a=cats()){return lessons.find(l=>unlocked(l.id,a)&&!completed(l.id,a))||lessons[0]}
function yarn(a=cats()){return a.find(c=>lessonId(c)===3&&typeof c.toySrc==='string'&&c.toySrc.startsWith('data:image/png;'))?.toySrc||null}
function bread(a=cats()){return a.find(c=>lessonId(c)===4&&validArt(c.foodSrc))?.foodSrc||null}
function bed(a=cats()){return a.find(c=>lessonId(c)===5&&validArt(c.bedSrc))?.bedSrc||null}
function plant(a=cats()){return a.find(c=>lessonId(c)===7&&validArt(c.plantSrc))?.plantSrc||null}
function box(a=cats()){return a.find(c=>lessonId(c)===9&&validArt(c.boxSrc))?.boxSrc||null}
// Drawn toys are independent of the cat lessons and shared by every pet.
const toyStoreKey='drawlings-custom-toys-v1';
function toys(type){try{const a=JSON.parse(localStorage.getItem(toyStoreKey)||'[]');return Array.isArray(a)?a.filter(t=>t&&['ball','wand'].includes(t.type)&&validArt(t.src)&&(!type||t.type===type)):[]}catch{return []}}
function saveToy(src,type,name,drawingMs=0){
 if(!['ball','wand'].includes(type)||!validArt(src))throw Error('Invalid toy');
 const record={id:globalThis.crypto?.randomUUID?.()||Date.now()+'-'+Math.random().toString(36).slice(2),type,src,name:String(name||'').trim().slice(0,32)||(type==='wand'?'Моя подвеска':'Мой мячик'),createdAt:new Date().toISOString(),drawingMs:Math.max(0,Math.round(drawingMs)||0)};
 const all=toys();all.unshift(record);localStorage.setItem(toyStoreKey,JSON.stringify(all));return record;
}
function freeKey(c,i){return c.id||'legacy-'+i}
function freeDrawings(){try{const v=JSON.parse(localStorage.getItem('drawlings-free-drawings')||'[]');return Array.isArray(v)?v:[]}catch{return []}}
function saveFree(src,referenceKey,action,name,drawingMs){
 if(!validArt(src))throw Error('Empty drawing');
 const id=globalThis.crypto?.randomUUID?.()||String(Date.now()),now=new Date().toISOString();
 if(referenceKey){const a=cats(),i=a.findIndex((c,j)=>freeKey(c,j)===referenceKey);if(i<0)throw Error('Reference unavailable');const old=a[i];
 if(action==='replace'){a[i]={...old,src,drawingMs:Math.round(drawingMs),redrawnAt:now};if(!old.id){const oldKey=petKey(old),newKey=petKey(a[i]),all=statsStore();if(oldKey!==newKey&&all[oldKey]){all[newKey]=all[oldKey];localStorage.setItem(statsKey,JSON.stringify(all))}}}
 else if(action==='new'){a.unshift({...old,id,src,name:String(name||old.name).trim().slice(0,32)||old.name,openedAt:now,drawingMs:Math.round(drawingMs)});}
 else throw Error('Unknown save action');
 localStorage.setItem('drawlings-cats',JSON.stringify(a));
 }else{const a=freeDrawings();a.unshift({id,src,name:String(name||'Мой рисунок').trim().slice(0,32)||'Мой рисунок',createdAt:now,drawingMs:Math.round(drawingMs)});localStorage.setItem('drawlings-free-drawings',JSON.stringify(a))}
}
// Small per-pet counters are stored separately from large PNG drawings.
const statsKey='mysyq-pet-stats-v1';
function petKey(c){if(c.id)return String(c.id);let h=2166136261;for(let i=0;i<c.src.length;i++)h=Math.imul(h^c.src.charCodeAt(i),16777619);return 'legacy-'+lessonId(c)+'-'+(h>>>0).toString(36)}
function statsStore(){try{const v=JSON.parse(localStorage.getItem(statsKey)||'{}');return v&&typeof v==='object'&&!Array.isArray(v)?v:{}}catch{return {}}}
function petStats(c){return statsStore()[petKey(c)]||{}}
function addStat(c,field,value=1){if(!c||!['playMs','sleepMs','roomMs','feeds','pets'].includes(field)||!Number.isFinite(value)||value<=0)return false;try{const all=statsStore(),id=petKey(c),data=all[id]||{};data[field]=Math.max(0,Number(data[field])||0)+value;all[id]=data;localStorage.setItem(statsKey,JSON.stringify(all));return true}catch{return false}}
function renamePet(c,name){name=String(name).trim().slice(0,32);if(!name)return false;try{const raw=JSON.parse(localStorage.getItem('drawlings-cats')||'[]');const target=raw.find(x=>c.id?x.id===c.id:!x.id&&x.src===c.src&&lessonId(x)===lessonId(c));if(!target)return false;target.name=name;localStorage.setItem('drawlings-cats',JSON.stringify(raw));c.name=name;return true}catch{return false}}
function duration(ms){if(!Number.isFinite(ms)||ms<0)return '—';const sec=Math.floor(ms/1000),h=Math.floor(sec/3600),m=Math.floor(sec/60)%60;return h?h+' ч '+m+' мин':m?m+' мин '+sec%60+' с':sec+' с'}
function profile(c,l,opts={},changed=()=>{}){
 style();
 const old=document.getElementById('dl-profile');if(old){if(old.open)old.close();old.remove()}
 const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n};
 const d=el('dialog','dl-profile');d.id='dl-profile';d.setAttribute('aria-labelledby','dl-profile-title');
 const top=el('header','dl-profile-top'),heading=el('div'),eyebrow=el('small','','Котик №'+String(l.id).padStart(2,'0')),title=el('h2','',c.name||l.name);title.id='dl-profile-title';heading.append(eyebrow,title);
 const close=el('button','dl-profile-close','×');close.type='button';close.setAttribute('aria-label','Закрыть карточку');close.onclick=()=>d.close();top.append(heading,close);
 const body=el('div','dl-profile-body'),art=el('div','dl-profile-art');
 for(const [src,label] of [[l.art,'Прообраз'],[c.src,'Мой рисунок']]){const fig=el('figure'),im=el('img');im.src=src;im.alt=label;im.draggable=false;fig.append(im,el('figcaption','',label));art.append(fig)}
 const detail=el('div','dl-profile-detail'),desc=el('p','dl-profile-desc',l.description||'Твой уникальный котик');
 const form=el('form','dl-profile-name'),input=el('input'),save=el('button','','Сохранить'),status=el('small','dl-profile-status');input.type='text';input.maxLength=32;input.required=true;input.value=c.name||l.name;input.setAttribute('aria-label','Имя котика');save.type='submit';status.setAttribute('aria-live','polite');form.append(input,save);
 form.onsubmit=e=>{e.preventDefault();const name=input.value.trim();if(!name){status.textContent='Придумай имя';return}if(!renamePet(c,name)){status.textContent='Не удалось сохранить имя';return}input.value=c.name;title.textContent=c.name;changed();opts.onRename?.(c);status.textContent='Имя сохранено'};
 const st=petStats(c),grid=el('div','dl-profile-stats'),date=c.openedAt?new Date(c.openedAt):null;
 const values=[['◷','Открыт',date&&Number.isFinite(date.getTime())?date.toLocaleDateString('ru-RU'):'—'],['✎','Рисование',duration(c.drawingMs)],['♧','Игры',duration(Number(st.playMs)||0)],['☾','Сон',duration(Number(st.sleepMs)||0)],['⌂','Вместе',duration(Number(st.roomMs)||0)],['♡','Ласка',String(Number(st.pets)||0)],['♨','Угощения',String(Number(st.feeds)||0)]];
 for(const [icon,label,value] of values){const tile=el('div','dl-stat');const labelEl=el('small','',icon+' '+label);tile.append(labelEl,el('strong','',value));grid.append(tile)}
 detail.append(desc,form,status,grid);body.append(art,detail);
 const foot=el('footer','dl-profile-foot'),redraw=el('a','','Рисовать ещё');redraw.href='studio.html?lesson='+l.id;foot.append(redraw);
 if(opts.onSelect){const use=el('button','dl-profile-use','Играть с котиком');use.type='button';use.onclick=()=>{d.close();opts.onSelect(c)};foot.append(use)}else{const use=el('button','dl-profile-use','В мой мир');use.type='button';use.onclick=()=>{try{localStorage.setItem('drawlings-active',JSON.stringify(opts.activeKeyForCat))}catch{}location.href='world.html'};foot.append(use)}
 d.append(top,body,foot);document.body.append(d);d.addEventListener('click',e=>{if(e.target===d){const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()}});
 d.addEventListener('keydown',e=>e.stopPropagation());d.addEventListener('close',()=>d.remove());d.showModal();close.focus();
}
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

.dl-album .secretcard.discovered{cursor:pointer}
.dl-album .secretcard.dl-quick-select .dl-actions{margin-top:auto}
.dl-album .secretcard.dl-quick-select .dl-actions .dl-use{min-height:40px;width:100%;font-size:clamp(12px,2.8vw,15px);padding:7px 4px;display:flex;align-items:center;justify-content:center}
.dl-album .secretcard.dl-quick-select .dl-actions .dl-use:active{filter:brightness(.9)}
.dl-album .secretcard.dl-quick-select .dl-actions .dl-use:focus-visible{outline:2px solid #40382e;outline-offset:2px}
@media(max-height:600px) and (orientation:landscape){.dl-album .secretcard.dl-quick-select .dl-actions .dl-use{min-height:32px;padding:4px;font-size:12px}}
.dl-album .secretcard.discovered:focus-visible{outline:2px solid #526c50;outline-offset:2px}
.dl-profile{box-sizing:border-box;width:min(92vw,760px);max-width:calc(100vw - 16px);max-height:calc(100dvh - 16px - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px));margin:auto;padding:clamp(10px,2dvh,20px);border:1px solid #d8cdbb;border-radius:22px;background:#fffaf1;color:#40382e;overflow:hidden;box-shadow:0 12px 55px #40382e55;font:14px/1.2 system-ui,sans-serif}
.dl-profile[open]{display:flex;flex-direction:column;gap:clamp(5px,1.2dvh,12px)}
.dl-profile::backdrop{background:#30271f99;backdrop-filter:blur(3px)}
.dl-profile *{box-sizing:border-box}
.dl-profile-top{display:flex;align-items:center;justify-content:space-between;gap:8px;flex:none}
.dl-profile-top small{color:#756c5e;font-size:11px}
.dl-profile h2{margin:2px 0 0;font:600 clamp(19px,4dvh,29px)/1.1 Georgia,serif;overflow-wrap:anywhere}
.dl-profile button,.dl-profile a{cursor:pointer;text-decoration:none;font:600 13px/1.2 system-ui;border:1px solid #d8cdbb;border-radius:10px;background:#fffaf1;color:#526c50;padding:8px 10px;text-align:center;min-width:0}
.dl-profile .dl-profile-close{font-size:25px;line-height:1;padding:0;width:40px;height:40px;flex:none}
.dl-profile-body{display:grid;grid-template-columns:minmax(0,1fr);gap:clamp(5px,1dvh,12px);min-height:0}
.dl-profile-art{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px;min-height:0}
.dl-profile-art figure{display:flex;flex-direction:column;align-items:center;justify-content:center;margin:0;min-width:0;background:#f0e9dc;border-radius:13px;padding:5px}
.dl-profile-art img{width:100%;height:clamp(40px,24dvh,240px);object-fit:contain;min-height:0}
.dl-profile-art figcaption{font-size:11px;color:#756c5e;text-align:center}
.dl-profile-detail{display:grid;gap:5px;min-width:0;align-content:start}
.dl-profile-desc{margin:0;color:#756c5e;font-size:12px;line-height:1.2}
.dl-profile-name{display:flex;gap:6px;margin:0}
.dl-profile-name input{flex:1;min-width:0;width:0;background:white;border:1px solid #d8cdbb;border-radius:9px;padding:7px;font:16px system-ui;color:#40382e}
.dl-profile-status{font-size:10px;line-height:1.1;color:#526c50}
.dl-profile-status:empty{display:none}
.dl-profile-stats{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px}
.dl-stat{border-radius:9px;background:#f0e9dc;padding:clamp(4px,1dvh,9px);display:flex;flex-direction:column;gap:3px;min-width:0}
.dl-stat small{font-size:clamp(9px,2.6vw,12px);color:#756c5e;white-space:nowrap}
.dl-stat strong{font-size:clamp(10px,3vw,14px);line-height:1.15;overflow-wrap:anywhere}
.dl-profile-foot{display:flex;gap:8px;flex:none}
.dl-profile-foot>*{flex:1;display:grid;place-items:center}
.dl-profile .dl-profile-use{background:#526c50;color:white;border-color:#526c50}
@media(orientation:landscape){.dl-profile{width:min(94vw,850px)}.dl-profile-body{grid-template-columns:minmax(0,1fr) minmax(0,1.2fr);align-items:center}.dl-profile-art img{height:clamp(48px,43dvh,260px)}}
@media(max-height:460px){.dl-profile{padding:8px;gap:5px}.dl-profile-top h2{font-size:20px}.dl-profile .dl-profile-close{width:32px;height:32px}.dl-profile-desc{font-size:10px}.dl-profile-detail{gap:4px}.dl-stat{padding:4px;gap:1px}.dl-profile button,.dl-profile a{padding:5px;font-size:11px}.dl-profile-name input{padding:4px;font-size:16px}.dl-profile-stats{gap:3px}.dl-profile-art img{height:clamp(32px,34dvh,150px)}}
@media(orientation:portrait) and (max-height:610px){.dl-profile-art img{height:clamp(40px,15dvh,100px)}}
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
    let chosen=variants.find(({c,i})=>byKey(c,i)===opts.activeKey)||variants[0];let sel=null;
    const pair=el('div','dl-pair'),makeArt=(src,label)=>{const d=el('div'),im=el('img');im.src=src;im.alt=label;im.draggable=false;d.append(im,el('small','',label));return [d,im]};
    const [original]=makeArt(l.art,'Прообраз'),[own,ownImg]=makeArt(chosen.c.src,'Мой котик');pair.append(original,own);art.append(pair);
    const quickSelect=typeof opts.onSelect==='function';
    if(quickSelect)card.classList.add('dl-quick-select');
    const update=()=>{ownImg.src=chosen.c.src;const name=chosen.c.name||l.name||'Мой котик';if(quickSelect)title.textContent=name;else hint.textContent=name;art.setAttribute('aria-label','Открыть карточку '+name);card.classList.toggle('selected',byKey(chosen.c,chosen.i)===opts.activeKey)};
    update();card.append(art,title);if(!quickSelect)card.append(hint);
    if(variants.length>1){sel=el('select','dl-variants');sel.setAttribute('aria-label','Выбрать рисунок котика '+id);variants.forEach((v,j)=>{const opt=el('option','',v.c.name||'Рисунок '+(j+1));opt.value=String(j);sel.append(opt)});sel.value=String(variants.indexOf(chosen));sel.onchange=()=>{chosen=variants[Number(sel.value)];update()};card.append(sel)}
    const actions=el('div','dl-actions'),details=el('button','dl-use',quickSelect?'Выбрать':'Карточка');details.type='button';
    const openProfile=()=>profile(chosen.c,l,{...opts,activeKeyForCat:byKey(chosen.c,chosen.i),onSelect:opts.onSelect?()=>opts.onSelect(chosen.c,chosen.i):null},()=>{update();if(sel)sel.options[sel.selectedIndex].textContent=chosen.c.name;});
    details.onclick=e=>{e.stopPropagation();if(quickSelect){opts.onSelect(chosen.c,chosen.i);return}openProfile()};actions.append(details);card.append(actions);
    art.tabIndex=0;art.setAttribute('role','button');art.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();openProfile()}};
    card.onclick=e=>{if(!e.target.closest('button,select,a'))openProfile()}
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
return {lessons,total,pageSize,cats,lessonId,completed,unlocked,next,yarn,bread,bed,plant,box,toys,saveToy,freeKey,freeDrawings,saveFree,cards,petStats,addStat,renamePet};
})();
