const $=id=>document.getElementById(id);
const DE={
h1:'Ein SMP, in dem jede Kraft einen Haken hat.',
intro:'PactSMP ist ein Plugin für Paper-Server. Jeder startet mit einem Pakt aus einer Kraft und einem Nachteil. Besiegst du jemanden, stiehlst du seinen, samt Nachteil.',
cta:'Pakte ausprobieren',cta2:'Zum Discord',
demoH:'Besieg jemanden und schau, was du bekommst',
demoP:'Jeder Kill stiehlt einen zufälligen Pakt. Drei kannst du haben, und jeder bringt seinen Nachteil mit.',
mineH:'Deine Pakte',foeH:'Besiege einen Spieler',elseH:'Oder das hier',lava:'In die Leere fallen',again:'Neu starten',
note:'Vereinfachte Demo. Im Spiel kannst du denselben Spieler nur alle 30 Minuten bestehlen.',
buildH:'Woran wir bauen',
p1s:'Im Test, für Paper 1.21.11',p1t:'Ein Survival-Server, auf dem der stärkste Spieler auch die meisten Schwächen hat.',
l1:'Vier Pakte: Glut, Schatten, Gier und Wind',l2:'Scoreboard und Pakt-Symbole in der Tab-Liste',l3:'Pakt-Limit und Wartezeit in der Config einstellbar',l4:'Funktioniert mit deinem Rechte-Plugin',
p2s:'Geplant',p2:'Mehr Pakte',p2t:'Neue Kräfte mit neuen Nachteilen. Die besten Ideen kommen aus dem Discord.',
joinH:'Welcher Pakt fehlt noch?',
joinP:'Schreib uns deine Idee auf Discord: eine starke Kraft und ein fairer Nachteil. Dort erfährst du auch zuerst, wenn der Download bereit ist.',
join1:'Zum Discord',join2:'Heapdumb auf GitHub',
foot:'Heapdumb. Kein offizielles Minecraft-Produkt. Nicht von Mojang oder Microsoft genehmigt oder mit ihnen verbunden.'};
const keyed=[...document.querySelectorAll('[data-k]')],EN={};
for(const e of keyed)EN[e.dataset.k]=e.textContent;

const MAX=3;
const pacts={
ember:{sym:'☄',col:'#FFAA00',en:['Ember','Fire and lava can\'t hurt you, your hits ignite','Water and rain hurt you'],de:['Glut','Feuer und Lava schaden dir nicht, deine Schläge zünden an','Wasser und Regen tun dir weh']},
shadow:{sym:'☽',col:'#A98BFF',en:['Shadow','Invisible at night while sneaking','Two hearts less during the day'],de:['Schatten','Nachts beim Schleichen unsichtbar','Tagsüber zwei Herzen weniger']},
greed:{sym:'⛏',col:'#FFFF55',en:['Greed','Ores drop twice as much','You get hungry twice as fast'],de:['Gier','Erze geben doppelt so viel','Du wirst doppelt so schnell hungrig']},
wind:{sym:'☁',col:'#55FFFF',en:['Wind','Faster, and no fall damage','Attacks deal 25% more damage to you'],de:['Wind','Schneller und kein Fallschaden','Angriffe machen dir 25% mehr Schaden']}};
const say={
en:{pacts:'ᴘᴀᴄᴛs',stats:'sᴛᴀᴛs',free:'Free',kills:'Kills',deaths:'Deaths',you:'You',
first:p=>['You sealed the pact ',p,'.'],stole:(f,p)=>['You stole ',p,' from '+f+'!'],full:f=>['You defeated '+f+'. You already have three pacts, so you steal nothing.'],same:f=>['You defeated '+f+', but you already have that pact.'],lost:p=>['You lost the pact ',p,'.'],last:()=>['You died. Your last pact always stays.']},
de:{pacts:'ᴘᴀᴋᴛᴇ',stats:'sᴛᴀᴛɪsᴛɪᴋ',free:'Frei',kills:'Kills',deaths:'Tode',you:'Du',
first:p=>['Du hast den Pakt ',p,' geschlossen.'],stole:(f,p)=>['Du hast '+f+' den Pakt ',p,' gestohlen!'],full:f=>['Du hast '+f+' besiegt. Mit drei Pakten stiehlst du aber nichts mehr.'],same:f=>['Du hast '+f+' besiegt, hast diesen Pakt aber schon.'],lost:p=>['Du hast den Pakt ',p,' verloren.'],last:()=>['Du bist gestorben. Dein letzter Pakt bleibt dir immer.']}};
let lang='en',state;
const pick=a=>a[Math.floor(Math.random()*a.length)];
const el=(tag,text,col,cls)=>{const e=document.createElement(tag);if(text)e.textContent=text;if(col)e.style.color=col;if(cls)e.className=cls;return e};
const label=id=>pacts[id].sym+'\uFE0E '+pacts[id][lang][0];

function reset(){
  state={mine:['ember'],foes:{Alex:'shadow',Steve:'greed',Mia:'wind',Tom:'ember'},done:[],kills:0,deaths:0,log:[['first','ember']]};
  draw();
}
function defeat(foe){
  const id=state.foes[foe];
  state.kills++;state.done.push(foe);
  if(state.mine.length>=MAX)state.log.push(['full',foe]);
  else if(state.mine.includes(id))state.log.push(['same',foe]);
  else{
    state.mine.push(id);
    state.foes[foe]=pick(Object.keys(pacts).filter(p=>p!==id));
    state.log.push(['stole',foe,id]);
  }
  draw();
}
function die(){
  state.deaths++;
  if(state.mine.length>1){const id=pick(state.mine);state.mine=state.mine.filter(p=>p!==id);state.log.push(['lost',id])}
  else state.log.push(['last']);
  draw();
}
function draw(){
  const w=say[lang];
  $('mine').replaceChildren(...state.mine.map(id=>{
    const li=el('li'),[,up,down]=pacts[id][lang];
    li.append(el('strong',label(id),pacts[id].col),el('span',up,'','up'),el('span',down,'','down'));
    return li;
  }));
  $('foes').replaceChildren(...Object.entries(state.foes).map(([foe,id])=>{
    const b=el('button');b.type='button';b.disabled=state.done.includes(foe);
    b.append(foe+' ',el('span',label(id),pacts[id].col));
    b.onclick=()=>{defeat(foe);($('foes').querySelector('button:not(:disabled)')||$('again')).focus()};
    return b;
  }));
  const row=(left,right,col,rcol)=>{const d=el('div');d.append(el('span',left,col),el('span',right,rcol));return d};
  const title=el('b');title.append(el('span','Pact','#FF6A45'),el('span','SMP','#FFC83D'));
  const head=(a,b)=>{const d=row(a,b);d.className='head';d.lastChild.style.color='#fff';return d};
  $('board').replaceChildren(title,el('div'),head(w.pacts,state.mine.length+'/'+MAX),
    ...state.mine.map(id=>row(' '+label(id),'',pacts[id].col)),
    ...Array.from({length:MAX-state.mine.length},()=>row(' ○ '+w.free,'','#B9B9C6')),
    el('div'),head(w.stats,''),row(' '+w.kills,state.kills+'','#E4E4EE','#7BE37B'),row(' '+w.deaths,state.deaths+'','#E4E4EE','#FF8A8A'));
  $('chat').replaceChildren(...state.log.slice(-4).map(([kind,a,b])=>{
    const id=b||(pacts[a]?a:null),p=id&&el('span',label(id),pacts[id].col);
    const d=el('div');d.append(...(kind==='stole'?w.stole(a,p):kind==='first'||kind==='lost'?w[kind](p):w[kind](a)));
    return d;
  }));
}
function setLang(l){
  lang=l;
  document.documentElement.lang=l;
  const t=l==='de'?DE:EN;
  for(const e of keyed)e.textContent=t[e.dataset.k];
  $('lang').setAttribute('aria-checked',l==='en');
  draw();
}
$('lang').onclick=()=>{
  const l=lang==='de'?'en':'de';
  setLang(l);
  try{localStorage.setItem('lang',l)}catch{}
};
$('fall-death').onclick=die;
$('again').onclick=reset;

const fall=$('fall');
fall.onanimationend=()=>fall.classList.remove('go');
fall.onclick=()=>fall.classList.add('go');
const pupils=document.querySelectorAll('.pupil'),pile=document.querySelector('.pile');
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)addEventListener('pointermove',e=>{
  const r=pile.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height*.6,d=Math.hypot(x,y)||1;
  pupils.forEach((p,i)=>{const k=i?-5:6;p.style.transform=`translate(${x/d*k}px,${y/d*k}px)`});
},{passive:true});

reset();
let first=(navigator.language||'en').startsWith('de')?'de':'en';
try{const s=localStorage.getItem('lang');if(s==='de'||s==='en')first=s}catch{}
setLang(first);
