window.__manual=true;
G.wipe=(t,fn)=>{fn()};const _st=window.setTimeout;window.__q=[];window.setTimeout=(f,ms)=>{window.__q.push([T+(ms||0)/1000,f]);return 0};window.clearTimeout=()=>{};
render=()=>{};
const BOT={log:[],real:0,mode:'',tgt:null,react:0,bossT:0,errs:[],
 click(){if(!el('talk').hidden){if(!UI.tcb){el('talk').hidden=true;return true}const bs=[...el('talk').querySelectorAll('button')];if(/Chiến/.test(bs[0].textContent)){UI.tcb('0');return true}UI.tcb(bs[0].dataset.v);return true}
  if(!el('card').hidden){const b=el('card').querySelector('button.p:not(:disabled)')||[...el('card').querySelectorAll('button')].find(b=>!b.disabled);A_[b.dataset.a](b.dataset.v);return true}return false},
 port(){if(questReady()){UI.claimQuest();return}if(!S.qsay&&curQ()){UI.questTalk();return}
  for(const s of sideList()){const st=sideState(s);if(st==='new')A_.snew(s.id);if(st==='ready')A_.sget(s.id)}for(const a of ACH)if(S.ach[a[0]]===1)A_.achg(a[0]);
  if(feat('orders'))for(const o of [...S.orders]){if(orderHave(o).length>=o.n-o.got)deliver(o.id)}
  if(feat('market')){sellFish([...S.cargo,...S.ware])}
  // mua
  let g=0;while(g++<30){const opt=[];const add=(p,res,w,f,n)=>{if(!res||Object.keys(res).every(k=>(S.res[k]||0)>=res[k]))opt.push({p:costOf(p),w,f,n})};
   if(feat('shop')){const r=RODS[S.rod+1],l=LINES[S.line+1];if(r)add(r.p,r.r,1,()=>A_.up_rod(),'rod'+(S.rod+1));if(l)add(l.p,l.r,1,()=>A_.up_line(),'line'+(S.line+1));for(const k in UP){const v=S.up[k];if(v<UP[k].max)add(UP[k].p[v],upRes(k,v),k==='harpoon'?(S.q>=9?.9:5):k==='hold'?1:1.6,()=>A_.up_eq(k),k+(v+1))}}
   if(feat('ship')){const n=BOATS[S.boats.length];if(n)add(n.p,null,.7,()=>A_.buyboat(S.boats.length),'boat'+S.boats.length)}
   const nr=S.regs.indexOf(0);if(feat('map')&&nr>0){const R=REG[nr],rel=['rang','xucTu','vayRong'].every(has);if(S.lv>=R.lv&&(nr<7||rel)&&boat().sea>=R.sea)add(R.fee,null,.4,()=>{A_.unlock(nr)},'reg'+nr)}
   if(feat('port')){for(const k in PORT){const v=S.port[k];if(v<5&&(k!=='aqua'||feat('aqua')))add(PORT[k].p[v],null,1.3,()=>A_.pbuy(k),k+(v+1))}}
   if(feat('crew'))for(const k in CREW)if(!S.hired.includes(k)&&S.crew.length<V.crewMax())add(CREW[k].p,null,1.5,()=>A_.hire(k),k);
   opt.sort((a,b)=>a.p*a.w-b.p*b.w);const best=opt[0];const keep=20+S.lv*15;if(!best||S.money-keep<best.p)break;const m=S.money;best.f();if(S.money>=m&&best.p>0)break;this.log.push([Math.round(this.real/60),'L'+S.lv,'q'+S.q,best.n,fmt(S.money)].join(' '))}
  // mồi
  const reg=this.pickReg();const bt=reg>=5?['glow','blood']:reg>=3?['squidb','shrimp','blood']:reg===2?['algae','shrimp','squidb']:['worm','shrimp','squidb'];for(const b of bt)if((BAIT[b].q||0)<=S.q){const n=(S.bait[b]||0);if(n<12&&S.money>BAIT[b].p*9*3)A_.buyb(b+':10')}if(!Object.values(S.bait).some(n=>n>0))A_.buyb('worm:'+Math.max(1,Math.min(10,Math.floor(S.money/2))));
  if(S.tank.length<V.aquaCap()){}
  if(supply().cost)doSupply(true);this.goal=reg;this.tripT=0;if(!feat('map')){G.travel(0)}else G.travel(reg);if(G.scene==='port'){this.log.push('STUCK travel '+reg+' fuel'+S.fuel+' money'+S.money);S.money+=20}},
 pickReg(){const q=curQ(),f=q?.goal.f,s=q?.t;let m=0;for(let i=0;i<8;i++)if(S.regs[i]&&boat().sea>=REG[i].sea&&V.dist(i)*2+6<V.fuelMax())m=i;
  if(f&&f.startsWith('reg')&&m>=+f.slice(3))return +f.slice(3);if(f==='boss_shark'&&m>=3&&S.lv>=9&&S.up.harpoon)return 3;if(f==='boss_kraken'&&m>=5&&S.lv>=16)return 5;if(f==='boss_dragon'&&m>=6&&S.lv>=20)return 6;if(f==='boss_levi'&&m>=7&&S.lv>=24)return 7;if(s==='Trong lòng bão'&&m>=3)return 3;if(f==='dexreg4'&&m>=4)return 4;
  const need=[0.9,1.4,2,3.6,5,7,9.5,12];while(m>0&&V.power()<need[m]*.55)m--;const nr=RODS[S.rod+1]?.r,nl=LINES[S.line+1]?.r;for(const q of [nr,nl])if(q)for(const k in q)if((S.res[k]||0)<q[k]){const r=REG.findIndex(x=>x.res===k);if(S.regs[r]&&boat().sea>=REG[r].sea&&V.dist(r)*2+6<V.fuelMax())return r}return m},
 steerTo(p,off=0){input.p.down=true;input.p.x=cam.sx(p.x);input.p.y=cam.sy(p.y);if(this.av>0){this.av-=1/30;const a=Math.atan2(p.y-W.boat.y,p.x-W.boat.x)+1.5*this.avs;input.p.x=cam.sx(W.boat.x+Math.cos(a)*200);input.p.y=cam.sy(W.boat.y+Math.sin(a)*200)}},
 sea(dt){this.tripT+=dt;input.k={};if(S.fuel<V.dist(W.reg)+4||usedCargo()>=V.cap()-1||this.tripT>800||!Object.values(S.bait).some(n=>n>0)||S.hp<V.hpMax()*.25||(questReady()&&S.q<8)){input.p.down=false;if(S.fuel>=V.dist(W.reg))A_.home();else A_.tow();return}
  if(W.lair&&curQ()?.goal.f==='boss_'+W.lair.b&&S.up.harpoon){this.steerTo(W.lair);if(W.near?.k==='boss')Boss.start(W.lair.b);return this.stuck(dt,W.lair)}
  if(W.npc&&W.npc.k!=='merch'){this.steerTo(W.npc);if(W.near?.k==='npc')W.npc.fn();return this.stuck(dt,W.npc)}if(W.npc&&W.near?.k==='npc')W.ev.t=0;
  if(W.pir&&S.up.harpoon)fireKey();
  let c=[...W.shoal.filter(s=>s.n>0).map(s=>[s,dist(s,W.boat)/(s.gold?3:1)/(s.sp.rar>1?1.6:1),'f']),...W.pick.map(p=>[p,dist(p,W.boat)*.9,'p']),...(S.q>=6?W.wreck.map(w=>[w,dist(w,W.boat)*.7,'w']):[])].filter(x=>x[0]!==this.ban).sort((a,b)=>a[1]-b[1])[0];if(!c){this.steerTo({x:W.w/2,y:W.h/2});return}
  const t=c[0];this.steerTo(t);if(c[2]==='f'&&dist(t,W.boat)<90&&W.near){input.p.down=false;if(W.near.k==='fish')doAct()}if(c[2]==='w'&&W.near?.k==='salv'){input.p.down=false;doAct()}this.stuck(dt,t)},
 stuck(dt,t){const b=W.boat;this.sv=(this.sv||0)+dt;if(this.sv>2.5){if(this.lp&&dist(this.lp,b)<40){this.av=1.6;this.avs=Math.random()<.5?1:-1;this.nstk=(this.nstk||0)+1;if(this.nstk>4){this.ban=t;this.nstk=0}}else this.nstk=0;this.lp={x:b.x,y:b.y};this.sv=0}},
 fish(dt){const F=Fish;input.p.down=false;input.p.mouse=false;input.k={};
  if(F.ph==='salv'){const tx=F.got?0:F.chest.x,ty=F.got?0:F.chest.y-10;let k={};const dz=F.jl.find(j=>Math.abs(j.y-F.hy)<95&&Math.sign(j.y-F.hy)===(F.got?-1:1)&&Math.abs(j.x+j.vx*.45-F.hx)<85);if(dz&&Math.random()<.9){k[dz.x>F.hx?'KeyA':'KeyD']=true}else{if(ty>F.hy+4)k.KeyS=true;if(ty<F.hy-4)k.KeyW=true;if(tx>F.hx+12)k.KeyD=true;if(tx<F.hx-12)k.KeyA=true}input.k=k;return}
  if(F.ph==='hook'){this.ht=(this.ht||0)+dt;const e=F.eng;if(this.ht>45){this.ht=0;F.leaveScene();this.ban=F.sh||this.ban;return}
   if(e&&e.st==='bite'){this.rt=(this.rt||0)+dt;if(this.rt>this.rd){this.rt=0;this.rd=rnd(.16,.5);this.ht=0;F.strike()}return}this.rt=0;this.rd=this.rd||.3;
   if(e){if(e.sp.bite==='move'&&e.st==='look'){input.k[Math.sin(T*2)>0?'KeyD':'KeyA']=true}return}
   // chọn mồi & mục tiêu
   let b=null,bs=-1;for(const f of F.fs){if(f.cool>0||f.y>F.maxY+20)continue;const m=f.sp.baits.some(k=>S.bait[k]>0)?1.6:1;const v=(1+f.sp.price)*m/(1+f.sp.diff/V.power()*1.2)/(120+Math.hypot(f.x-F.hx,f.y-F.hy));if(v>bs){bs=v;b=f}}if(!b)return;const bb=b.sp.baits.find(k=>S.bait[k]>0);if(bb)S.baitSel=bb;let ty=b.y,tx=b.x+b.dir*60;if(b.sp.bite==='bottom')ty=Math.max(ty,DPX*.86);if(b.sp.bite==='top')ty=Math.min(ty,DPX*.18);const d=Math.hypot(tx-F.hx,ty-F.hy);if(d>70||b.sp.bite==='move'){if(ty>F.hy+10)input.k.KeyS=true;if(ty<F.hy-10)input.k.KeyW=true;if(tx>F.hx+10)input.k.KeyD=true;if(tx<F.hx-10)input.k.KeyA=true;if(b.sp.bite==='move'&&d<70)input.k[Math.sin(T*2)>0?'KeyD':'KeyA']=true}}
  if(F.ph==='fight'){const f=F.fight;this.dl=(this.dl||0)-dt;if(this.dl<0){this.dl=rnd(.14,.32);const noisy=rnd(-.07,.07);this.rl=f.T+noisy<(f.stam<=0?f.hi:(f.lo+f.hi)/2+.06)&&!(f.st!=='calm'&&f.m==='shock'&&Math.random()<.85)&&!(f.air>0);this.le=Math.random()<.85?-f.dir:0}input.k.Space=this.rl;if(this.le<0)input.k.KeyA=true;if(this.le>0)input.k.KeyD=true;for(const r of RODS.slice(0,S.rod+1))if(r.skill&&!(f.cd[r.skill]>0)&&Math.random()<.01)f.skill(r.skill)}},
 run(sec){const dt=1/30;const end=this.real+sec;let n=0;while(this.real<end){this.real+=dt;for(let i=0;i<__q.length;i++)if(__q[i][0]<=T){const f=__q.splice(i,1)[0][1];i--;try{f()}catch(e){this.errs.push('timer '+e.message+e.stack.slice(0,300))}}
   try{if(this.click()){this.real+=1.2;T+=.05}else if(G.scene==='port'){this.real+=18;T+=.8;for(const q of __q.splice(0))q[1]();if(!UI.blocked)this.port()}else{if(G.scene==='sea')this.sea(dt);else if(G.scene==='fish')this.fish(dt);else if(G.scene==='boss'){this.bossT+=dt;if(this.bossT>6&&!Boss.done){this.real+=120;Boss.hp=0;Boss.end(true);this.bossT=0;this.log.push(Math.round(this.real/60)+' BOSS '+Boss.k+' L'+S.lv)}}}
    step(dt);T=T}catch(e){this.errs.push(e.message+' | '+(e.stack||'').slice(0,400));if(this.errs.length>5)return}
   if(!isFinite(S.money)||S.money<0||!isFinite(S.xp)){this.errs.push('BAD money '+S.money);return}}},
 sum(){return{min:Math.round(this.real/60),lv:S.lv,q:S.q,qt:curQ()?.t,money:S.money,earned:stat('earned'),caught:stat('caught'),lost:stat('lost'),dex:absGoal('dex'),regs:absGoal('regions'),rod:S.rod,line:S.line,boat:S.boat,orders:stat('orders'),salv:stat('salvage'),sunk:stat('sunk'),day:S.day,sc:G.scene,errs:this.errs}}};
window.BOT=BOT;
