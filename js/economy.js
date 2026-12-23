/* Kinh tế: chợ, tin tức, đơn hàng, đội tàu, thủy cung, nhiệm vụ, thành tựu */
const Q_MUL=[1,1,1.25,1.6], Q_N=['','','Đẹp','Hoàn hảo'];
function makeFish(id,o={}){const sp=FISH[id];let s=o.s??Math.pow(Math.random(),1.35);if(o.big)s=Math.min(1.35,.95+rnd(.4));
 const cm=lerp(sp.cm[0],sp.cm[1],s),kg=Math.max(.01,sp.kg*Math.pow(cm/sp.cm[1],3)*rnd(.92,1.08));return{id,s:+s.toFixed(3),cm:+cm.toFixed(1),kg:+kg.toFixed(3),q:o.q||1,age:0}}
function catM(c){return S.mk.cat[c]??1} function satM(id){return S.mk.sat[id]??1}
function newsM(sp){let m=1;for(const n of S.news)if(n.sp===sp.id||n.cat===sp.cat||n.reg!==undefined&&sp.reg.includes(n.reg)&&!n.sp)m*=n.m;return m}
function baseVal(f){const sp=FISH[f.id];return sp.price*(.6+.8*f.s)*Q_MUL[f.q]}
function priceOf(f,raw){const sp=FISH[f.id];return Math.max(sp.prot?0:1,Math.round(baseVal(f)*fresh(f)*(raw?1:catM(sp.cat)*satM(sp.id)*newsM(sp)*V.sell())))}
function sellFish(list){let sum=0,n=0;for(const f of list){const sp=FISH[f.id];if(sp.prot||f.lock)continue;sum+=priceOf(f);n++;S.mk.sat[sp.id]=Math.max(.45,satM(sp.id)*(sp.rar>=3?.93:.975));
  for(const k of['cargo','ware']){const i=S[k].indexOf(f);if(i>=0)S[k].splice(i,1)}}
 if(n){addStat('sold',n);if(sum>(S.best.sale||0))S.best.sale=sum;gainMoney(sum);sfx('coin');UI.toast('Bán '+n+' con, thu '+fmt(sum)+' xu','good')}return sum}
function openSpecies(maxRar=9){return FISH_LIST.filter(f=>!f.prot&&f.rar<=maxRar&&f.reg.some(r=>S.regs[r]))}
function initMarket(){for(const c in CATS){S.mk.cat[c]=+rnd(.88,1.12).toFixed(3);S.mk.hist[c]=[1,rnd(.9,1.1),S.mk.cat[c]].map(v=>+v.toFixed(2))}}
function newDay(){
 for(const c in CATS){let v=S.mk.cat[c]??1;v+=(1-v)*.25+rnd(-.2,.2);S.mk.cat[c]=+clamp(v,.65,1.5).toFixed(3);const h=S.mk.hist[c]=S.mk.hist[c]||[];h.push(+S.mk.cat[c].toFixed(2));if(h.length>10)h.shift()}
 for(const id in S.mk.sat){S.mk.sat[id]=Math.min(1,S.mk.sat[id]+.3);if(S.mk.sat[id]>=.995)delete S.mk.sat[id]}
 for(let i=0;i<8;i++)S.eco[i]=Math.min(100,S.eco[i]+(has('binh')?12:6));
 S.news=S.news.filter(n=>--n.d>0);if(S.news.length<2&&Math.random()<.55)genNews();
 S.orders=S.orders.filter(o=>{if(o.due>absH())return true;S.rep[o.g]=Math.max(0,S.rep[o.g]-2);UI.toast('Đơn của '+CLIENT[o.g].s+' đã quá hạn','bad');return false});
 fillOrders();let rep=[];
 const wage=S.crew.reduce((a,c)=>a+CREW[c].w,0);if(wage){const p=Math.min(wage,S.money);S.money-=p;rep.push('Lương thuyền viên −'+fmt(p))}
 const tk=aquaIncome();if(tk){gainMoney(tk);rep.push('Vé thủy cung +'+fmt(tk))}
 UI.toast('Ngày '+S.day+(rep.length?': '+rep.join(', '):''),'info');
}
function genNews(){const sp=pick(openSpecies(4)),c=pick(Object.keys(CATS).filter(k=>openSpecies().some(f=>f.cat===k)));const L=[
 {cat:c,m:1.4,d:2,t:'Lễ hội ẩm thực: '+CATS[c]+' tăng giá 40%'},{cat:c,m:.7,d:2,t:'Hàng về ồ ạt: '+CATS[c]+' giảm 30%'},{sp:sp.id,m:1.9,d:2,t:sp.name+' khan hiếm, giá gần gấp đôi'},{sp:sp.id,m:1.6,d:3,t:'Đầu bếp nổi tiếng làm món '+sp.name+', giá tăng 60%'},
 {cat:c,m:1.25,d:3,t:'Tàu buôn ngoại quốc hỏi mua '+CATS[c]+' (+25%)'}];const n=pick(L);S.news.push(n);return n}

/* ---------- đơn hàng ---------- */
function genOrder(force){const mr=S.regs.lastIndexOf(1),cur=ri(Math.max(0,mr-2),mr);const inR=(a,b,r=cur)=>FISH_LIST.filter(f=>!f.prot&&f.rar>=a&&f.rar<=b&&f.reg.includes(r)&&f.rar<5);
 let g=force||pick(mr<1?['rest','trader','rest']:mr<2?['rest','trader','coll','lab']:['rest','trader','coll','lab','exo','coll']);const lvl=repLv(g),o={id:S.oid++,g,got:0};let sp;
 if(g==='rest'){sp=pick(inR(0,1));o.sp=sp.id;o.n=ri(2,4+Math.min(3,lvl));o.fresh=.75;o.k=Math.random()<.35?'rush':'norm';o.pay=sp.price*o.n*(o.k==='rush'?2.1:1.65)}
 else if(g==='trader'){const fs=inR(0,1);sp=pick(fs);o.cat=sp.cat;o.n=ri(6,10+lvl*2);o.k='bulk';const avg=fs.filter(f=>f.cat===o.cat);o.pay=avg.reduce((a,f)=>a+f.price,0)/avg.length*o.n*1.35}
 else if(g==='coll'){const l=inR(1,3);sp=pick(l);o.sp=sp.id;o.n=1;o.minS=sp.rar>2?.3:.55;o.k='rare';o.pay=sp.price*(2.5+o.minS)}
 else if(g==='lab'){const l=inR(0,2).filter(f=>f.time||f.beh!=='calm');sp=pick(l.length?l:inR(0,2));o.sp=sp.id;o.n=sp.rar>1?1:2;o.k='norm';o.pay=sp.price*o.n*1.5;o.xp=RAR[sp.rar].xp*o.n*4;o.item=['bait',pick(['algae','shrimp','squidb',mr>4?'glow':'algae']),6]}
 else{const min=mr>=6?4:3;o.rar=Math.random()<.8?3:min;o.n=1;o.k='spec';const l=FISH_LIST.filter(f=>!f.prot&&f.rar>=o.rar&&f.rar<5&&f.reg.some(r=>r<=cur&&S.regs[r]));if(!l.length)return genOrder('rest');o.pay=Math.max(...l.map(f=>f.price).sort((a,b)=>a-b).slice(0,2))*2.3;o.item=['bait','golden',2]}
 o.pay=Math.round(o.pay*(1+lvl*.05)*rnd(.95,1.12));o.rep=Math.round(3+o.n*.6+(o.rar||FISH[o.sp]?.rar||0)*3);o.due=absH()+(o.k==='rush'?ri(16,26):o.k==='bulk'?ri(60,96):ri(48,110));if(!o.item&&Math.random()<.25)o.item=['res',REG[cur].res,ri(1,3)];return o}
const repLv=g=>Math.min(10,Math.floor(Math.sqrt(S.rep[g]/8)));
function fillOrders(){let guard=0;while(S.orders.length<V.orderCap()&&guard++<20)S.orders.push(genOrder())}
const orderOk=(o,f)=>!f.lock&&!FISH[f.id].prot&&(!o.sp||f.id===o.sp)&&(!o.cat||FISH[f.id].cat===o.cat)&&(!o.rar||FISH[f.id].rar>=o.rar)&&(!o.minS||f.s>=o.minS)&&(!o.fresh||fresh(f)>=o.fresh);
const orderHave=o=>[...S.cargo,...S.ware].filter(f=>orderOk(o,f)).sort((a,b)=>baseVal(a)-baseVal(b));
function deliver(id){const o=S.orders.find(x=>x.id===id);if(!o)return false;const l=orderHave(o);if(!l.length){sfx('no');UI.toast('Chưa có cá phù hợp','bad');return false}
 for(const f of l.slice(0,o.n-o.got)){for(const k of['cargo','ware']){const i=S[k].indexOf(f);if(i>=0)S[k].splice(i,1)}o.got++}
 if(o.got>=o.n){S.orders.splice(S.orders.indexOf(o),1);addStat('orders');S.rep[o.g]+=o.rep;S.fame+=o.rep;gainMoney(o.pay);if(o.xp)gainXp(o.xp);if(o.item)o.item[0]==='bait'?addBait(o.item[1],o.item[2]):addRes(o.item[1],o.item[2]);sfx('level');UI.toast('Giao xong! +'+fmt(o.pay)+' xu, +'+o.rep+' danh tiếng','good');setTimeout(()=>{if(S){fillOrders();UI.refresh()}},600)}
 else{sfx('pick');UI.toast('Đã giao '+o.got+'/'+o.n,'info')}return true}
const rankName=()=>{let r=RANKS[0][1];for(const[a,n]of RANKS)if(S.fame>=a)r=n;return r};

/* ---------- thủy cung ---------- */
const collVal=sp=>[1,2,5,12,35,90,120][sp.rar]*(1+sp.reg[0]*.9);
function aquaIncome(){const seen=new Set();let v=0;for(const f of S.tank){const sp=FISH[f.id];v+=collVal(sp)*(.7+f.s*.6)*(seen.has(f.id)?.25:1)*9;seen.add(f.id)}return Math.round(v*(1+.12*S.port.aqua)*(1+Math.min(1,S.fame/5000)))}

/* ---------- đội tàu (thời gian thực) ---------- */
const FLEET=[{n:'Ghe câu thuê',p:3000,m:1},{n:'Tàu lưới thuê',p:22000,m:2.2},{n:'Tàu viễn dương',p:130000,m:4.5}];
const fleetTime=r=>(5+r*2.5)*60e3;
function fleetSend(i,r){const f=S.fleet[i];if(!f||f.end)return;f.reg=r;f.end=Date.now()+fleetTime(r);sfx('horn');UI.refresh()}
function fleetYield(f){const l=FISH_LIST.filter(x=>x.reg.includes(f.reg)&&x.rar<2&&!x.prot),avg=l.reduce((a,x)=>a+x.price,0)/l.length;return avg*7*FLEET[f.k].m}
function fleetClaim(i){const f=S.fleet[i];if(!f||!f.end||f.end>Date.now())return;const m=Math.round(fleetYield(f)*rnd(.8,1.25)*(.5+S.eco[f.reg]/200));f.end=0;S.eco[f.reg]=Math.max(20,S.eco[f.reg]-4);gainMoney(m);addStat('fleetTrips');let t='Đội tàu mang về '+fmt(m)+' xu';if(Math.random()<.6){const n=ri(1,2+f.k);addRes(REG[f.reg].res,n);t+=', '+n+' '+RES[REG[f.reg].res][0]}
 if(Math.random()<.18&&usedWare()<V.wareCap()-5){const sp=pick(FISH_LIST.filter(x=>x.reg.includes(f.reg)&&x.rar>=2&&x.rar<4&&!x.prot));S.ware.push(makeFish(sp.id));t+=', và một con '+sp.name}
 sfx('coin');UI.toast(t,'good');UI.refresh()}

/* ---------- nhiệm vụ ---------- */
function absGoal(f){if(f==='rod')return S.rod;if(f==='dex')return Object.keys(S.dex).filter(k=>FISH[k]).length;if(f==='boats')return S.boats.length;if(f==='portlv')return Object.values(S.port).reduce((a,b)=>a+b,0);
 if(f.startsWith('dexreg')){const r=+f.slice(6);return FISH_LIST.filter(x=>x.reg.includes(r)&&S.dex[x.id]).length}if(/^reg\d$/.test(f))return S.stats['visit'+f.slice(3)]?1:0;if(f.startsWith('boss_'))return S.bosses[f.slice(5)]?1:0;
 if(f==='legend')return stat('legend');if(f==='flag')return S.boats.includes(5)?1:0;if(f==='regions')return S.regs.reduce((a,b)=>a+b,0);if(f==='bosses')return Object.keys(S.bosses).length;if(f==='relics')return S.relic.length;
 if(f==='empire')return(stat('earned')>=3e6?1:0)+(absGoal('dex')>=60?1:0);return stat(f)}
const goalVal=(g,base)=>g.f?Math.min(g.n,absGoal(g.f)):Math.min(g.n,stat(g.s)-(base||0));
const curQ=()=>QUEST[S.q];
function questProg(){const q=curQ();return q?goalVal(q.goal,S.qb.m):0}
function acceptQuest(){const q=curQ();if(!q)return;S.qsay=true;S.qb.m=q.goal.s?stat(q.goal.s):0}
const questReady=()=>{const q=curQ();return q&&S.qsay&&questProg()>=q.goal.n};
/* tính năng mở theo cốt truyện */
const FEAT={market:1,shop:2,orders:3,map:4,ship:4,treasure:6,crew:8,aqua:9,fleet:11,port:5};
const feat=k=>S.q>=FEAT[k];
function sideList(){return SIDE.filter(s=>S.regs[s.reg]&&S.q>=3)}
function sideState(s){const x=S.side[s.id];return!x?'new':x.done?'done':goalVal(s.goal,x.b)>=s.goal.n?'ready':'run'}

/* ---------- thành tựu ---------- */
function achVal(k){return k==='dex'||k==='boats'||k==='flag'||k==='regions'||k==='bosses'||k==='relics'?absGoal(k):stat(k)}
let achT=0;
function checkAch(){for(const[id,n,d,k,v,m]of ACH)if(!S.ach[id]&&achVal(k)>=v){S.ach[id]=1;sfx('level');UI.toast('Thành tựu: '+n+'. Nhận thưởng trong bảng Thành tựu','gold')}}

/* ghi nhận cá bắt được */
function recordCatch(f,o={}){const sp=FISH[f.id],now=!S.dex[f.id];addStat('caught');addStat('c_'+f.id);if(sp.rar>=2)addStat('rareAll');if(sp.rar>=2)addStat('rare');if(sp.rar>=3)addStat('epic');if(sp.rar>=4)addStat('legend');if(sp.rar===6)addStat('secret');if(f.kg>=1000)addStat('ton');if(S.wx==='rain'||S.wx==='storm')addStat('stormcatch');if(f.q===3)addStat('perfcatch');
 const d=S.dex[f.id]=S.dex[f.id]||{n:0,kg:0,cm:0,day:S.day};d.n++;const rec=!now&&f.cm>d.cm;d.kg=Math.max(d.kg,f.kg);d.cm=Math.max(d.cm,f.cm);if(f.kg>(S.best.kg||0)){S.best.kg=f.kg;S.best.id=f.id}
 let xp=RAR[sp.rar].xp*(1+sp.reg[0]*.75)*(.7+.6*f.s)*(f.q>2?1.4:1),bonus=0;if(now){bonus=Math.round(20+sp.price*.5+RAR[sp.rar].xp*(1+sp.reg[0]));xp*=2;gainMoney(bonus)}xp=gainXp(xp);
 if(!o.noeco)S.eco[S.loc.reg]=Math.max(10,S.eco[S.loc.reg]-(.9+sp.rar*.35));return{now,rec,bonus,xp}}
function releaseFish(f){const sp=FISH[f.id];addStat('released');S.eco[S.loc.reg]=Math.min(100,S.eco[S.loc.reg]+4+sp.rar*2+(sp.prot?14:0));const x=gainXp(RAR[sp.rar].xp*(1+sp.reg[0]*.75)*.5),fa=1+sp.rar*2+(sp.prot?sp.rar*8:0);S.fame+=fa;if(sp.prot){S.buff.luck=Math.max(S.buff.luck||0,200);if(sp.rar>=4){addBait('golden',3);gainMoney(sp.reg[0]*4000)}}sfx('plop');UI.toast('Đã thả '+sp.name+': +'+x+' XP, +'+fa+' danh tiếng'+(sp.prot?', biển ban may mắn':''),'good')}

/* chọn loài */
function spawnW(sp,reg,o={}){if(!sp.reg.includes(reg)||!timeOk(sp.time)||!wxOk(sp.wx))return 0;const L=V.luck()+(o.luck||0)+(o.bait?BAIT[o.bait].luck:0),ec=S.eco[reg]/100;let w=RAR[sp.rar].w;if(sp.rar>=2)w*=(1+L*(.55+.25*sp.rar))*(.35+.65*ec);if(sp.time||sp.wx)w*=1.9;if(sp.rar>=4)w*=1.25;
 if(o.bait){const b=BAIT[o.bait];w*=sp.baits.includes(o.bait)?3.2:b.at.includes(sp.cat)?1.5:.45}if(sp.rar<2&&sp.reg[0]<reg-1)w*=.4;return w}
const rollSpecies=(reg,o={})=>{const l=FISH_LIST.filter(f=>spawnW(f,reg,o)>0&&(!o.minR||f.rar>=o.minR)&&(o.maxR===undefined||f.rar<=o.maxR));return l.length?wpick(l,f=>spawnW(f,reg,o)):null};

/* kho báu */
function openChest(reg,kind){const mult=[60,200,700,2200,6500,16000,42000,110000][reg]*(has('khoa')?1.4:1),out=[];let r=Math.random();
 const m=Math.round(mult*rnd(.7,1.5)*(kind==='map'?2.6:1));gainMoney(m);out.push(['coin',fmt(m)+' xu']);
 const n=ri(2,4);addRes(REG[reg].res,n);out.push(['gem',n+' '+RES[REG[reg].res][0]]);
 const free=Object.keys(RELIC).slice(0,8).filter(k=>!has(k));if(free.length&&r<(kind==='map'?.6:.16)){const k=pick(free);S.relic.push(k);out.push(['star','Di vật: '+RELIC[k].n+' ('+RELIC[k].d+')'])}
 else if(r<.42){const b=pick(reg>4?['golden','glow','myth']:['golden','algae','lure']),q=b==='myth'?1:b==='golden'?2:6;addBait(b,q);out.push(['hook',q+' '+BAIT[b].n])}
 else if(r<.6){S.voucher++;out.push(['wrench','Linh kiện Titan: giảm 30% lần nâng cấp kế tiếp'])}
 else if(r<.8){addMap();out.push(['map','Bản đồ kho báu: '+REG[S.maps[S.maps.length-1].reg].n])}
 else{const j=Math.round(mult*rnd(.4,.9));gainMoney(j);out.push(['gem','Trang sức cổ, bán được '+fmt(j)+' xu'])}
 addStat('salvage');addStat('salv'+reg);gainXp(25*(1+reg*1.5));return out}
/* nâng cấp */
function costOf(p){return S.voucher>0?Math.round(p*.7):p}
function buyUp(p,res){const c=costOf(p);if(res)for(const k in res)if((S.res[k]||0)<res[k]){sfx('no');UI.toast('Thiếu '+RES[k][0]+' ('+(S.res[k]||0)+'/'+res[k]+')','bad');return false}if(!pay(c))return false;if(res)for(const k in res)S.res[k]-=res[k];if(S.voucher>0)S.voucher--;sfx('upgrade');return true}
const upRes=(k,l)=>({[UP[k].r[l]]:2+l});
