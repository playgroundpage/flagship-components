"""Real thumbnails: out/thumbs/<lib>/<slug>.<l|d>.webp. Overlays are opened first."""
import sys,json,re,os,io,threading,functools,http.server
from playwright.sync_api import sync_playwright
from PIL import Image
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
    def handle(s):
        try: super().handle()
        except Exception: pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory='/home/claude/live/out'));threading.Thread(target=srv.serve_forever,daemon=True).start()
js=open('/home/claude/app/data.js').read();LS=json.loads(js[js.index('LIBS=[')+5:js.rindex(']')+1])
im=Image.new('RGB',(64,48));[im.putpixel((x,y),(90+x*1,120+y,130+x//2)) for x in range(64) for y in range(48)];b=io.BytesIO();im.resize((640,480)).save(b,'JPEG');PH=b.getvalue()
OPEN=re.compile(r'(^|-)(dialog|modals?|drawers?|sheet|popover|menu|menus|dropdowns?|dropdown-menu|context-menus?|mega-menu|select|multi-select|combo-?box|select-component|suggest|autocomplete|date-pickers?|date-range-picker|date-input|date-range-input|toast|hover-card|preview-card|tooltips?|tooltip|toggletip|side-panel|overlay|omnibar|command-menus|alert-dialog|alert|popover-next|preview-trigger|modal|morphing-dialog|morphing-popover|navigation-menu|menubar|date-picker|color-picker)$')
HOV=re.compile(r'tooltip|hover-card|preview')
only=set(sys.argv[1].split(',')) if len(sys.argv)>1 else None;flt=sys.argv[2] if len(sys.argv)>2 else ''
with sync_playwright() as p:
    br=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox'])
    c=br.new_context(viewport={'width':560,'height':364},device_scale_factor=1.3,reduced_motion='no-preference')
    c.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url or r.request.url.startswith(('data:','blob:')) else (r.fulfill(body=PH,content_type='image/jpeg') if r.request.resource_type=='image' else r.abort()))
    for l in LS:
        if only and l['id'] not in only: continue
        os.makedirs(f"out/thumbs/{l['id']}",exist_ok=True);pg=c.new_page();U=f"http://127.0.0.1:{srv.server_port}/{l['id']}/index.html"
        for i in l['items']:
            s=i[0];k=re.sub(r'(?<=[a-z])(?=[A-Z])','-',s).lower()
            if flt and not re.search(flt,s): continue
            for th in('light','dark'):
                try:
                    W=l['id']=='untitled' and s in('header-navigations','sidebar-navigations'); pg.set_viewport_size({'width':1200,'height':780} if W else {'width':560,'height':364}); pg.goto('about:blank');pg.goto(f'{U}#{s}/0/{th}');pg.wait_for_function("['ok','error'].includes(document.documentElement.dataset.state)",timeout=9000);pg.wait_for_timeout(1500 if l['id'] in('aui','ae','aiel','mp','pk') else 260)
                    if OPEN.search(k) and l['id'] not in('aui',):
                        e=pg.locator('.live-pad').locator('button:visible,[role=combobox]:visible,input:visible,a:visible,[tabindex="0"]:visible').first if 'context' not in k else pg.locator('.live-pad>*').first
                        try:
                            if 'context' in k: e.click(button='right',timeout=1200)
                            elif HOV.search(k): e.hover(timeout=1200)
                            else: e.click(timeout=1200)
                            if re.search('combo|auto|suggest',k): pg.keyboard.press('ArrowDown')
                        except Exception: pass
                        pg.wait_for_timeout(900 if HOV.search(k) else 550)
                    q=Image.open(io.BytesIO(pg.screenshot(type='png'))).convert('RGB').resize((728,473));q.save(f"out/thumbs/{l['id']}/{s}.{th[0]}.webp",quality=72,method=4)
                except Exception as x: print('FAIL',l['id'],s,th,str(x)[:90])
        pg.close();print(l['id'],flush=True)
    br.close()
