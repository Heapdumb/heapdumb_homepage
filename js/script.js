// Gemeinsam für alle Seiten: Sprache, Projektliste und der Haufen
const $=id=>document.getElementById(id);

// Deutsche Texte. Die englischen stehen direkt im HTML.
const DE={
navProjects:'Projekte',
h1:'Plugins für deinen Minecraft-Server.',
intro:'Wir bauen Plugins für Paper-Server. Gerade entsteht PactSMP, ein SMP, in dem jede Kraft einen Haken hat.',
cta:'Projekte ansehen',cta2:'Zum Discord',
demoP:'So funktioniert PactSMP: Jeder Kill stiehlt einen zufälligen Pakt. Drei kannst du haben, und jeder bringt seinen Nachteil mit.',
buildH:'Projekte',all:'Alle Projekte',
projectsH:'Projekte',projectsP:'Alles, woran wir arbeiten und was du schon benutzen kannst.',
ideaH:'Dir fehlt ein Plugin?',ideaP:'Schreib uns auf Discord, was dein Server braucht. Vielleicht steht es bald hier.',
demoH:'Besieg jemanden und schau, was du bekommst',
mineH:'Deine Pakte',foeH:'Besiege einen Spieler',elseH:'Oder das hier',lava:'In die Leere fallen',again:'Neu starten',
note:'Vereinfachte Demo. Im Spiel kannst du denselben Spieler nur alle 30 Minuten bestehlen.',
joinH:'Welcher Pakt fehlt noch?',
joinP:'Schreib uns deine Idee auf Discord: eine starke Kraft und ein fairer Nachteil. Dort erfährst du auch zuerst, wenn der Download bereit ist.',
join1:'Zum Discord',join2:'Heapdumb auf GitHub',
foot:'Heapdumb. Kein offizielles Minecraft-Produkt. Nicht von Mojang oder Microsoft genehmigt oder mit ihnen verbunden.'
};
const STATUS={
released:{de:'Fertig',en:'Released'},
testing:{de:'Im Test',en:'In testing'},
development:{de:'In Arbeit',en:'In development'},
planned:{de:'Geplant',en:'Planned'},
paused:{de:'Pausiert',en:'Paused'}};

let lang='en';
const listeners=[];
const onLanguage=run=>{listeners.push(run);run()};
const translate=text=>typeof text==='string'?text:text?.[lang]??text?.en??text?.de??'';

// ---------- Projekte aus projects.js ----------
function projectCard(project){
  const make=(tag,text,cls)=>{const e=document.createElement(tag);if(text)e.textContent=text;if(cls)e.className=cls;return e};
  const card=make('article','','job '+(project.color??'grey')),about=make('div','','about');
  const status=translate(STATUS[project.status]??project.status);
  about.append(make('span',[status,project.versions].filter(Boolean).join(', '),'state'),make('h3',translate(project.name)),make('p',translate(project.text)));
  if(project.links?.length){
    const row=make('div','','row');
    project.links.forEach((link,i)=>{const a=make('a',translate(link.text),i?'btn line':'btn');a.href=link.url;row.append(a)});
    about.append(row);
  }
  card.append(about);
  if(project.features?.length){
    const list=make('ul');
    list.append(...project.features.map(f=>make('li',translate(f))));
    card.append(list);
  }
  return card;
}
const projectList=$('projects');
if(projectList)onLanguage(()=>{
  // data-max begrenzt die Anzahl, z. B. auf der Startseite
  const all=typeof PROJECTS==='undefined'?[]:PROJECTS;
  if(!all.length)console.error('Keine Projekte gefunden. Ist in js/projects.js ein Komma oder eine Klammer falsch?');
  projectList.replaceChildren(...all.slice(0,Number(projectList.dataset.max)||all.length).map(projectCard));
});

// ---------- Sprache ----------
const keyed=[...document.querySelectorAll('[data-k]')],EN={};
for(const e of keyed)EN[e.dataset.k]=e.textContent;

function setLang(l){
  lang=l;
  document.documentElement.lang=l;
  const t=l==='de'?DE:EN;
  for(const e of keyed)e.textContent=t[e.dataset.k]??EN[e.dataset.k];
  $('lang').setAttribute('aria-checked',l==='en');
  listeners.forEach(run=>run());
}
$('lang').onclick=()=>{
  const l=lang==='de'?'en':'de';
  setLang(l);
  try{localStorage.setItem('lang',l)}catch{}
};

// ---------- Der Haufen: Block fällt, Augen folgen der Maus ----------
if($('fall')){
const fall=$('fall');
fall.onanimationend=()=>fall.classList.remove('go');
fall.onclick=()=>fall.classList.add('go');
const pupils=document.querySelectorAll('.pupil'),pile=document.querySelector('.pile');
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)addEventListener('pointermove',e=>{
  const r=pile.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height*.6,d=Math.hypot(x,y)||1;
  pupils.forEach((p,i)=>{const k=i?-5:6;p.style.transform=`translate(${x/d*k}px,${y/d*k}px)`});
},{passive:true});
}

let first=(navigator.language||'en').startsWith('de')?'de':'en';
try{const s=localStorage.getItem('lang');if(s==='de'||s==='en')first=s}catch{}
setLang(first);
