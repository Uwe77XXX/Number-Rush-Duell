/* Separate multiplayer beta. Host coordinates the original game engine. */
let qualPrecision=false, shopParallel=false;
let net=null, peer=null, link=null, seat=0, room='', pending=null, serial=0, activeJob=0;
const original={home,hand,capitalReady,qualTurn,skill,shopReady,role,weapon,animate,checkpoint,endGame};
function send(m){if(!link?.open)throw Error('Keine Verbindung');link.send(m)}
function waiting(msg='Warte auf Mitspieler …'){show('DUEL · WARTEN',`<div class="panel"><h2>${esc(msg)}</h2></div>`+B('exit','Spiel verlassen'));on('exit',home)}
function disconnect(){if(!net)return;clearInterval(timer);net=null;show('VERBINDUNG GETRENNT','<p>Die Sitzung wurde beendet. Bitte ein neues Spiel starten.</p>'+B('go','Hauptmenü'));on('go',home)}
home=function(){net=null;pending=null;shopParallel=false;qualPrecision=false;try{peer?.destroy()}catch{}peer=null;link=null;original.home();R.insertAdjacentHTML('beforeend',B('online','📱 Multiplayer · 2 Handys',true));on('online',lobby)};
function lobby(){show('NUMBER RUSH DUEL','<p>Beide Handys öffnen dieselbe App. Internet für den Verbindungsaufbau erforderlich.</p><input id="room" maxlength="6" placeholder="6-stelliger Spielcode" inputmode="numeric">'+B('host','Spiel erstellen',true)+B('join','Spiel beitreten',true)+B('back','Zurück'));on('back',home);on('host',()=>connectRoom(true));on('join',()=>connectRoom(false))}
function connectRoom(host){room=host?String(rnd(100000,999999)):$('room').value.trim();if(!/^\d{6}$/.test(room))return alert('Bitte sechs Ziffern eingeben.');if(!window.Peer)return alert('Verbindungsbibliothek nicht geladen. Internet prüfen.');seat=host?0:1;net={host};waiting(host?'Spielcode: '+room:'Verbinde …');peer=host?new Peer('number-rush-duel-v12-'+room):new Peer();peer.on('error',e=>{if(net)disconnect()});peer.on('open',()=>{if(!host)attach(peer.connect('number-rush-duel-v12-'+room,{reliable:true}))});peer.on('connection',c=>{if(link)c.close();else attach(c)});}
function attach(c){link=c;c.on('open',()=>profile());c.on('data',receive);c.on('close',disconnect);c.on('error',disconnect)}
function profile(){let q={n:'',a:seat,v:0};function draw(){show('DEIN CHARAKTER',`<input id="nm" maxlength="24" placeholder="Name" value="${esc(q.n)}"><div class="grid">${names.map((n,j)=>`<button data-j="${j}" class="${q.a===j?'sel':''}">${art(j,80)}${n}</button>`).join('')}</div>`+(seat===0?'<label><input id="fast" type="checkbox"> Schnellspiel</label>':'')+B('go','Bereit',true));$('nm').oninput=()=>q.n=$('nm').value;bind(j=>{q.a=j;draw()});on('go',()=>{if(seat===0)net.fast=$('fast').checked;net.me=q;send({type:'profile',q});waiting();maybeStart()})}draw()}
function maybeStart(){if(!net?.host||!net.me||!net.other)return;S={fast:net.fast,P:[net.me,net.other].map((q,i)=>player(q.n||'Spieler '+(i+1),q.a,q.v)),count:2,p:0,round:0,last:-1,pairs:{},history:[],settings:{...settings},lastSupply:0};beginSupply(true)}
function receive(m){if(!net||!m||typeof m!=='object')return;if(m.type==='notice'){waiting(m.msg)}else if(m.type==='profile'){net.other=m.q;maybeStart()}else if(m.type==='job'&&!net.host){S=m.state;activeJob=m.id;runJob(m.kind,m.arg)}else if(m.type==='ready'&&net.host&&pending?.id===m.id){pending.ready[1]=true;startBoth()}else if(m.type==='start'&&!net.host&&activeJob===m.id){launchJob()}else if(m.type==='done'&&net.host&&pending?.id===m.id){pending.results[1]=m.value;complete()}else if(m.type==='state'&&net.host&&pending?.id===m.id){let cb=pending.cb;pending=null;S=m.state;cb()}else if(m.type==='animation'&&!net.host){S=m.state;original.animate(m.x,S.P[S.A],S.P[S.D],()=>{send({type:'animDone',id:m.id});waiting()});}else if(m.type==='animDone'&&net.host&&pending?.id===m.id){pending.results[1]=true;complete()}else if(m.type==='end'&&!net.host){S=m.state;original.endGame()}}
function complete(){if(!pending||pending.results[0]===undefined||pending.results[1]===undefined)return;let p=pending;pending=null;p.cb(p.results)}
function both(kind,arg,cb){let id=++serial;pending={id,results:[],ready:[],cb};send({type:'job',id,kind,arg,state:S});activeJob=id;runJob(kind,arg)}
function done(v){if(net.host){pending.results[0]=v;waiting();complete()}else{send({type:'done',id:activeJob,value:v});waiting()}}
let launchJob=null;
function startBoth(){if(pending?.ready?.[0]&&pending.ready[1]){send({type:'start',id:pending.id});launchJob()}}
function jobReady(){waiting('Bereit – warte auf Mitspieler');if(net.host){pending.ready[0]=true;startBoth()}else send({type:'ready',id:activeJob})}
function runJob(kind,arg){if(kind==='tie'){show('UNENTSCHIEDEN!', '<p>Gleichstand – das Minispiel wird wiederholt.</p>'+B('go','Wiederholen',true));on('go',()=>done(true));return}if(kind==='shop'){shopParallel=true;S.p=S.queue.indexOf(seat);original.shopReady();return}if(kind==='capital'){launchJob=()=>{show('KAPITALJAGD','<div class="panel big" id="capitalCount">3</div>');let t=performance.now();lastCount=null;timer=setInterval(()=>{let e=performance.now()-t;if(e>=3300){clearInterval(timer);localCapital(arg);return}let n=e>=3000?'LOS!':String(3-Math.floor(e/1000));$('capitalCount').textContent=n;countCue(n)},40)};show('KAPITALJAGD','<p>Beide spielen parallel.</p>'+B('go','Bereit',true));on('go',jobReady)}else if(kind==='mini'){qualPrecision=!!arg.qual;let g=arg.games?arg.games[seat]:arg[seat];launchJob=()=>countdown(g,s=>result(g,s,()=>{qualPrecision=false;done(s)}));show('MINISPIEL',`<h2>${G[g]}</h2><img class="preview" src="${previewImages[g]}"><p>${instructions[g]}</p><p>${miniRules[g]}</p>`+B('go','Bereit',true));on('go',jobReady)}else if(kind==='turn'){({shop:original.shopReady,role:original.role,weapon:original.weapon}[arg.phase])(arg.t)}}
function localCapital(d){let score=0,start=performance.now(),last=0;show('KAPITALJAGD',`<div class="row"><div class="panel big" id="time">${d}</div><div class="panel big" id="score">0</div></div><div id="cells" style="display:grid;grid-template-columns:repeat(10,1fr);gap:3px"></div>`);function fill(){$('cells').innerHTML=Array.from({length:60},()=>`<button style="padding:0;height:39px;font-size:12px">${rnd(-15,20)}</button>`).join('');$('cells').querySelectorAll('button').forEach(b=>b.onclick=()=>{cue(+b.textContent>=0?'capitalGood':'capitalBad');score+=+b.textContent;b.disabled=true;b.textContent='';$('score').textContent=score})}fill();timer=setInterval(()=>{let e=(performance.now()-start)/1000;$('time').textContent=Math.max(0,Math.ceil(d-e));if(e>=d){clearInterval(timer);cue('end');show('KAPITAL',`<h2>${score} Punkte</h2>`+B('go','Weiter',true));on('go',()=>done(score))}else if(Math.floor(e/3)!==last){last=Math.floor(e/3);fill()}},30)}
capitalReady=function(){if(!net)return original.capitalReady();if(!net.host)return;both('capital',S.initial?30:S.settings.duration,rs=>{rs.forEach((v,i)=>S.P[i].money+=v);S.p=0;shopReady()})};
qualTurn=function(){if(!net)return original.qualTurn();if(!net.host)return;S.qg=8;both('mini',{games:[8,8],qual:true},rs=>{S.qs=rs;S.q=2;if(rs[0]===rs[1]){both('tie',null,()=>qualTurn());return}original.qualTurn()})};
function returnState(){send({type:'state',id:activeJob,state:S});waiting()}
function turn(phase,t,who,fn){if(!net)return fn();if(!net.host)return returnState();if(who===0){send({type:'notice',msg:t==='w'?'Du wirst angegriffen! Warte, bis der Gegner seine Gegenstände gewählt hat.':'Warte, bis der Verteidiger seine Gegenstände gewählt hat.'});return fn()}let id=++serial;pending={id,cb:()=>({shop:shopReady,role:role,weapon:weapon,skill:skill,qual:qualTurn}[S.netNext.phase])(S.netNext.t)};send({type:'job',id,kind:'turn',arg:{phase,t},state:S});waiting(t==='w'?'Du wirst angegriffen! Warte, bis der Gegner seine Gegenstände gewählt hat.':'Warte, bis der Verteidiger seine Gegenstände gewählt hat.')}
shopReady=function(){if(!net)return original.shopReady();if(shopParallel){shopParallel=false;done({player:S.P[seat],phase:S.shopPhase[seat]});return}if(!net.host)return;both('shop',null,rs=>{rs.forEach((v,i)=>{S.P[i]=v.player;S.shopPhase[i]=v.phase});S.p=S.queue.length;original.shopReady()})};
function duelIntel(t){
 let p=S.pre[t],enemyIndex=t==='w'?S.D:S.A;
 if(p.items.includes(31)){
  let inv=S.intelInventory?.[enemyIndex]||S.P[enemyIndex].inv;
  let q=I.map((x,j)=>j).filter(j=>inv[j]>0&&['w','d'].includes(I[j].t)&&I[j].c>0);
  p.orb=q.length?pick(q):null;
  p.notes.push(p.orb===null?'🔮 Keine kaufbare Waffe oder Verteidigung gefunden':'🔮 Inventar: '+I[p.orb].n);
 }
}
function showDuelIntel(t,next){
 let p=S.pre[t],cards=[];
 if(p.items.includes(31))cards.push({title:'🔮 GLASKUGEL',tool:31,j:p.orb,msg:p.orb==null?'Der Gegner besaß zu Beginn des Duells keine kaufbare Waffe oder Verteidigung.':'Dein Gegner besitzt zu Beginn des Duells:'});
 if(t==='d'&&p.items.includes(29)){
  let blocked=S.pre.w.items.includes(30),j=blocked?null:S.C.w?.j;
  cards.push({title:blocked?'💨 TELESKOP BLOCKIERT':'🔭 TELESKOP',tool:29,j,msg:blocked?'Dein Gegner hat ein Räuchermännchen eingesetzt. Seine Waffe bleibt geheim.':j==null?'Keine Waffeninformation verfügbar.':'Dein Gegner greift an mit:'});
 }
 let i=0;
 function draw(){if(i>=cards.length)return next();let c=cards[i],x=c.j==null?null:I[c.j];
 show(c.title,roleBanner(t)+`<div class="panel" style="text-align:center;animation:intelReveal .45s ease-out"><div style="font-size:64px">${I[c.tool].e}</div><h2>${esc(c.msg)}</h2>${x?`<div class="panel"><div style="font-size:64px">${x.e}</div><h2>${esc(x.n)}</h2><p>${range(x)}</p><p>${esc(effect(x))}</p></div>`:''}<small>Nur für dich · ${i+1}/${cards.length}</small></div><style>@keyframes intelReveal{from{opacity:0;transform:scale(.9)}to{opacity:1;transform:scale(1)}}</style>`+B('go','Weiter',true));
 itemSound(I[c.tool]);on('go',()=>{i++;draw()});}
 draw();
}
role=function(t){if(!net)return original.role(t);if(!net.host){S.netNext={phase:'role',t};return returnState()}turn('role',t,t==='w'?S.A:S.D,()=>original.role(t))};
weapon=function(t){if(!net)return original.weapon(t);if(!net.host){S.netNext={phase:'weapon',t};return returnState()}turn('weapon',t,t==='w'?S.A:S.D,()=>original.weapon(t))};
skill=function(t){if(!net)return original.skill(t);if(!net.host){S.netNext={phase:'skill',t};return returnState()}let gs=[];gs[S.A]=S.gp.w;gs[S.D]=S.gp.d;both('mini',gs,rs=>{for(let k of ['w','d'])S.C[k].pct=S.pre[k].items.includes(32)?100:rs[k==='w'?S.A:S.D];reveal()})};
checkpoint=function(w){if(!net)original.checkpoint(w)};
animate=function(x,a,d,next,animated=true,test=false){if(!net||test)return original.animate(x,a,d,next,animated,test);let id=++serial;pending={id,results:[],cb:next};send({type:'animation',id,x,state:S});original.animate(x,a,d,()=>{pending.results[0]=true;waiting();complete()},animated,test)};
endGame=function(){if(net?.host)send({type:'end',state:S});original.endGame()};
