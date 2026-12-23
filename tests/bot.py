from pathlib import Path
HERE=str(Path(__file__).resolve().parent)
GAME=(Path(__file__).resolve().parent.parent/'index.html').as_uri()
import sys,json
from playwright.sync_api import sync_playwright
hrs=float(sys.argv[1]);tag=sys.argv[2] if len(sys.argv)>2 else 'x'
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1280,'height':760});pg.on('pageerror',lambda e:print('PE',e))
    pg.goto(GAME);pg.wait_for_timeout(500);pg.evaluate(open(HERE+'/bot.js').read()+";G.newGame();0")
    for i in range(int(hrs*2)):
        pg.evaluate("BOT.run(1800)");s=pg.evaluate("BOT.sum()");print(json.dumps(s,ensure_ascii=False),flush=True)
        if len(s['errs'])>3:break
    L=pg.evaluate("BOT.log");print('\n'.join(map(str,L[-110:])));open(HERE+f'/save_{tag}.txt','w').write(pg.evaluate("JSON.stringify(S)"));b.close()
