import { isMuted, toggleMuted, unlockAudio, playBell, playSwipe, playSnap, playCoin, playQuill, playWater, playWind, playOmen, playEnding } from './sound.js';

const KEY = 'dry-sea-state-v1';
const STATS = ['Water', 'Coin', 'Crew', 'Standing', 'Wonder'];
const MAX_DECISIONS = 36;
const STOPS = [
  { id: 'rim', name: 'Rim Camp', x: 8, y: 76, emblem: '☼', costs: { salt: 3 } },
  { id: 'salt', name: 'Salt Pans', x: 24, y: 55, emblem: '◇', costs: { well: 2 } },
  { id: 'well', name: 'Old Shore Well', x: 39, y: 72, emblem: '◉', costs: { cliff: 3, caravan: 2 } },
  { id: 'cliff', name: 'Cliff Ruins', x: 54, y: 38, emblem: '⌂', costs: { pillars: 4 } },
  { id: 'caravan', name: 'Caravanserai', x: 54, y: 83, emblem: '⌑', costs: { pillars: 2 } },
  { id: 'pillars', name: 'Drowned Pillars', x: 69, y: 58, emblem: 'Ⅱ', costs: { rival: 3 } },
  { id: 'rival', name: 'Rival Camp', x: 81, y: 36, emblem: '♧', costs: { harbour: 2 } },
  { id: 'harbour', name: 'Dry Harbour', x: 84, y: 78, emblem: '⚓', costs: { glass: 3 } },
  { id: 'glass', name: 'Glass Flats', x: 94, y: 56, emblem: '✧', costs: { gate: 2 } },
  { id: 'gate', name: 'Far Gate', x: 95, y: 17, emblem: '⊙', costs: {} },
];
const DETAILS = [
  'At the rim, the old coast is a shelf of pale stone above a basin that holds no water. Your camels carry felt, tea, brass bowls, and a sealed letter whose wax bears a blue eye. The caravan master says the letter is addressed to a harbour that vanished before his grandfather was born. At dusk, wind combs the exposed seabed into long parallel ridges, like writing too large for any page.',
  'The salt pans shine with a false horizon. Underfoot, the crust breaks into thin plates and exposes dark mud with reed impressions still pressed into it. A survey stake leans toward the old sea’s centre, though no hand has touched it in years. Your people disagree about whether the marks are tracks, cracks, or a map made by water retreating in a hurry. The camels refuse one white corridor.',
  'The well stands in a ring of fitted stones, each carved with a different tide height. Its water tastes faintly of copper, but the rope comes back wet and cold. A small clay cup rests on the coping with a name scratched into its base: Nura. No one in the caravan admits to knowing it. Beyond the well, the route divides between broken heights and a low road where old inns once served sailors.',
  'The cliff path climbs through rooms cut into ochre rock. Their door lintels carry painted fish, each with a human eye. A weathered tablet records tolls in a script your interpreter can almost read; the final line is newer, cut deep and left unfinished. From this height, the sea basin looks like a bowl turned inside out. Something in the ruin answers the wind with a note like a distant kettle.',
  'The caravanserai is roofless, but its courtyard still shelters a spring-fed trough. A merchant’s counting board lies beside the drain, its grooves rubbed smooth by generations of coins. Someone has recently set a fresh loaf there beneath a cloth. The nearest tracks point toward the pillars, then stop as if their maker stepped into air. Your tired crew would gladly sleep here, though the place feels occupied by patient attention.',
  'The drowned pillars rise from the salt like the ribs of a buried colonnade. Their shadows fall west at noon, against the sun. Between them, a line of blue glass beads winds down into a dry channel. The interpreter calls the structure a harbour gate; your oldest driver insists it was a lighthouse. When the caravan passes, the beads turn one by one toward your sealed letter.',
  'The rival camp has planted its banners beside a cracked cistern. Captain Sayeed offers tea and an exact account of his water, but his map marks the far gate in the wrong place. He claims the letter belongs to his grandmother’s house. Several of your people have family among his hired guides. His offer could preserve both caravans, or leave yours carrying another person’s debt.',
  'The dry harbour’s mooring rings are set in a cliff face twenty feet above the basin floor. Salt has polished their iron smooth. In a warehouse, you find a ship’s manifest naming a vessel that sailed inland on a day when the sea was already gone. Its cargo is listed as one passenger, no provisions, destination: the blue eye. The manifest bears the same seal as your letter.',
  'The glass flats ring under hoof as if the basin were a vast, thin bell. Heat makes mirages of waves, and each shimmer briefly shows a shore with green trees. Your caravan has become quieter; even the camels seem to listen between steps. A narrow line of black stones crosses the plain toward the gate. The letter’s wax is warm now, though the evening air has turned cold.',
  'The far gate is a freestanding arch cut from dark saltstone, with no wall on either side. Its inner face is polished like a mirror clouded by breath. Beyond it lies only the basin, yet the blue eye seal has begun to bead with fresh water. Your people wait behind you for a decision they can live with. The old sea may be a memory, a trick, or a promise asking to be carried carefully.',
];
const LEFT = ['Spend time to read the ground', 'Share the scarce water fairly', 'Keep the old promise', 'Trade openly with strangers', 'Follow the quiet evidence', 'Let the crew decide together'];
const RIGHT = ['Move quickly before dusk', 'Keep the reserve for the march', 'Break the seal and learn more', 'Demand a clear price first', 'Trust the practical account', 'Take the risk alone'];
const WHY = [
  'The basin does not reward speed by itself. A caravan survives through small acts of attention: a repaired strap, a measured cup, a guide permitted to speak before the route is chosen. Your decision settled the day’s balance, but each gain has a cost carried by someone. At night, the salt wind erased the footprints behind you and left the next mile clean, bright, and waiting.',
  'By the time the light thinned, the camels had settled and the cook fires were low. The choice travelled farther than the words spoken over it: people remembered who was believed, what was spent, and which promise was kept. In the basin, memory behaves like water in a sealed jar; it can remain invisible for a long while, then appear at the exact moment someone needs it.',
  'The old coast gave no answer in a human voice. It offered instead a changed shadow, a length of rope pulled taut, and the faint mineral smell of rain on stone. Your caravan made room for uncertainty without surrendering the day to it. That is a kind of knowledge too. The route ahead is still difficult, but your companions now know what sort of difficulty you are willing to share.',
];
const CARD_BANK = STOPS.slice(1).flatMap(stop => Array.from({length: 4}, (_, i) => makeCard(stop, i)));
const DELAYED_ONLY = Array.from({length: 8}, (_, i) => ({ id: `return-${i+1}`, prose: `A remembered choice from the road returns to the caravan. ${WHY[i % WHY.length]}` }));
const clamp = n => Math.max(0, Math.min(100, n));
const fresh = () => ({ phase: 'map', stop: 'rim', trail: ['rim'], stats: Object.fromEntries(STATS.map(k => [k, 50])), day: 1, cardsAtStop: 0, decisions: 0, flags: {}, ledger: [], queue: [], current: null, reason: '', outcome: null, ending: null, turn: 0 });
function load() { try { const s = JSON.parse(localStorage.getItem(KEY)); if (s && s.stats && STOPS.some(x => x.id === s.stop)) return s; } catch {} return fresh(); }
const el = (tag, cls, text) => { const n = document.createElement(tag); if (cls) n.className = cls; if (text !== undefined) n.textContent = text; return n; };
function makeCard(stop, n) {
  const detail = DETAILS[STOPS.findIndex(s => s.id === stop.id)];
  const prose = detail;
  const choices = {
    salt: ['Mark the stake and test the crust', 'Leave the stake and follow firm ground'], well: ['Draw a measured cup for each', 'Save the cold water for the road'],
    cliff: ['Read the toll tablet together', 'Keep moving before the light fades'], caravan: ['Share the fresh bread fairly', 'Pay for shelter and a guide'],
    pillars: ['Follow the blue beads below', 'Use the pillars to sight the route'], rival: ['Offer a shared water account', 'Demand the letter’s ownership proof'],
    harbour: ['Study the manifest carefully', 'Trade the manifest for supplies'], glass: ['Follow the black stones slowly', 'Press on while the mirage holds'],
    gate: ['Carry the promise through', 'Let the letter speak for itself'],
  }[stop.id] || [LEFT[n % LEFT.length], RIGHT[n % RIGHT.length]];
  return { id: `${stop.id}-${n}`, title: ['A mark in the salt', 'The measure of a cup', 'A voice at the fire', 'What the map omits'][n % 4], prose, left: choices[0], right: choices[1] };
}
function save(s) { localStorage.setItem(KEY, JSON.stringify(s)); }
export function mountDrySea(root) {
 let state = load(), modal = '', confirmRestart = false;
 const persist = () => save(state);
 const play = fn => { unlockAudio(); fn(); };
 const showEnding = (cause, title, why) => { state.phase = 'end'; state.ending = { cause, title, why }; persist(); playEnding(cause === 'arrival'); render(); };
 const collapse = () => {
   if (state.stats.Water <= 0) showEnding('thirst', 'The White Silence', 'Water reached zero before shade or shelter. The caravan could not bargain with thirst.');
   else if (state.stats.Crew <= 0) showEnding('mutiny', 'The Empty Road', 'Crew reached zero; no one remained to lead the animals through the last miles.');
   else if (state.stats.Coin <= 0) showEnding('stranded', 'The Unpaid Guide', 'Coin reached zero, and the last guide left with the final pack animal.');
 };
 const go = id => { const stop = STOPS.find(s => s.id === state.stop); const cost = stop.costs[id]; state.stats.Water = clamp(state.stats.Water - cost); state.day += cost; state.stop = id; state.trail.push(id); state.cardsAtStop = 0; if (state.stats.Water === 0) { collapse(); } else state.phase = 'card'; state.current = 0; const due=state.queue.find(q=>q.due<=state.turn); const remembered=due&&DELAYED_ONLY.find(c=>c.id===due.cardId); state.reason=due?`Because of your decision on ${due.stop}: ${due.reason}`:''; state.delayedText=remembered?.prose||''; if(due)state.queue.splice(state.queue.indexOf(due),1); persist(); play(playWater); play(playWind); play(playBell); if(due)play(playOmen); render(); };
 const choose = side => {
   if (state.phase !== 'card') return;
   const idx = state.current || 0, stop = STOPS.find(s => s.id === state.stop), card = makeCard(stop, idx);
   if (idx === 1 && side === 'left' && state.stats.Standing < 60) return;
   let delta = side === 'left' ? { Water: -1, Standing: idx === 0 ? 5 : 4, Wonder: 2 } : { Coin: 3, Crew: 2 };
   if (idx === 1 && side === 'left') delta = { ...delta, Standing: 6 };
   if (idx === 3 && side === 'left') delta = { Water: -1, Standing: 4, Wonder: 2, Crew: -8 };
   if (idx === 3 && side === 'right') delta = { Coin: -20, Crew: 2 };
   state.lastDeltas = {};
   for (const [k,v] of Object.entries(delta)) { const before = state.stats[k]; state.stats[k] = clamp(before + v); state.lastDeltas[k] = state.stats[k] - before; }
   if (idx === 0 && side === 'left' && !state.flags.promise) { state.flags.promise = true; state.ledger.push({ who: 'Nura', what: 'You will carry the blue eye letter to the far gate.', when: `Day ${state.day}` }); play(playQuill); }
   if (delta.Coin > 0) play(playCoin);
   if (idx === 2 && side === 'right') { state.queue.push({ cardId: DELAYED_ONLY[(STOPS.indexOf(stop)+idx)%DELAYED_ONLY.length].id, stop: state.stop, due: state.turn + 3, reason: `you chose to ${card.right.toLowerCase()} at ${stop.name}` }); }
   state.outcome = `${WHY[(idx + STOPS.indexOf(stop)) % WHY.length]} The consequence is now part of the caravan’s shared account, carried in the same careful way as water and provisions.`;
   state.phase = 'result'; state.cardsAtStop++; state.decisions++; state.turn++; persist(); render();
 };
 const continueResult = () => {
   state.outcome = null;
   if (state.stats.Water <= 0 || state.stats.Crew <= 0 || state.stats.Coin <= 0) { collapse(); }
   else if (state.stop === 'gate' && state.cardsAtStop >= 5) {
     const w = state.stats.Wonder, standing = state.stats.Standing;
     const title = state.flags.promise && w > 60 ? 'The Sea Remembered' : standing > 65 ? 'A Harbour Made of Witnesses' : state.stats.Coin > 65 ? 'The Measured Return' : w < 35 ? 'The Practical Crossing' : 'The Blue Eye Opens';
     showEnding('arrival', title, `You arrived with Water ${state.stats.Water}, Crew ${state.stats.Crew}, Standing ${standing}, and Wonder ${w}; ${state.flags.promise ? 'Nura’s promise remained in your Chronicle' : 'you travelled without binding the letter to an oath'}.`);
   } else if (state.cardsAtStop >= 5) { state.phase = 'map'; state.current = null; state.reason = ''; state.delayedText = ''; persist(); render(); }
   else { state.phase = 'card'; state.current = state.cardsAtStop; const due = state.queue.find(q => q.due <= state.turn); if (due) { const remembered = DELAYED_ONLY.find(c => c.id === due.cardId); state.reason = `Because of your decision on ${due.stop}: ${due.reason}`; state.delayedText = remembered?.prose || ''; if(remembered)play(playOmen); state.queue.splice(state.queue.indexOf(due),1); } else { state.reason = ''; state.delayedText = ''; } persist(); render(); }
 };
 const travelChoice = (id, cost) => { const b = el('button', 'route-choice'); b.type='button'; b.textContent = `${STOPS.find(s=>s.id===id).name} · ${cost} ${cost===1?'day':'days'}${cost>2?' · no well':''}`; b.addEventListener('click',()=>go(id)); return b; };
 const renderMap = () => {
   const section=el('section','map-screen'); const head=el('div','map-title'); head.append(el('span','eyebrow','The basin · day '+state.day),el('h1','','A sea with no water')); section.append(head);
   const layout=el('div','map-layout'); const map=el('div','route-map'); map.setAttribute('role','img'); map.setAttribute('aria-label','Engraved route map of ten caravan stops');
   map.innerHTML='<svg class="map-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M8 76 24 55 39 72 54 38 69 58 81 36 84 78 94 56 95 17M39 72 54 83 69 58"/></svg>';
   for(const stop of STOPS){ const reachable=Object.hasOwn(STOPS.find(s=>s.id===state.stop).costs,stop.id), visited=state.trail.includes(stop.id); const mark=el('button',`map-stop${reachable?' reachable':''}${visited?' visited':''}${stop.id===state.stop?' current':''}`,stop.emblem); mark.type='button'; mark.style.left=stop.x+'%';mark.style.top=stop.y+'%'; mark.setAttribute('aria-label',`${stop.name}${reachable?`, reachable, ${STOPS.find(s=>s.id===state.stop).costs[stop.id]} days`:''}`); if(reachable) mark.addEventListener('click',()=>go(stop.id)); else mark.disabled=true; const label=el('span','stop-label',stop.name); mark.append(label);map.append(mark); }
   layout.append(map); const side=el('aside','map-notes'); const current=STOPS.find(s=>s.id===state.stop); side.append(el('p','eyebrow','Your position'),el('h2','',current.name)); side.append(el('p','opening-copy','In 1887, your caravan leaves the last green rim and enters the bed of a vanished inland sea. Salt shines where waves once turned, and the old coast road descends into a country that no living pilot has crossed in full. You carry tea, felt, brass, spare leather, and a letter sealed with a blue eye. Its addressee is a harbour erased from every recent chart. Your interpreter says the name is older than the empire; your caravan master says names are cheaper than water.\n\nAt dawn the basin is quiet enough to hear the pack bells settle into rhythm. By noon, the horizon will have moved without the land moving at all. The map before you is copied from a sailor’s memory, a tax tablet, and a child’s drawing found inside a salt jar. Their routes disagree. Your people do not. They need a measured pace, a fair share, and a reason to believe the far gate is more than a story. Each leg costs days and water. Choose a marked stop to begin; the next choice will belong to the whole caravan. You have ten places to cross and a handful of decisions at each one, enough time for a rumour to change hands and a stranger to become necessary. The distant ruins are not merely scenery: they are evidence of an older coast, a larger trade, and perhaps a deliberate silence. Keep the people fed before you ask them to follow a mystery. If the letter is only a merchant’s joke, you will still have crossed a country no modern chart can explain. If it is true, the gate may ask what you promised on the way.')); side.append(el('p','route-caption','Reachable legs'),...Object.entries(current.costs).map(([id,cost])=>travelChoice(id,cost))); layout.append(side);section.append(layout);return section;
 };
 const renderCard = () => {
   const idx=state.current||0,stop=STOPS.find(s=>s.id===state.stop),card=CARD_BANK.find(c=>c.id===`${stop.id}-${idx}`)||makeCard(stop,idx),wrap=el('section','scene-wrap');
   if(state.reason)wrap.append(el('p','delay-note',state.reason));
   const scene=el('article','scene-card');scene.innerHTML='<svg class="scene-emblem" viewBox="0 0 48 48" aria-hidden="true"><circle cx="24" cy="24" r="17"/><path d="M24 7v34M7 24h34M14 14l20 20M34 14 14 34"/><circle cx="24" cy="24" r="5"/></svg>';scene.append(el('span','eyebrow',`${stop.name} · decision ${state.decisions+1} of ${MAX_DECISIONS}`),el('h1','',card.title));const chronicleLine=state.flags.promise?' Nura’s promise is written in your Chronicle; the letter will be carried to the far gate.':'';scene.append(el('p','scene-prose',card.prose+' The caravan keeps this account beside every route mark.'+chronicleLine));if(state.delayedText)scene.append(el('p','delay-note',state.delayedText));
   let x=0, down=false;
   scene.addEventListener('pointerdown',e=>{ if(e.target.closest('button'))return;down=true;x=e.clientX;scene.setPointerCapture(e.pointerId);scene.classList.add('dragging');play(()=>{}); });
   scene.addEventListener('pointermove',e=>{if(!down)return;const d=e.clientX-x;scene.style.transform=`translateX(${d*.32}px) rotate(${d*.025}deg)`;scene.dataset.direction=d<0?'left':'right';});
   scene.addEventListener('pointerup',e=>{if(!down)return;down=false;const d=e.clientX-x;scene.classList.remove('dragging');scene.style.transform='';if(Math.abs(d)>70){play(playSwipe);choose(d<0?'left':'right');}else {scene.dataset.direction='';play(playSnap);} });
   const controls=el('div','scene-choices');
   for(const [side,label] of [['left',card.left],['right',card.right]]){const b=el('button',`choice ${side}`);b.type='button';b.append(el('b','',side==='left'?'← Swipe left':'Swipe right →'),el('span','',label));const gated=idx===1&&side==='left'&&state.stats.Standing<60;if(gated){b.disabled=true;b.append(el('small','','Needs Standing 60'));}b.addEventListener('click',()=>{if(!b.disabled){play(playSwipe);choose(side);}});controls.append(b);}
   wrap.append(scene,controls);return wrap;
 };
 const renderResult=()=>{const r=el('section','result-card');r.append(el('span','eyebrow',`Result · ${state.decisions} decisions`),el('h1','',`At ${STOPS.find(s=>s.id===state.stop).name}`),el('p','result-prose',state.outcome));const ds=el('div','delta-list');for(const [k,v]of Object.entries(state.lastDeltas||{}))ds.append(el('span','delta-pill',`${k} ${v>0?'+':''}${v}`));r.append(ds);if(state.ledger.length&&state.decisions===1)r.append(el('p','ledger-note','Chronicle · Nura: You will carry the blue eye letter to the far gate.'));if(state.queue.length&&state.turn===3)r.append(el('p','ledger-note','Delayed consequence queued · the choice will return later.'));const b=el('button','primary-btn','Continue');b.type='button';b.addEventListener('click',continueResult);r.append(b);return r;};
 const renderEnd=()=>{const e=el('section','ending-card');e.append(el('span','eyebrow',state.ending.cause==='arrival'?'Arrival':'Collapse'),el('h1','',state.ending.title),el('p','ending-why',`Why you got this ending: ${state.ending.why}`));const again=el('button','primary-btn','Play Again');again.type='button';again.addEventListener('click',restart);e.append(again);return e;};
  const renderModal=()=>{if(!modal)return null;const shade=el('div','dry-modal-back');const box=el('section','dry-modal');box.setAttribute('role','dialog');box.setAttribute('aria-modal','true');const close=el('button','modal-close','×');close.type='button';close.onclick=()=>{modal='';render();};box.append(close,el('h2','',modal==='chronicle'?'Caravan Chronicle':modal==='how'?'How to Play':'Caravan Menu'));
   if(modal==='chronicle'){if(!state.ledger.length)box.append(el('p','','No oath is written yet. Your promises and slights will be recorded here.'));for(const item of state.ledger)box.append(el('p','ledger-note',`${item.when} · ${item.who} · ${item.what}`));}
   else if(modal==='how')box.append(el('p','','Choose a reachable stop on the map; its listed day cost is paid in Water. At a scene, swipe left or right, tap a choice, or use the arrow keys. Short swipes snap back. Continue after each result. Water, Coin, Crew, Standing, and Wonder stay between 0 and 100. Chronicle records promises; delayed consequences return later.'));
   else {const add=(label,fn)=>{const b=el('button','hud-btn',label);b.type='button';b.onclick=fn;box.append(b);};add('Resume',()=>{modal='';render();});add(`Sound ${isMuted()?'off':'on'}`,()=>{toggleMuted();render();});add('How to Play',()=>{modal='how';render();});add(confirmRestart?'Confirm Restart':'Restart',()=>confirmRestart?restart():(confirmRestart=true,render()));const a=el('a','hud-btn','Back to Library');a.href='./index.html';box.append(a);}
   shade.append(box);return shade;};
 const render=()=>{const header=el('div','dry-topbar');header.append(el('span','turn-pill',`Day ${state.day} · Decision ${Math.min(state.decisions,MAX_DECISIONS)}/${MAX_DECISIONS}`));const actions=el('div','hud-actions');const ch=el('button','hud-btn','Chronicle');ch.type='button';ch.onclick=()=>{modal='chronicle';render();};const menu=el('button','hud-btn','Menu');menu.type='button';menu.onclick=()=>{modal='menu';confirmRestart=false;render();};actions.append(ch,menu);header.append(actions);
   const stats=el('div','dry-stats');stats.setAttribute('aria-label','Caravan statistics');for(const key of STATS){const cell=el('div','dry-stat');cell.append(el('span','',key),el('strong','',String(state.stats[key])));stats.append(cell);}const children=[header,stats];if(state.phase==='map')children.push(renderMap());else if(state.phase==='card')children.push(renderCard());else if(state.phase==='result')children.push(renderResult());else children.push(renderEnd());if(modal)children.push(renderModal());root.replaceChildren(...children);persist(); };
 const restart=()=>{state=fresh();modal='';confirmRestart=false;persist();render();};
 window.addEventListener('keydown',e=>{if(modal){if(e.key==='Escape'){modal='';render();}return;}if(state.phase==='card'&&e.key==='ArrowLeft'){e.preventDefault();play(playSwipe);choose('left');}if(state.phase==='card'&&e.key==='ArrowRight'){e.preventDefault();play(playSwipe);choose('right');}if(state.phase==='result'&&e.key==='Enter')continueResult();});
 render();
}
const root=document.querySelector('#app');if(root&&document.body.dataset.game==='drysea')mountDrySea(root);
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}),{once:true});
