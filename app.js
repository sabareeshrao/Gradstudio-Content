'use strict';
const $ = s => document.querySelector(s);
const icon = id => '<svg aria-hidden="true"><use href="#'+id+'"/></svg>';
const escapeText = value => value.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const names = {
  'bi-analyst':'BI Analyst',ios:'iOS',jquery:'jQuery','swift-ui':'SwiftUI',
  'ui-ux-design':'UI/UX Design',vuejs:'Vue.js',xml:'XML',
  'aspnet-core':'ASP.NET Core','c-sharp':'C#',cpp:'C++','express-js':'Express.js',
  fastapi:'FastAPI', tensorflow:'TensorFlow', langchain:'LangChain', pytorch:'PyTorch',
  llmops:'LLMOps', mlops:'MLOps', devops:'DevOps', javascript:'JavaScript',
  typescript:'TypeScript', 'node-js':'Node.js', nextjs:'Next.js',dotnet:'.NET',
  mysql:'MySQL',postgresql:'PostgreSQL',sqlite:'SQLite',mongodb:'MongoDB',
  'github-actions':'GitHub Actions','git-and-github':'Git and GitHub',
  'power-bi':'Power BI', numpy:'NumPy', scipy:'SciPy',graphql:'GraphQL',
  aws:'AWS',html:'HTML',css:'CSS',json:'JSON',php:'PHP',sql:'SQL'
};
const courses = new Map(), lessons = [];
for(const s of library){
  s.name=names[s.key] || s.key.split('-').map(w=>['ai','api'].includes(w)?w.toUpperCase():
    ['and','of','on'].includes(w)?w:w[0].toUpperCase()+w.slice(1)).join(' ');
  s.cat=s.dir==='content/ai' && !['linux','fastapi','computer-architecture','python-data-analysis'].includes(s.key)?'ai':'eng';
  courses.set(s.key,s);
  s.lessons=s.files.map((file,index)=>{
    const name=file.replace(/^\d+ - /,'').replace(/^(?:Lesson [\d.]+ — |[A-Za-z\d.-]+ - )/,'');
    const lesson={name,file,index,course:s};
    lessons.push(lesson);
    return lesson;
  });
}
library.sort((a,b)=>a.name.localeCompare(b.name));
$('#count').textContent=lessons.length.toLocaleString('en-US');
for(const cat of ['ai','eng']) $('.'+cat+' .meta').textContent=library.filter(s=>s.cat===cat).length+' subjects';
const featured=['python','machine-learning','aws','sql','agentic-ai','react','computer-hardware','linux','javascript'];
const subjects=['computer-hardware','sql','python','machine-learning','agentic-ai','react','linux','javascript','aws'].map(k=>courses.get(k));
const shorts=posters.map(svg=>({
  name:svg.match(/aria-label="([^"]+)"/)[1],
  img:'<img draggable="false" class="poster" alt="" src="data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg)+'">'
}));
function carousel(el,controls,items,start,render,select){
  let current=start, touched,swiped=false;
  const n=items.length, short=el.id==='posters';
  const cards=items.map((item,i)=>{
    const card=document.createElement('button');
    card.className='card';
    card.setAttribute('aria-label',item.name);
    card.innerHTML=render(item);
    card.onclick=()=>{if(!swiped) select(item,i)};
    el.append(card);
    return card;
  });
  const noun=short?'Short':'subject';
  controls.innerHTML='<button class="prev round" aria-label="Previous '+noun+'">'+icon('arrow')+'</button><div class="dots"></div><button class="next round" aria-label="Next '+noun+'">'+icon('arrow')+'</button>';
  const dots=controls.querySelector('.dots');
  if(!short)items.forEach((item,i)=>{
    const b=document.createElement('button');
    b.setAttribute('aria-label','Center '+item.name);
    b.onclick=()=>go(i);
    dots.append(b);
  });
  function go(index){
    current=(index+n)%n;
    cards.forEach((card,i)=>{
      let d=(i-current+n)%n;if(d>n/2)d-=n;
      if(Math.abs(d)>=4)card.style.transition='none';
      else card.style.transition='';
      card.style.setProperty('--i',d);
      card.style.setProperty('--d',Math.abs(d));
      card.style.zIndex=10-Math.abs(d);
      const hidden=Math.abs(d)>3;
      card.setAttribute('aria-hidden',String(hidden));
      card.style.opacity=hidden?0:1;
      card.inert=hidden;
      card.tabIndex=d===0?0:-1;
      if(!short){
        dots.children[i].classList.toggle('active',d===0);
        dots.children[i].setAttribute('aria-pressed',d===0);
      }
    });
    if(short)dots.textContent=(current+1)+' / '+n;
    el.setAttribute('aria-label',(short?'Shorts':'Featured subjects')+', '+items[current].name);
    el.scrollLeft=0;
  }
  go(current);
  controls.querySelector('.prev').onclick=()=>go(current-1);
  controls.querySelector('.next').onclick=()=>go(current+1);
  el.onkeydown=e=>{
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault();go(current+(e.key==='ArrowLeft'?-1:1));cards[current].focus({preventScroll:true});
    }else if(e.key==='Enter'&&e.target===el)select(items[current],current);
  };
  el.onpointerdown=e=>{touched=e.clientX;swiped=false};
  el.onpointercancel=()=>{touched=undefined};
  el.onpointerup=e=>{
    if(touched===undefined)return;
    const dx=e.clientX-touched;
    if(Math.abs(dx)>34){swiped=true;go(current+(dx<0?1:-1));setTimeout(()=>swiped=false,350)}
    touched=undefined;
  };
}
function tile(s){
  const i=featured.indexOf(s.key);
  return '<span class="thumb" style="background-position:'+ [0,50,100][i%3]+'% '+Math.floor(i/3)*50+'%"></span><span class="caption">'+s.name+icon('arrow')+'</span>';
}
carousel($('#featured'),$('#feature-nav'),subjects,3,tile,s=>openView({type:'course',s}));
carousel($('#posters'),$('#short-nav'),shorts,2,s=>s.img,(_,i)=>openView({type:'short',i}));
const panel=$('#panel'),results=$('#results'),filters=$('#filters'),bottom=$('#bottom'),save=$('#save');
const savedKey='gradstudio-demo-saved-v1';
let saved=new Set();
try{saved=new Set(JSON.parse(localStorage.getItem(savedKey)||'[]'))}catch{}
const lessonKey=l=>l.course.key+'/'+l.file;
const stack=[];
let controller;
function openView(view,replace=false){
  hideSuggestions();closeNav();
  if(!replace&&stack.length)stack.at(-1).scroll=results.scrollTop;
  if(replace)stack.pop();
  stack.push(view);
  draw(view);
}
function draw(v){
  controller?.abort();controller=new AbortController();
  const {type,s,l,i}=v;
  const isLesson=type==='reader',isShort=type==='short';
  panel.className=isLesson?'reader':isShort?'short':'';
  panel.querySelector('.back').hidden=stack.length<2;
  save.hidden=!isLesson;
  filters.replaceChildren();results.replaceChildren();bottom.replaceChildren();
  results.className='';
  if(type==='library'||type==='course'||type==='saved'){
    $('#title').textContent=type==='library'?'Subjects':s?s.name:'Saved lessons';
    const input=document.createElement('input');
    input.type='search';input.value=v.q||'';
    input.placeholder=type==='library'?'Search subjects and lessons…':'Filter lessons…';
    input.setAttribute('aria-label',input.placeholder);
    filters.append(input);
    const update=()=>{
      const q=input.value.trim().toLowerCase();v.q=input.value;
      const matches=item=>item.name.toLowerCase().includes(q);
      let list;
      if(type==='library'){
        const inCat=x=>v.cat==='all'||x.cat===v.cat;
        list=library.filter(x=>inCat(x)&&matches(x));
        if(q)list.push(...lessons.filter(x=>inCat(x.course)&&matches(x)));
        for(const b of filters.querySelectorAll('button')){
          const active=b.dataset.filter===v.cat;
          b.classList.toggle('active',active);b.setAttribute('aria-pressed',active);
        }
      }else list=(s?s.lessons:lessons.filter(x=>saved.has(lessonKey(x)))).filter(matches);
      const empty=type==='saved'&&!q?'Open a lesson and select the bookmark to save it on this device.':'No matches. Try a different search.';
      results.replaceChildren();
      if(!list.length) results.innerHTML='<p class="note">'+empty+'</p>';
      else appendRows(results,list);
      results.scrollTop=0;
    };
    input.oninput=update;
    if(type==='library')for(const [k,label] of [['all','All'],['ai','AI'],['eng','Engineering']]){
      const b=document.createElement('button');b.dataset.filter=k;
      b.textContent=label+' ('+library.filter(x=>k==='all'||x.cat===k).length+')';
      b.onclick=()=>{v.cat=k;update()};filters.append(b);
    }
    update();
  }else if(isLesson){
    $('#title').textContent=l.name;
    const sync=()=>{
      const yes=saved.has(lessonKey(l));
      save.setAttribute('aria-pressed',yes);
      save.title=yes?'Remove from saved':'Save lesson';save.setAttribute('aria-label',save.title);
    };
    sync();save.onclick=()=>{
      const key=lessonKey(l);if(saved.has(key))saved.delete(key);else saved.add(key);
      try{localStorage.setItem(savedKey,JSON.stringify([...saved]))}catch{save.title='Saved for this session only'}
      sync();
    };
    pager(l.index,l.course.lessons.length,j=>openView({type:'reader',l:l.course.lessons[j]},true));
    readLesson(l,controller.signal);
  }else if(isShort){
    $('#title').textContent=shorts[i].name;results.className='single';
    results.innerHTML=shorts[i].img;
    results.firstElementChild.alt=shorts[i].name+' — '+Array.from(new DOMParser().parseFromString(posters[i],'image/svg+xml').querySelectorAll('text'),node=>node.textContent).slice(4).join(' ');
    pager(i,shorts.length,j=>openView({type:'short',i:j},true));
  }else{
    $('#title').textContent='GradStudio Shorts';results.className='grid';
    shorts.forEach((short,i)=>{
      const b=document.createElement('button');b.innerHTML=short.img;b.setAttribute('aria-label',short.name);
      b.onclick=()=>openView({type:'short',i});results.append(b);
    });
  }
  if(!panel.open)panel.showModal();
  results.scrollTop=v.scroll||0;
  $('.close').focus({preventScroll:true});
}
function pager(i,total,jump){
  bottom.innerHTML='<button class="prev">'+icon('arrow')+'Previous</button><span>'+(i+1)+' / '+total+'</span><button>Next'+icon('arrow')+'</button>';
  const [prev,next]=bottom.querySelectorAll('button');
  prev.disabled=i===0;next.disabled=i===total-1;
  prev.onclick=()=>jump(i-1);next.onclick=()=>jump(i+1);
}
async function readLesson(l,signal){
  const src=l.course.dir+'/'+l.course.key+'/'+encodeURIComponent(l.file+'.html');
  const raw='https://raw.githubusercontent.com/sabareeshrao/Gradstudio-Content/'+sourceRevision+'/'+src;
  const frame=document.createElement('iframe');
  frame.title=l.name;frame.sandbox='allow-scripts';frame.referrerPolicy='no-referrer';
  results.innerHTML='<p class="note">Opening lesson…</p>';
  for(const url of l.index===0?['lessons/'+l.course.key+'.html',raw]:[raw]){
    try{
      const response=await fetch(url,{signal});
      if(!response.ok)continue;
      const html=await response.text();if(signal.aborted)return;
      if(!/<html|<!doctype/i.test(html))continue;
      frame.srcdoc=html;results.replaceChildren(frame);return;
    }catch{if(signal.aborted)return}
  }
  results.innerHTML='<p class="note">The lesson could not load. <button>Try again</button> or <a target="_blank" rel="noopener">view the source on GitHub</a>.</p>';
  results.querySelector('a').href='https://github.com/sabareeshrao/Gradstudio-Content/blob/'+sourceRevision+'/'+src;
  results.querySelector('button').onclick=()=>readLesson(l,signal);
}
function appendRows(root,list){
  const fragment=document.createDocumentFragment();
  for(const item of list){
    const b=document.createElement('button');
    b.className='row '+(item.cat||'');
    const info=item.course?item.course.name:item.files.length+' lessons';
    b.innerHTML=(item.course?'<i>'+String(item.index+1).padStart(2,'0')+'</i>':'')+'<span>'+escapeText(item.name)+'<small>'+info+'</small></span>'+icon('arrow');
    b.onclick=()=>openView(item.course?{type:'reader',l:item}:{type:'course',s:item});
    fragment.append(b);
  }
  root.append(fragment);
}
$('.close').onclick=()=>panel.close();
panel.onclose=()=>{controller?.abort();stack.length=0;results.replaceChildren()};
panel.onclick=e=>{if(e.target===panel){const b=panel.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)panel.close()}};
$('.back').onclick=()=>{stack.pop();draw(stack.at(-1))};
panel.onkeydown=e=>{
  if(panel.classList.contains('short')){
    if(e.key==='ArrowLeft')bottom.firstElementChild.click();
    if(e.key==='ArrowRight')bottom.lastElementChild.click();
  }
};
const menu=$('#menu'),nav=$('nav'),mobile=$('#mobile'),subjectButton=$('#subjects');
function closeNav(){
  menu.hidden=true;subjectButton.setAttribute('aria-expanded','false');
  nav.classList.remove('open');mobile.setAttribute('aria-expanded','false');
}
subjectButton.onclick=()=>{menu.hidden=!menu.hidden;subjectButton.setAttribute('aria-expanded',!menu.hidden)};
mobile.onclick=()=>mobile.setAttribute('aria-expanded',nav.classList.toggle('open'));
for(const button of document.querySelectorAll('[data-cat]'))button.onclick=()=>openView({type:'library',cat:button.dataset.cat});
$('#saved').onclick=()=>openView({type:'saved'});
$('#all-shorts').onclick=()=>openView({type:'shorts'});
const query=$('#query'),suggestions=$('#suggestions');
const compact=matchMedia('(max-width: 480px)');
function searchHint(){
  query.placeholder=compact.matches?'Search lessons…':'Search subjects and lessons…';
}
compact.addEventListener('change',searchHint);
searchHint();
let selected=-1;
function hideSuggestions(){
  suggestions.hidden=true;query.setAttribute('aria-expanded','false');selected=-1;
  query.removeAttribute('aria-activedescendant');
}
function suggest(){
  const q=query.value.trim().toLowerCase();
  const matches=x=>x.name.toLowerCase().includes(q);
  const list=q?[...library.filter(matches),...lessons.filter(matches)].slice(0,6):subjects.slice(2,6);
  suggestions.replaceChildren();selected=-1;
  appendRows(suggestions,list);
  if(!list.length)suggestions.innerHTML='<p class="note">No matches. Try Python, Linux or neural networks.</p>';
  suggestions.hidden=false;query.setAttribute('aria-expanded','true');query.removeAttribute('aria-activedescendant');
}
query.oninput=query.onfocus=query.onclick=suggest;
query.onkeydown=e=>{
  if(e.key==='Escape'){e.preventDefault();hideSuggestions();query.blur()}
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){
    e.preventDefault();if(suggestions.hidden)suggest();
    const rows=suggestions.querySelectorAll('button');if(!rows.length)return;
    selected=(selected+(e.key==='ArrowDown'?1:selected===-1?0:-1)+rows.length)%rows.length;
    rows.forEach((r,i)=>{r.classList.toggle('selected',i===selected);r.id='match'+i});
    query.setAttribute('aria-activedescendant',rows[selected].id);
    rows[selected].scrollIntoView({block:'nearest'});
  }
};
$('#search').onsubmit=e=>{
  e.preventDefault();
  if(selected>=0&&!suggestions.hidden)suggestions.children[selected].click();
  else openView({type:'library',q:query.value,cat:'all'});
};
document.addEventListener('click',e=>{
  if(!e.target.closest('.search-area'))hideSuggestions();
  if(!e.target.closest('nav,#mobile')||e.target.closest('nav a'))closeNav();
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape') {hideSuggestions();closeNav()}
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'&&!panel.open){e.preventDefault();query.focus();query.select()}
});
if(/Mac/.test(navigator.platform))$('kbd').textContent='⌘ K';
function activeLink(){
  for(const link of nav.querySelectorAll('a'))link.classList.toggle('current',link.hash===(location.hash||'#home'));
}
window.addEventListener('hashchange',activeLink);activeLink();
