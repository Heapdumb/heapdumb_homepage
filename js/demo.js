// Die spielbare Pakt-Demo auf der Startseite
{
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
let state;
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
$('fall-death').onclick=die;
$('again').onclick=reset;
reset();
onLanguage(draw);
}
