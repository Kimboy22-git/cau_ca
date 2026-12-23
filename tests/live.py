from pathlib import Path
HERE=str(Path(__file__).resolve().parent)
GAME=(Path(__file__).resolve().parent.parent/'index.html').as_uri()
# Chơi thật bằng thao tác thật (đồng hồ thật) + lưu/tải + di động
from playwright.sync_api import sync_playwright
import time,json
from PIL import Image
out=[];
def ck(n,c,x=''):
    out.append((bool(c),n,x));print('PASS' if c else 'FAIL',n,x,flush=True)
with sync_playwright() as p:
    b=p.chromium.launch();ctx=b.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True,device_scale_factor=2);pg=ctx.new_page()
    errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:errs.append(m.text) if m.type=='error' and 'ERR_' not in m.text else None)
    pg.goto(GAME);pg.wait_for_timeout(500);pg.tap('[data-a=tnew]');pg.wait_for_timeout(2300)
    ck('thoại mở đầu',pg.is_visible('#talk'))
    while pg.is_visible('#talk button'): pg.tap('#talk button');pg.wait_for_timeout(150)
    ck('nhận nhiệm vụ',pg.evaluate('S.qsay'));pg.tap('.sail');pg.wait_for_timeout(1500);ck('ra khơi',pg.evaluate("G.scene")=='sea')
    # lái tới đàn cá bằng chạm giữ (CDP touch)
    c=ctx.new_cdp_session(pg)
    def touch(t,x=0,y=0):c.send('Input.dispatchTouchEvent',{'type':t,'touchPoints':[] if t=='touchEnd' else [{'x':x,'y':y}]})
    pg.evaluate("const s=W.shoal[0];s.x=W.boat.x+330;s.y=W.boat.y+40;s.vx=s.vy=0;s.n=5;W.rocks=[];0")
    x0=pg.evaluate("W.boat.x");touch('touchStart',330,440);
    for _ in range(40):
        pg.wait_for_timeout(100)
        if pg.evaluate("dist(W.boat,W.shoal[0])<90"):break
    touch('touchEnd');ck('lái thuyền bằng chạm',pg.evaluate("W.boat.x")-x0>150);pg.screenshot(path=HERE+'/v_1.png')
    pg.tap('#ba');pg.wait_for_timeout(500);ck('vào cảnh câu',pg.evaluate("G.scene")=='fish')
    got=0;t0=time.time();shots=0
    while time.time()-t0<100 and got<3:
        st=pg.evaluate("""()=>{const F=Fish;if(G.scene!=='fish')return{o:1};if(F.ph==='hook'){const e=F.eng;if(e)return{e:e.st,b:e.sp.bite,z:F.z,hx:F.hx,hy:F.hy,cy:F.cy};let b=null,bd=1e9;for(const f of F.fs){const d=Math.hypot(f.x-F.hx,f.y-F.hy)+(f.cool>0?900:0)+(f.sp.bite!=='any'?600:0);if(d<bd){bd=d;b=f}}return{t:b&&[VW/2+(b.x+b.dir*50)*F.z,(b.y-F.cy)*F.z],d:bd}}if(F.ph==='fight'){const f=F.fight;return{f:1,T:f.T,lo:f.lo,hi:f.hi,dir:f.dir,air:f.air,st:f.st,m:f.m}}return{p:F.ph,card:!document.getElementById('card').hidden}}""")
        if st.get('o'):break
        if st.get('card'):
            if got==0:pg.wait_for_timeout(500);pg.screenshot(path=HERE+'/v_4.png')
            touch('touchEnd') if 0 else None
            pg.tap('#card button.p');got+=1;pg.wait_for_timeout(300);continue
        if st.get('t'):
            x,y=st['t'];
            if st['d']>60:touch('touchStart',max(20,min(370,x)),max(130,min(640,y)));pg.wait_for_timeout(180);touch('touchEnd')
            else:pg.wait_for_timeout(100)
        elif st.get('e')=='bite':touch('touchStart',300,800);touch('touchEnd');pg.wait_for_timeout(60)
        elif st.get('f'):
            if shots==0:shots=1;pg.screenshot(path=HERE+'/v_3.png')
            r=st['T']<(st['lo']+st['hi'])/2+.05 and st['air']<=0
            if r:touch('touchStart',60 if st['dir']>0 else 330,500);pg.wait_for_timeout(120);touch('touchEnd')
            else:pg.wait_for_timeout(60)
        else:
            pg.wait_for_timeout(60)
    ck('câu được cá bằng thao tác chạm thật',got>=1,f'{got} con trong {time.time()-t0:.0f}s');ck('cá vào khoang',pg.evaluate("S.cargo.length")>=1)
    pg.screenshot(path=HERE+'/v_2.png');pg.wait_for_timeout(300)
    if pg.evaluate("G.scene=='fish'"):pg.evaluate("Fish.ph='hook';Fish.fight=null;UI.fish()");pg.tap('[data-a=leave]');pg.wait_for_timeout(300)
    ck('nhiệm vụ 1 hoàn thành',pg.evaluate('questReady()'));pg.tap('#track',force=True);pg.wait_for_timeout(400);pg.tap('[data-a=cardok]');pg.wait_for_timeout(200)
    while pg.is_visible('#talk button'): pg.tap('#talk button');pg.wait_for_timeout(150)
    ck('sang nhiệm vụ 2',pg.evaluate('S.q==1&&S.qsay'))
    pg.tap('[data-v=chart]');pg.wait_for_timeout(300);pg.screenshot(path=HERE+'/v_5.png');pg.tap('[data-a=home]');pg.wait_for_timeout(1800);ck('về cảng qua hải đồ',pg.evaluate("G.scene")=='port')
    m=pg.evaluate("S.money");pg.tap('.sign[data-v=market]');pg.wait_for_timeout(300);pg.tap('[data-a=sellall]');pg.wait_for_timeout(200);ck('bán cá có tiền',pg.evaluate("S.money")>m);pg.tap('[data-a=close]');pg.wait_for_timeout(100)
    a=pg.evaluate("save();JSON.stringify([S.money,S.xp,S.q,Object.keys(S.dex)])");pg.reload();pg.wait_for_timeout(600);pg.tap('[data-a=tcont]');pg.wait_for_timeout(1500);ck('tải lại trang giữ tiến trình',pg.evaluate("JSON.stringify([S.money,S.xp,S.q,Object.keys(S.dex)])")==a)
    ck('mã lưu xuất/nhập khớp',pg.evaluate("(()=>{const c=exportSave();const o=importSave(c);return o&&o.money===S.money&&o.q===S.q&&importSave('rác!!')===null})()"))
    pg.evaluate("A_.sv(2)");ck('ô lưu thủ công',pg.evaluate("loadSlot('s2').money===S.money"))
    pg.wait_for_timeout(300);ck('không cuộn ngang',pg.evaluate("document.documentElement.scrollWidth<=innerWidth"))
    ft=pg.evaluate("(()=>{G.scene='sea';enterSea(1);const t=performance.now();for(let i=0;i<60;i++){step(1/60);render()}return (performance.now()-t)/60})()");print('CPU ms/khung (biển)',round(ft,2))
    ck('không lỗi console',not errs,errs[:3]);b.close()
ims=[Image.open(HERE+f'/v_{i}.png').convert('RGB') for i in(1,3,2,4,5)];w=sum(i.width for i in ims);m=Image.new('RGB',(w,ims[0].height));x=0
for i in ims:m.paste(i,(x,0));x+=i.width
m.resize((w//2,ims[0].height//2)).save(HERE+'/live.png')
