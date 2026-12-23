from pathlib import Path
HERE=str(Path(__file__).resolve().parent)
GAME=(Path(__file__).resolve().parent.parent/'index.html').as_uri()
import sys
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b=p.chromium.launch();pg=b.new_page(viewport={'width':1280,'height':760});pg.on('pageerror',lambda e:print('PE',e))
    pg.goto(GAME);pg.wait_for_timeout(400);pg.evaluate("window.__manual=true");pg.wait_for_timeout(100)
    print(pg.evaluate(open(sys.argv[1]).read()));b.close()
