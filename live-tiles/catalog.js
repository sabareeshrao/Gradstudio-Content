// Share the Pages catalog, pinned lesson files and bookmarks with the main demo.
'use strict';
const $ = selector=>document.querySelector(selector);
const names = {
  'bi-analyst':'BI Analyst',ios:'iOS',jquery:'jQuery','swift-ui':'SwiftUI',
  'ui-ux-design':'UI/UX Design',vuejs:'Vue.js',xml:'XML','aspnet-core':'ASP.NET Core',
  'c-sharp':'C#',cpp:'C++','express-js':'Express.js',fastapi:'FastAPI',tensorflow:'TensorFlow',
  langchain:'LangChain',pytorch:'PyTorch',llmops:'LLMOps',mlops:'MLOps',devops:'DevOps',
  javascript:'JavaScript',typescript:'TypeScript','node-js':'Node.js',nextjs:'Next.js',dotnet:'.NET',
  mysql:'MySQL',postgresql:'PostgreSQL',sqlite:'SQLite',mongodb:'MongoDB','github-actions':'GitHub Actions',
  'git-and-github':'Git and GitHub','power-bi':'Power BI',numpy:'NumPy',scipy:'SciPy',graphql:'GraphQL',
  aws:'AWS',html:'HTML',css:'CSS',json:'JSON',php:'PHP',sql:'SQL',cybersecurity:'Cybersecurity'
};
const catalog=new Map(), lessons=[];
for(const subject of library){
  const {key,dir,files}=subject;
  subject.name=names[key]||key.split('-').map(w=>['ai','api'].includes(w)?w.toUpperCase():
    ['and','of','on'].includes(w)?w:w[0].toUpperCase()+w.slice(1)).join(' ');
  subject.group=dir==='content/ai'&&!['linux','fastapi','computer-architecture','python-data-analysis'].includes(key)?'ai':'eng';
  subject.lessons=files.map((file,index)=>({
    name:file.replace(/^\d+ - /,'').replace(/^(?:Lesson [\d.]+ — |[A-Za-z\d.-]+ - )/,''),
    id:key+'/'+file,file,index,subject
  }));
  lessons.push(...subject.lessons);
  catalog.set(key,subject);
}
const subjects=[...catalog.values()].sort((a,b)=>a.name.localeCompare(b.name));
const panel=$('dialog'), list=$('#list'), filters=$('#filters'), footer=$('footer');
const savedKey='gradstudio-demo-saved-v1';
let saved=new Set(),stack=[],request;
try{saved=new Set(JSON.parse(localStorage.getItem(savedKey)||'[]'))}catch{}
function openTile(key){
  const subject=catalog.get(key);
  const scikit=key==='machine-learning'&&subject.lessons.find(l=>/scikit-learn/i.test(l.name));
  show({subject});
  if(scikit)show({lesson:scikit});
}
function matches(query,group){
  const q=query.trim().toLowerCase();
  const inGroup=s=>!group||s.group===group;
  const eligible=subjects.filter(s=>inGroup(s)&&s.name.toLowerCase().includes(q));
  if(!q)return eligible;
  return eligible.concat(lessons.filter(l=>inGroup(l.subject)&&l.name.toLowerCase().includes(q)));
}
function rows(root,items){
  root.replaceChildren();
  if(!items.length){
    root.innerHTML='<p class="note">No matches. Try another subject or lesson.</p>';
    return;
  }
  const fragment=document.createDocumentFragment();
  for(const item of items){
    const b=document.createElement('button');
    b.className='row';
    b.innerHTML='<span><span></span><small></small></span><svg aria-hidden="true"><use href="#arrow"/></svg>';
    b.querySelector('span span').textContent=item.name;
    b.querySelector('small').textContent=item.subject?item.subject.name+' · Lesson '+(item.index+1):
      item.lessons.length+' lesson'+(item.lessons.length===1?'':'s');
    b.onclick=()=>show(item.subject?{lesson:item}:{subject:item});
    fragment.append(b);
  }
  root.append(fragment);
}
function show(view,replace=false){
  $('#suggestions').hidden=true;
  if(replace)stack.pop();
  else if(stack.length)stack.at(-1).scroll=list.scrollTop;
  stack.push(view);
  render(view);
}
function render(view){
  request?.abort();
  const {subject,lesson,account}=view;
  filters.replaceChildren();list.replaceChildren();footer.replaceChildren();
  panel.classList.toggle('reader',!!lesson);
  $('#back').hidden=stack.length<2;
  $('#save').hidden=!lesson;
  $('#title').textContent=lesson?.name||subject?.name||(account?'Saved lessons':'Subjects');
  if(lesson){
    const sync=()=>{
      const active=saved.has(lesson.id);
      $('#save').textContent=active?'Saved':'Save';
      $('#save').setAttribute('aria-pressed',String(active));
    };
    sync();
    $('#save').onclick=()=>{
      if(saved.has(lesson.id))saved.delete(lesson.id);else saved.add(lesson.id);
      try{localStorage.setItem(savedKey,JSON.stringify([...saved]))}catch{}
      sync();
    };
    const items=lesson.subject.lessons;
    footer.innerHTML='<button>Previous</button><span></span><button>Next</button>';
    footer.querySelector('span').textContent=(lesson.index+1)+' / '+items.length;
    const [previous,next]=footer.querySelectorAll('button');
    previous.disabled=lesson.index===0;next.disabled=lesson.index===items.length-1;
    previous.onclick=()=>show({lesson:items[lesson.index-1]},true);
    next.onclick=()=>show({lesson:items[lesson.index+1]},true);
    read(lesson);
  }else if(account){
    const savedItems=lessons.filter(l=>saved.has(l.id));
    rows(list,savedItems);
    if(!savedItems.length)list.innerHTML='<p class="note">Open a lesson and select Save to keep it here. Saved lessons stay in this browser.</p>';
  }else{
    const input=document.createElement('input');
    input.type='search';input.value=view.q||'';
    input.placeholder=subject?'Filter lessons…':'Search subjects and lessons…';
    input.setAttribute('aria-label',input.placeholder);
    filters.append(input);
    const update=()=>{
      view.q=input.value;
      for(const b of filters.querySelectorAll('button'))b.setAttribute('aria-pressed',String(b.dataset.category===view.group));
      rows(list,subject?subject.lessons.filter(l=>l.name.toLowerCase().includes(view.q.trim().toLowerCase())):matches(view.q,view.group));
      list.scrollTop=0;
    };
    if(!subject){
      for(const [group,label] of [['','All'],['ai','Intelligence'],['eng','Engineering']]){
        const b=document.createElement('button');
        b.textContent=label;b.dataset.category=group;
        b.onclick=()=>{view.group=group;update()};
        filters.append(b);
      }
    }
    input.oninput=update;
    update();
  }
  if(!panel.open)panel.showModal();
  list.scrollTop=view.scroll||0;
  $('#close').focus({preventScroll:true});
}
async function read(lesson){
  request?.abort();
  request=new AbortController();
  const {signal}=request;
  const path=sourceRevision+'/'+lesson.subject.dir+'/'+lesson.subject.key+'/'+encodeURIComponent(lesson.file+'.html');
  const urls=['https://raw.githubusercontent.com/sabareeshrao/Gradstudio-Content/'+path];
  if(lesson.index===0)urls.unshift('../lessons/'+lesson.subject.key+'.html');
  if(lesson.subject.key==='machine-learning'&&/scikit-learn/i.test(lesson.file))urls.unshift('scikit.html');
  list.innerHTML='<p class="note" role="status">Opening lesson…</p>';
  for(const url of urls){
    try{
      const response=await fetch(url,{signal});
      if(!response.ok)continue;
      const content=await response.text();
      if(signal.aborted)return;
      if(!/<!doctype|<html/i.test(content))continue;
      const frame=document.createElement('iframe');
      frame.title=lesson.name;frame.sandbox='allow-scripts';frame.referrerPolicy='no-referrer';
      frame.srcdoc=content;
      list.replaceChildren(frame);return;
    }catch{if(signal.aborted)return}
  }
  if(signal.aborted)return;
  list.innerHTML='<p class="note">Unable to open this lesson. <button>Try again</button> or <a target="_blank" rel="noopener">see the source on GitHub</a>.</p>';
  list.querySelector('button').onclick=()=>read(lesson);
  list.querySelector('a').href='https://github.com/sabareeshrao/Gradstudio-Content/blob/'+path;
}
$('#close').onclick=()=>panel.close();
$('#back').onclick=()=>{stack.pop();render(stack.at(-1))};
panel.onclose=()=>{request?.abort();stack=[];list.replaceChildren()};
panel.onclick=e=>{
  const r=panel.getBoundingClientRect();
  if(e.target===panel&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))panel.close();
};
for(const button of document.querySelectorAll('[data-group]'))button.onclick=()=>show({group:button.dataset.group});
$('#account').onclick=()=>show({account:true});
const query=$('#query'),suggestions=$('#suggestions');
if(matchMedia('(max-width: 380px)').matches)query.placeholder='Search subjects…';
query.oninput=()=>{
  suggestions.hidden=!query.value.trim();
  if(!suggestions.hidden)rows(suggestions,matches(query.value,'').slice(0,5));
};
$('form').onsubmit=e=>{
  e.preventDefault();show({q:query.value,group:''});
};
function search(){
  if(panel.open)panel.close();
  query.focus({preventScroll:true});query.select();
  query.scrollIntoView({block:'center'});
}
$('#shortcut').onclick=search;
document.addEventListener('keydown',e=>{
  if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();search()}
  if(e.key==='Escape')suggestions.hidden=true;
});
if(/Mac|iPhone|iPad/.test(navigator.platform))for(const k of document.querySelectorAll('kbd'))k.textContent='⌘ K';
