/* Drawlings: local, sequential lesson progression. */
window.DL=(()=>{
const lessons=[
{id:1,name:'Апельсин',art:'assets/09-waving-cat.png',description:'Дружелюбный котик'},
{id:2,name:'Дымок',art:'assets/08-british-grey.png',description:'Спокойный британец'},
{id:3,name:'Мозаика',art:'assets/14-calico-yarn.png',description:'Игривая трёхцветная кошечка'}
];
function cats(){try{const a=JSON.parse(localStorage.getItem('drawlings-cats')||'[]');return Array.isArray(a)?a.filter(c=>c&&typeof c.src==='string'):[]}catch{return []}}
function lessonId(c){return Number(c.lessonId)||1}
function completed(id,a=cats()){return a.some(c=>lessonId(c)===id&&(id!==3||c.toySrc))}
function unlocked(id,a=cats()){return lessons.some(l=>l.id===id)&&lessons.filter(l=>l.id<id).every(l=>completed(l.id,a))}
function next(a=cats()){return lessons.find(l=>unlocked(l.id,a)&&!completed(l.id,a))||lessons[0]}
function yarn(a=cats()){return a.find(c=>lessonId(c)===3&&typeof c.toySrc==='string'&&c.toySrc.startsWith('data:image/png;'))?.toySrc||null}
function cards(root,a=cats()){
 root.replaceChildren();
 for(const l of lessons){
  const done=completed(l.id,a),open=unlocked(l.id,a);
  const b=document.createElement(open?'a':'div');b.className='secretcard'+(done?' discovered':open?' available':' locked');
  if(open)b.href='studio.html?lesson='+l.id;else b.setAttribute('aria-disabled','true');
  const art=document.createElement('div');art.className='secretart';
  if(done){const im=document.createElement('img');im.src=l.art;im.alt=l.name;art.append(im)}else{const q=document.createElement('span');q.textContent=open?'?':'🔒';art.append(q)}
  const title=document.createElement('strong');title.textContent=done?l.name:'Секретный котик '+String(l.id).padStart(2,'0');
  const hint=document.createElement('small');hint.textContent=done?'Открыт · нарисовать ещё':open?'Рисовать и открыть':'Открой предыдущего котика';
  b.append(art,title,hint);root.append(b)
 }
}
return {lessons,cats,lessonId,completed,unlocked,next,yarn,cards};
})();
