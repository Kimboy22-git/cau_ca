/* Lõi: tiện ích, trạng thái, lưu game, âm thanh, thời gian, chỉ số tổng hợp */
const TAU=Math.PI*2, clamp=(v,a,b)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t, rnd=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a),
 ri=(a,b)=>Math.floor(rnd(a,b+1)), pick=a=>a[Math.floor(Math.random()*a.length)], dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y), $=s=>document.querySelector(s);
const angDiff=(a,b)=>{let d=(b-a)%TAU;if(d>Math.PI)d-=TAU;if(d<-Math.PI)d+=TAU;return d};
const fmt=n=>{n=Math.round(n);return n>=1e7?(n/1e6).toFixed(1).replace('.',',')+' tr':n.toLocaleString('vi-VN')};
const fkg=k=>k>=1000?(k/1000).toFixed(2).replace('.',',')+' tấn':(k<1?Math.round(k*1000)+' g':k.toFixed(1).replace('.',',')+' kg');
const fcm=c=>c>=200?(c/100).toFixed(1).replace('.',',')+' m':Math.round(c)+' cm';
const wpick=(arr,w)=>{let s=0;for(const a of arr)s+=w(a);let r=Math.random()*s;for(const a of arr){r-=w(a);if(r<=0)return a}return arr[arr.length-1]};
const REDUCE=typeof matchMedia!=='undefined'&&matchMedia('(prefers-reduced-motion:reduce)').matches;

let S=null;
const VERSION=1, KEY='ocean_tycoon_';
function newState(){return{
 v:VERSION,money:60,xp:0,lv:1,day:1,t:6.2,wx:'clear',wxT:7,boats:[0],boat:0,rod:0,line:0,up:{engine:0,tank:0,hull:0,radar:0,hold:0,harpoon:0},
 fuel:42,hp:60,bait:{worm:15},baitSel:'worm',cargo:[],ware:[],res:{},relic:[],maps:[],voucher:0,
 dex:{},regs:[1,0,0,0,0,0,0,0],eco:[100,100,100,100,100,100,100,100],
 mk:{cat:{},hist:{},sat:{}},news:[],orders:[],rep:{rest:0,trader:0,coll:0,exo:0,lab:0},fame:0,
 q:0,qb:{},qsay:false,side:{},ach:{},stats:{},best:{},bosses:{},
 crew:[],hired:[],fleet:[],port:{shop:0,pier:0,ware:0,aqua:0},tank:[],loc:{at:'port',reg:0},buff:{},
 set:{mus:.5,sfx:.8,shake:!REDUCE},tut:{},played:0,ended:false,saved:0,oid:1};}

/* ---------- lưu game ---------- */
const mem={};
const store={get(k){try{const v=localStorage.getItem(KEY+k);return v===null?mem[k]||null:v}catch(e){return mem[k]||null}},
 set(k,v){mem[k]=v;try{localStorage.setItem(KEY+k,v);return true}catch(e){return false}},del(k){delete mem[k];try{localStorage.removeItem(KEY+k)}catch(e){}}};
function save(slot='auto'){if(!S)return false;S.saved=Date.now();return store.set(slot,JSON.stringify(S))}
function parseSave(txt){try{const o=JSON.parse(txt);if(!o||typeof o!=='object'||typeof o.money!=='number'||!Array.isArray(o.cargo))return null;
  const n=newState();for(const k in n)if(o[k]===undefined||o[k]===null&&n[k]!==null)o[k]=n[k];else if(typeof n[k]==='object'&&!Array.isArray(n[k]))o[k]=Object.assign({},n[k],o[k]);
  const ok=l=>(Array.isArray(l)?l:[]).filter(f=>f&&FISH[f.id]&&isFinite(f.kg)&&isFinite(f.s));o.cargo=ok(o.cargo);o.ware=ok(o.ware);o.tank=ok(o.tank);
  o.orders=o.orders.filter(q=>q&&CLIENT[q.g]);if(!BOATS[o.boat])o.boat=0;if(!BAIT[o.baitSel])o.baitSel='worm';return o}catch(e){return null}}
function loadSlot(slot='auto'){const t=store.get(slot);return t?parseSave(t):null}
const exportSave=()=>btoa(unescape(encodeURIComponent(JSON.stringify(S))));
const importSave=t=>{try{return parseSave(decodeURIComponent(escape(atob(t.trim()))))}catch(e){return null}};

/* ---------- chỉ số ---------- */
const has=r=>S.relic.includes(r), crew=c=>S.crew.includes(c), stat=k=>S.stats[k]||0, addStat=(k,n=1)=>{S.stats[k]=(S.stats[k]||0)+n};
const boat=()=>BOATS[S.boat];
const V={
 power:()=>RODS[S.rod].pow*(crew('ti')?1.15:1)*(has('rang')?1.1:1),
 str:()=>LINES[S.line].str*(has('xucTu')?1.15:1), wear:()=>LINES[S.line].wear,
 ctl:()=>RODS[S.rod].ctl,
 luck:()=>RODS[S.rod].luck+(crew('boi')?.35:0)+(has('guong')?.15:0)+(has('timBien')?.5:0)+(S.buff.luck>0?.6:0)+Math.max(0,(S.eco[S.loc.reg]-85)/100),
 speed:()=>boat().spd*(1+.07*S.up.engine)*(crew('nam')?1.15:1)*(S.buff.speed>0?1.25:1),
 fuelMax:()=>Math.round(boat().fuel*(1+.15*S.up.tank)), hpMax:()=>Math.round(boat().hp*(1+.18*S.up.hull)),
 fuelUse:()=>(crew('nam')?.75:1)*(has('laban')?.8:1),
 armor:()=>(1-boat().storm*.6)*(1-.05*S.up.hull)*(has('vayRong')?.75:1),
 cap:()=>boat().cap+[0,4,8,13,19,26,35][S.up.hold],
 decay:()=>[1,.8,.6,.4,.25,.1,0][S.up.hold]*(crew('lan')?.5:1),
 wareCap:()=>10+20*S.port.ware, aquaCap:()=>S.port.aqua*4, orderCap:()=>3+S.port.pier, fleetCap:()=>1+S.port.pier,
 sell:()=>(1+.06*S.port.shop)*(has('tuong')?1.1:1),
 xp:()=>has('dongt')?1.2:1, dmg:()=>(1+.35*S.up.harpoon)*(crew('ha')?1.5:1),
 crewMax:()=>boat().crew, reach:r=>clamp(.86+.14*(S.line-r),.42,1),
 dist:r=>Math.round(REG[r].dist*V.fuelUse()),
};
const slotsOf=f=>f.kg>=1500?5:f.kg>=250?3:f.kg>=40?2:1, usedCargo=()=>S.cargo.reduce((a,f)=>a+slotsOf(f),0), usedWare=()=>S.ware.reduce((a,f)=>a+slotsOf(f),0);
const xpNeed=l=>Math.round(45*Math.pow(l,1.62)+25);
const absH=()=>S.day*24+S.t;
const fresh=f=>clamp(1-(f.age||0)*.012,.4,1);
function gainXp(n){n=Math.round(n*V.xp());S.xp+=n;let up=0;while(S.xp>=xpNeed(S.lv)){S.xp-=xpNeed(S.lv);S.lv++;up++}
 if(up){S.hp=V.hpMax();sfx('level');UI.banner('Lên cấp '+S.lv,levelNote(S.lv),'#ffd23f')}UI.dirty=true;return n}
function levelNote(l){const r=REG.find(r=>r.lv===l);return r?'Đủ cấp để tới '+r.n:'Thân tàu được sửa đầy. Biển đang nể bạn hơn.'}
function gainMoney(n,earn=true){n=Math.round(n);S.money+=n;if(n>0&&earn)addStat('earned',n);if(n>0)UI.coin(n);UI.dirty=true}
const pay=n=>{n=Math.round(n);if(S.money<n){sfx('no');UI.toast('Thiếu '+fmt(n-S.money)+' xu','bad');return false}S.money-=n;addStat('spent',n);UI.dirty=true;return true};
const addRes=(r,n)=>{S.res[r]=(S.res[r]||0)+n;if(n>0)addStat('r_'+r,n)};
const addBait=(b,n)=>{S.bait[b]=(S.bait[b]||0)+n};
function rewardList(r){const o=[];if(r.m)o.push(fmt(r.m)+' xu');if(r.bait)o.push(r.bait[1]+' '+BAIT[r.bait[0]].n);if(r.res)o.push(r.res[1]+' '+RES[r.res[0]][0]);if(r.map)o.push('Bản đồ kho báu');if(r.up)o.push('Radar cấp 1');if(r.port)o.push('Thủy cung cấp 1');if(r.fame)o.push(r.fame+' danh tiếng');return o}
function giveReward(r){if(r.m)gainMoney(r.m);if(r.bait)addBait(...r.bait);if(r.res)addRes(...r.res);if(r.map)addMap();if(r.up&&S.up[r.up]<1)S.up[r.up]=1;else if(r.up)gainMoney(300);if(r.port&&S.port[r.port]<1)S.port[r.port]=1;if(r.fame)S.fame+=r.fame}
function addMap(reg){const open=REG.filter(r=>S.regs[r.id]&&boat().sea>=r.sea);reg=reg??pick(open).id;S.maps.push({reg,x:rnd(.15,.85),y:rnd(.15,.85)})}

/* ---------- thời gian & thời tiết ---------- */
const HSEC=20; // 1 giờ trong game = 20 giây thật
const isNight=(t=S.t)=>t>=19||t<5;
function timeTag(t=S.t){return t>=5&&t<7.5?'dawn':t>=7.5&&t<17?'day':t>=17&&t<19?'dusk':'night'}
const timeName={dawn:'Bình minh',day:'Ban ngày',dusk:'Hoàng hôn',night:'Đêm'};
function timeOk(c,t=S.t){if(!c)return true;const g=timeTag(t);return c==='twi'?g==='dawn'||g==='dusk':c==='mid'?t>=23||t<2:c===g}
function wxOk(c){return !c||c===S.wx||(c==='rain'&&S.wx==='storm')}
function advance(h,atSea=true){ // h giờ
 S.t+=h;if(atSea){const d=V.decay()*h;if(d)for(const f of S.cargo)f.age=(f.age||0)+d}
 S.wxT-=h;if(S.wxT<=0)rollWeather();
 while(S.t>=24){S.t-=24;S.day++;newDay()}
}
function rollWeather(force){const r=REG[S.loc.reg];const e=Object.entries(r.wx);S.wx=force||wpick(e,x=>x[1])[0];S.wxT=rnd(4,9);UI.dirty=true}

/* ---------- âm thanh tổng hợp ---------- */
let AC=null,mainG,musG,sfxG,noiseBuf,seaG;
function audioInit(){if(AC){if(AC.state==='suspended')AC.resume().catch(()=>{});return}
 try{AC=new (window.AudioContext||window.webkitAudioContext)();mainG=AC.createGain();mainG.connect(AC.destination);musG=AC.createGain();musG.connect(mainG);sfxG=AC.createGain();sfxG.connect(mainG);
 noiseBuf=AC.createBuffer(1,AC.sampleRate*2,AC.sampleRate);const d=noiseBuf.getChannelData(0);let b=0;for(let i=0;i<d.length;i++){b=b*.97+(Math.random()*2-1)*.03;d[i]=b*6}
 const n=AC.createBufferSource();n.buffer=noiseBuf;n.loop=true;const f=AC.createBiquadFilter();f.type='lowpass';f.frequency.value=600;seaG=AC.createGain();seaG.gain.value=.12;const l=AC.createOscillator(),lg=AC.createGain();l.frequency.value=.13;lg.gain.value=.06;l.connect(lg);lg.connect(seaG.gain);l.start();n.connect(f);f.connect(seaG);seaG.connect(sfxG);n.start();
 applyVol();setInterval(musicTick,250)}catch(e){AC=null}}
function applyVol(){if(!AC)return;const s=S?S.set:{mus:.5,sfx:.8};musG.gain.value=s.mus*.5;sfxG.gain.value=s.sfx*.7}
function tone(f,t0,dur,type='sine',v=.2,to,out=sfxG){if(!AC)return;const o=AC.createOscillator(),g=AC.createGain(),t=AC.currentTime+t0;o.type=type;o.frequency.setValueAtTime(f,t);if(to)o.frequency.exponentialRampToValueAtTime(Math.max(20,to),t+dur);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.012);g.gain.exponentialRampToValueAtTime(.0008,t+dur);o.connect(g);g.connect(out);o.start(t);o.stop(t+dur+.05)}
function noise(t0,dur,v=.3,fq=1200,to){if(!AC)return;const n=AC.createBufferSource(),g=AC.createGain(),f=AC.createBiquadFilter(),t=AC.currentTime+t0;n.buffer=noiseBuf;f.type='bandpass';f.Q.value=.7;f.frequency.setValueAtTime(fq,t);if(to)f.frequency.exponentialRampToValueAtTime(to,t+dur);g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);n.connect(f);f.connect(g);g.connect(sfxG);n.start(t,rnd(1));n.stop(t+dur+.05)}
const SFX={click(){tone(620,0,.07,'triangle',.12,820)},no(){tone(200,0,.16,'square',.07,130)},splash(){noise(0,.5,.9,900,300);noise(.06,.3,.5,2200)},plop(){tone(420,0,.12,'sine',.25,140);noise(0,.15,.3,1500)},
 nib(){tone(900,0,.05,'sine',.12)},bite(){tone(520,0,.1,'square',.14,980);tone(780,.09,.16,'square',.14,1300)},perfect(){[784,988,1175,1568].forEach((f,i)=>tone(f,i*.055,.2,'triangle',.16))},hit(){noise(0,.25,1,300,90);tone(110,0,.22,'square',.16,50)},
 coin(){tone(988,0,.07,'square',.07);tone(1319,.07,.22,'square',.07)},catch(){[523,659,784,1047].forEach((f,i)=>tone(f,i*.08,.28,'triangle',.18))},rare(){[523,659,784,1047,1319,1568].forEach((f,i)=>{tone(f,i*.09,.5,'triangle',.17);tone(f*1.5,i*.09,.4,'sine',.07)})},
 legend(){[392,523,659,784,1047,1319,1568,2093].forEach((f,i)=>{tone(f,i*.12,.9,'triangle',.17);tone(f/2,i*.12,.9,'sawtooth',.04)})},level(){[523,784,1047,1568].forEach((f,i)=>tone(f,i*.1,.4,'square',.07))},snap(){tone(1400,0,.09,'sawtooth',.2,160);noise(0,.12,.6,3000)},
 ping(){tone(1180,0,.9,'sine',.17,1100);tone(1180,.35,.7,'sine',.06,1100)},shoot(){noise(0,.16,.7,1800,400);tone(300,0,.13,'square',.1,90)},thunder(){noise(0,1.5,1.2,180,60)},upgrade(){tone(300,0,.08,'square',.1);tone(300,.12,.08,'square',.1);[659,880,1319].forEach((f,i)=>tone(f,.28+i*.08,.35,'triangle',.18))},
 roar(){tone(130,0,1.2,'sawtooth',.22,45);noise(0,1.1,.9,250,80)},pick(){tone(700,0,.07,'triangle',.16,1050);tone(1050,.07,.12,'triangle',.13)},reel(){tone(rnd(1500,1800),0,.02,'square',.022)},creak(){tone(rnd(200,260),0,.08,'sawtooth',.05,rnd(300,380))},horn(){tone(147,0,.8,'sawtooth',.09);tone(185,0,.8,'sawtooth',.07)},gull(){tone(1300,0,.16,'sine',.05,900);tone(1250,.22,.18,'sine',.05,850)}};
const sfx=n=>{if(AC&&SFX[n])try{SFX[n]()}catch(e){}};
let musT=0,musMode='port';
const SCALE={port:[261.6,293.7,329.6,392,440],sea:[220,261.6,293.7,329.6,392],night:[196,233.1,261.6,293.7,349.2],deep:[146.8,174.6,185,220,233.1],boss:[110,116.5,146.8,155.6,164.8]};
function musicTick(){if(!AC||AC.state!=='running'||document.hidden||!S||S.set.mus<=0)return;musT++;const sc=SCALE[musMode]||SCALE.sea,b=musMode==='boss';
 if(b){if(musT%2===0)tone(musT%8<4?55:58,0,.3,'sawtooth',.16,undefined,musG);if(musT%3===0)tone(pick(sc)*2,0,.25,'square',.05,undefined,musG);return}
 if(musT%2===0&&Math.random()<.5)tone(pick(sc)*(Math.random()<.35?2:1),0,1.7,'triangle',.11,undefined,musG);
 if(musT%16===0){const r=pick([0,2,3]);tone(sc[r]/2,0,4.6,'sine',.17,undefined,musG);tone(sc[(r+2)%5],.05,4,'sine',.07,undefined,musG)}}
