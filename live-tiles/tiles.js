// Artwork coordinates are relative to a single 834 by 464 drawing.
// Each slot owns its mask and pattern. Only the two subject faces move.
(() => {
  const board = document.getElementById('tiles');
  const blue = '#032ca8', gold = '#ffbe00', red = '#c90a12', green = '#18834c', paper = '#faefe4';
  const dot = (x,y,r,color) => '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+color+'"/>';
  const path = (d,fill='#151517') => '<path fill="'+fill+'" d="'+d+'"/>';
  const dots = Array.from({length:9},(_,i)=>dot(174+i%3*12,71+Math.floor(i/3)*12,3,'#141414')).join('');
  // Left, top, width, height, optical center, mark height, text size, safe text width, pattern.
  const slots = [
    [99,29,200,143,100,74,28,121,dot(0,0,68,blue)+path('M166 0h4v143h-4zM176 0h4v143h-4zM186 0h4v143h-4zM196 0h4v143h-4z')],
    [301,37,206,142,87,78,29,109,dot(206,142,62,paper)],
    [519,47,218,128,85,69,25,151,dot(218,0,56,gold)+dots],
    [162,181,190,114,117,55,26,126,dot(-7,101,56,'#ff8500')],
    [352,182,235,119,105,56,25,164,path('M197 13h29q-4 24-29 24zM197 42h29q-4 24-29 24zM197 72h29q-4 29-29 29z')],
    [594,180,198,114,89,56,25,144,dot(198,119,45,green)],
    [0,301,179,126,64,64,28,99,dot(179,160,87,gold)],
    [178,301,200,126,79,53,26,133,path('M129 126v-21h23V85h23V65h25v61z',green)],
    [377,301,204,126,81,46,26,126,dot(177,0,46,red)+path('M11 126l17-25h9l-17 25zm15 0 17-25h9l-17 25zm15 0 17-25h9l-17 25zm15 0 17-25h9l-17 25zm15 0 17-25h9l-17 25z',paper)],
    [540,301,234,126,104,56,26,128,dot(228,138,70,blue)+dot(204,16,7.6,green)+dot(204,36,7.6,gold)+dot(204,56,7.6,red)]
  ];
  const outline = (d,w=5) => '<path d="'+d+'" fill="none" stroke="currentColor" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"/>';
  const snake='M13 10V6Q13 1 23 1H27Q37 1 37 7V17Q37 23 31 23H17Q11 23 11 30V35H7Q1 35 1 24Q1 13 7 13H24V10Z';
  const steam='M20 25C-3 13 33 9 26 0C37 10 6 14 20 25ZM26 28C9 17 34 16 36 10C34 18 18 19 26 28ZM11 27Q0 31 32 29L27 31C8 34-5 29 11 27ZM13 32Q5 35 31 33L28 35C10 39 4 34 13 32ZM15 37Q8 40 30 38L28 40C11 44 6 39 15 37ZM32 29C45 22 46 33 32 36C41 32 41 26 32 29ZM10 40C-8 45 30 45 41 41C36 47-16 46 10 40ZM16 47Q39 46 44 43Q42 49 16 47Z';
  const cloud='M13 42C-1 42-2 25 11 25C15 10 34 9 37 23C52 21 51 42 39 42Z';
  const stack='M1 15 24 4l23 11-23 11Z M1 22l3-2 20 10 20-10 3 2v3L24 36 1 25ZM1 32l3-2 20 10 20-10 3 2v3L24 46 1 35Z';
  const spark='M19 0Q24 14 38 20Q24 25 19 41Q14 26 0 20Q14 15 19 0ZM41 28Q43 35 50 37Q43 39 41 46Q39 39 32 37Q39 35 41 28';
  const db='<ellipse cx="24" cy="10" rx="18" ry="7" fill="none" stroke="currentColor" stroke-width="4"/>'+outline('M6 10v28c0 9 36 9 36 0V10M6 24c0 9 36 9 36 0',4);
  const atom=dot(24,24,4,'currentColor')+[0,60,120].map(a=>'<ellipse cx="24" cy="24" rx="23" ry="9" transform="rotate('+a+' 24 24)" stroke="currentColor" fill="none" stroke-width="2"/>').join('');
  const marks={
    python:path(snake,'#0060b6')+dot(19,6,1.9,'#fff')+'<g transform="rotate(180 24 24)">'+path(snake,'#ffbe00')+dot(19,6,1.9,'#fff')+'</g>',
    java:path(steam,'currentColor'),
    postgresql:'<g fill="currentColor" stroke="'+paper+'" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round"><path d="M22 5C-3-5-1 9 4 24S12 37 18 30L29 32C48 34 49 28 41 28C57 3 42-1 30 4Z" stroke="currentColor" stroke-width="3"/><path d="M24 7C3-2-1 6 6 26Q10 38 16 29M30 5Q53-1 39 27L35 30Q47 27 45 30Q42 34 34 33"/><path d="M39 16C37 6 17-2 14 13Q13 18 14 21Q12 29 22 29Q18 32 14 32Q12 35 19 35Q23 35 25 31L26 41Q27 49 34 42Q36 38 35 30Q31 19 39 16Z"/><path d="M14 16Q24 13 21 22L22 29M38 16Q40 24 36 28M21 29Q24 27 25 32" fill="none"/></g>'+dot(18.5,18,1.3,paper)+dot(35.5,18,1.2,paper),
    pytorch:outline('M24 4 11 17a18.4 18.4 0 1 0 26 0',5.2)+dot(33,10,3.1,'currentColor'),
    tensorflow:path('M2 13 22 2v44l-7-4V16L2 23ZM26 2l21 11v9l-14-7v6l9 5v8l-9-5v13l-7 4Z','currentColor'),
    'machine-learning':'<ellipse cx="33" cy="23" rx="21" ry="15.5" transform="rotate(-33 33 23)" fill="#ff9100"/>'+dot(4,34,11,'#0080be'),
    'ai-engineering':path(spark,'currentColor'),
    'backend-development':path(stack,'currentColor'),
    devops:'<g transform="translate(-18 0)">'+outline('M42 24C29 8 26 8 19 8a16 16 0 1 0 0 32C34 40 49 8 65 8a16 16 0 1 1 0 32Q56 40 42 24Z',9)+'</g>',
    'google-cloud-platform':'<g transform="translate(-14 -12) scale(1.58 1.34)">'+outline(cloud,3.1)+'</g>',
    react:atom, 'react-native':atom, sql:db,sqlite:db,mysql:db,'vector-databases':db,
    'generative-ai':path(spark,'currentColor'),
    mongodb:path('M24 0C22 7 3 24 23 42l1 6 2-1v-5C45 23 27 9 24 0ZM24 16l1 25-2-4Z','currentColor'),
    azure:path('M15 3H30L17 44H1ZM31 6l16 38H31L16 29h21Z','currentColor'),
    vuejs:path('M0 5h10l14 24L38 5h10L24 46ZM13 5h7l4 7 4-7h7L24 24Z','currentColor'),
    angular:path('M24 1 46 9 42 37 24 47 6 37 2 9ZM24 7 11 36h6l2-6h10l2 6h6ZM24 17l3 8h-6Z','currentColor'),
    'git-and-github':path('M24 0 48 24 24 48 0 24ZM17 9l4 4a4 4 0 0 0 1 7v10a4 4 0 1 0 4 0V20l5 5a4 4 0 1 0 3-3l-6-6a4 4 0 0 0-5-6l-3-3Z','currentColor'),
    bash:outline('M6 10 21 24 6 38M24 38h18',5),
    fastapi:path('M29 0 3 28h17L14 48l31-30H26Z','currentColor'),
    'data-analytics':path('M3 43V27h10v16ZM19 43V15h10v28ZM35 43V4h10v39Z','currentColor'),
    statistics:outline('M3 40h43M6 35C17 35 14 8 24 8S31 35 42 35',4),
    'computer-hardware':outline('M9 9h30v30H9ZM17 17h14v14H17ZM17 2v6m14-6v6M17 40v6m14-6v6M2 17h6m-6 14h6m32-14h6m-6 14h6',4),
    cybersecurity:outline('M24 2 43 9Q44 34 24 46Q4 35 5 9ZM15 23l7 7 12-14',4),
    'computer-vision':outline('M2 24Q24-6 46 24Q24 54 2 24Z',4)+dot(24,24,8,'currentColor'),
    'deep-learning':[8,24,40].map(y=>outline('M5 '+y+' 24 11 43 24 24 37Z',2)+dot(5,y,4,'currentColor')).join('')+dot(24,11,5,'currentColor')+dot(24,37,5,'currentColor')+dot(43,24,5,'currentColor'),
    kotlin:path('M2 2H46L24 24 46 46H2Z','currentColor'),
    'node-js':outline('M24 2 44 13V35L24 46 4 35V13Z',3)+'<text x="24" y="31" text-anchor="middle" font-family="Arial" font-size="19" font-weight="bold" fill="currentColor">JS</text>',
    'c-sharp':path('M24 1 45 13V35L24 47 3 35V13Z','currentColor')+'<text x="24" y="31" text-anchor="middle" font-family="Arial" font-size="20" font-weight="bold" fill="var(--cut)">C#</text>',
    c:path('M24 1 45 13V35L24 47 3 35V13Z','currentColor')+'<text x="24" y="35" text-anchor="middle" font-family="Arial" font-size="31" font-weight="bold" fill="var(--cut)">C</text>',
    cpp:path('M24 1 45 13V35L24 47 3 35V13Z','currentColor')+'<text x="24" y="30" text-anchor="middle" font-family="Arial" font-size="18" font-weight="bold" fill="var(--cut)">C++</text>',
    ruby:path('M2 25 14 7 35 2 46 13 39 41 13 44ZM5 25l9 14 2-12ZM16 41l19-2-16-11ZM20 25l17 13 6-24ZM6 22l10 2 13-17-14 3ZM21 21l20-9-6-7Z','currentColor'),
    r:'<ellipse cx="22" cy="20" rx="21" ry="14" stroke="currentColor" stroke-width="5" fill="none"/><text x="16" y="43" font-family="Arial" font-size="36" font-weight="bold" fill="currentColor">R</text>',
    numpy:path('M3 16 23 26v21L3 36ZM26 26 45 16V36L26 47ZM4 13l9-5 9 5-9 5ZM16 7l8-5 9 5-8 5ZM16 20l8-5 9 5-8 5ZM27 13l9-5 9 5-9 5Z','currentColor'),
    pandas:path('M4 11h6v26H4ZM15 1h6v11h-6ZM15 15h6v5h-6ZM15 23h6v14h-6ZM27 11h6v14h-6ZM27 28h6v5h-6ZM27 36h6v11h-6ZM38 11h6v26h-6Z','currentColor'),
    'agentic-ai':outline('M6 15H42V41H6ZM24 6v9M1 24v8M47 24v8',4)+dot(24,5,4,'currentColor')+dot(17,27,3.2,'currentColor')+dot(31,27,3.2,'currentColor'),
    rust:dot(24,24,20,'none').replace('fill="none"','fill="none" stroke="currentColor" stroke-width="5" stroke-dasharray="4 1.25"')+'<text x="24" y="34" text-anchor="middle" font-family="serif" font-weight="bold" font-size="30" fill="currentColor">R</text>',
    aws:outline('M2 29Q23 44 44 26M34 25l11-1-3 10',3.4)+path('M3 22 8 10h3l5 12h-3l-1-3H7l-1 3ZM10 13l-2 4h3ZM16 10h3l2 8 2-8h3l2 8 2-8h3l-4 12h-3l-2-8-2 8h-3ZM45 11v3Q36 10 38 14C52 17 44 26 35 21v-3Q44 22 42 18C28 14 37 7 45 11Z','currentColor')
  };
  const shortNames={'machine-learning':'scikit-learn','backend-development':'Backend','ai-engineering':'AI','google-cloud-platform':'Cloud','git-and-github':'Git','computer-hardware':'Hardware','computer-vision':'Vision','retrieval-augmented-generation':'RAG','large-language-models':'LLMs','api-engineering':'APIs','vector-databases':'Vector DBs','data-analytics':'Analytics','prompt-engineering':'Prompts'};
  const monograms={
    javascript:'JS',typescript:'TS',html:'</>',css:'#',go:'Go',
    linux:'>_',swift:'S',php:'php',
    django:'dj', 'api-engineering':'{}',mathematics:'∑', 'large-language-models':'Aa',
    'retrieval-augmented-generation':'R+', 'nextjs':'N', mlops:'ML',
    'prompt-engineering':'>_',json:'{}',xml:'< >', 'vibe-coding':'✦'
  };
  const colors={kotlin:'#7b32ce',c:blue,cpp:blue,r:blue,'c-sharp':'#6c30a3',postgresql:blue,pytorch:'#f44a08','google-cloud-platform':blue,react:'#007fab','react-native':'#007fab',mongodb:green,azure:'#006dcc',vuejs:green,angular:red,'git-and-github':'#ef4c22',fastapi:'#00846d',typescript:'#006cca',ruby:red,sql:blue,django:green,swift:'#ef5013',numpy:blue,css:blue,html:'#eb491d'};
  const start=['python','java','postgresql','pytorch','tensorflow','machine-learning','ai-engineering','backend-development','devops','google-cloud-platform'];
  const pool=Object.keys({...marks,...monograms}).filter(key=>catalog.has(key));
  const pick=items=>items[Math.floor(Math.random()*items.length)];
  const tiles=[];
  const measure=document.createElement('canvas').getContext('2d');
  function face(tile,key){
    const [, ,w,h,cx,mh,size,safe]=tile.layout;
    const name=shortNames[key]||catalog.get(key).name;
    let mark=marks[key]||'<text x="24" y="38" fill="currentColor" text-anchor="middle" font-family="Arial,sans-serif" font-weight="900" font-size="'+(monograms[key].length>2?29:41)+'" letter-spacing="-2">'+monograms[key].replaceAll('<','&lt;')+'</text>';
    if([1,6,8].includes(tile.i)){
      const background=[null,red,null,null,null,null,blue,null,'#151517'][tile.i];
      if(key==='postgresql')mark=mark.replaceAll(paper,background);
      if(key==='python'||key==='machine-learning')mark=mark.replaceAll('#0060b6',paper).replaceAll('#0080be',paper).replaceAll('#fff',background);
    }
    const el=document.createElement('div');
    el.className='face';
    el.style.setProperty('--cut',({1:red,4:'#ffc300',6:blue,8:'#151517'})[tile.i]||paper);
    measure.font='bold '+size+'px DM, Arial';
    const fontSize=size*Math.min(1,safe/measure.measureText(name).width);
    el.style.setProperty('--size',fontSize/8.34+'cqw');
    el.style.setProperty('--cx',cx/w*100+'%');
    if(key==='devops'||key==='google-cloud-platform'){
      mark='<g transform="translate(24 24) scale('+Math.min(1,(safe-8)/(mh*1.85))+') translate(-24 -24)">'+mark+'</g>';
    }
    el.style.setProperty('--icon-height',mh/h*100+'%');
    if(![1,4,6,8].includes(tile.i))el.style.setProperty('--mark',colors[key]||'#17171a');
    el.innerHTML='<svg aria-hidden="true" viewBox="0 0 48 48" fill-rule="evenodd">'+mark+'</svg><span></span>';
    el.lastChild.textContent=name;
    return el;
  }
  function bind(tile,key){
    tile.key=key;
    tile.button.dataset.subject=key;
    tile.button.setAttribute('aria-label','Open '+(shortNames[key]||catalog.get(key).name));
  }
  slots.forEach((layout,i)=>{
    const [x,y,w,h,,,,,pattern]=layout;
    const button=document.createElement('button');
    button.className='tile';
    button.style.cssText='left:'+x/8.34+'%;top:'+y/4.64+'%;width:'+w/8.34+'%;height:'+h/4.64+'%';
    button.innerHTML='<svg class="pattern" aria-hidden="true" viewBox="0 0 '+w+' '+h+'" preserveAspectRatio="none">'+pattern+'</svg><div class="reel" aria-hidden="true"></div>';
    const tile={i,layout,button,reel:button.lastChild};
    bind(tile,start[i]);
    tile.reel.append(face(tile,tile.key));
    button.onclick=()=>{
      if(tile.animation)tile.animation.finish();
      openTile(tile.incoming||tile.key);
    };
    tiles.push(tile);
    board.append(button);
  });
  const reduce=matchMedia('(prefers-reduced-motion: reduce)');
  const motion=document.getElementById('motion');
  let paused=reduce.matches,visible=true,timer,recent=[],last=[],bag=[];
  function slide(tile){
    const used=new Set(tiles.flatMap(t=>[t.key,t.incoming]));
    const available=pool.filter(k=>!used.has(k)&&!recent.includes(k)&&
      (tile.layout[7]>=120||(shortNames[k]||catalog.get(k).name).length<=9));
    const key=pick(available);
    if(!key)return;
    recent=[key,...recent].slice(0,Math.min(20,pool.length-14));
    tile.incoming=key;
    const incoming=face(tile,key);
    const dir=Math.random()<.5?1:-1;
    incoming.style.top=dir*100+'%';
    tile.reel.append(incoming);
    function finish(){
      tile.reel.replaceChildren(incoming);
      incoming.style.top='0';
      tile.animation?.cancel();
      tile.animation=null;
      tile.incoming=null;
      bind(tile,key);
    }
    if(reduce.matches||!tile.reel.animate){finish();return}
    tile.animation=tile.reel.animate([{transform:'translateY(0)'},{transform:'translateY('+(-100*dir)+'%)'}],
      {duration:660,easing:'cubic-bezier(.57,0,.16,1)',fill:'forwards'});
    tile.animation.onfinish=finish;
  }
  function change(manual=false){
    if(tiles.some(t=>t.incoming))return;
    const available=tiles.filter(t=>!last.includes(t)&&!t.button.matches(':hover,:focus-visible'));
    const count=!manual&&Math.random()<.36?2:1;
    last=[];
    for(let i=0;i<count;i++){
      let choices=bag.filter(t=>available.includes(t)&&!last.includes(t));
      if(!choices.length){bag=tiles.slice();choices=bag.filter(t=>available.includes(t)&&!last.includes(t))}
      if(!choices.length)break;
      const tile=pick(choices);
      bag.splice(bag.indexOf(tile),1);
      last.push(tile);slide(tile);
    }
  }
  function schedule(delay=3000+Math.random()*2000){
    clearTimeout(timer);
    if(paused||!visible||document.hidden||document.querySelector('dialog').open)return;
    timer=setTimeout(()=>{change();schedule()},delay);
  }
  function setPaused(value){
    paused=value;
    const label=paused?'Play tiles':'Pause tiles';
    motion.setAttribute('aria-label',label);
    motion.title=label;
    motion.firstChild.firstChild.setAttribute('href',paused?'#play':'#hold');
    schedule(paused?0:400);
  }
  motion.onclick=()=>setPaused(!paused);
  document.getElementById('next').onclick=()=>{change(true);schedule()};
  reduce.addEventListener('change',()=>setPaused(reduce.matches));
  document.addEventListener('visibilitychange',()=>schedule());
  new MutationObserver(()=>schedule()).observe(document.querySelector('dialog'),{attributes:true,attributeFilter:['open']});
  new IntersectionObserver(([entry])=>{
    if(visible!==entry.isIntersecting){visible=entry.isIntersecting;schedule()}
  }).observe(board);
  setPaused(paused);
  schedule(2600);
})();
