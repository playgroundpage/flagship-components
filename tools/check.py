"""python3 check.py lib [slug-filter]  -> renders every demo in Chrome; writes report-<lib>.json and contact sheets"""
import sys,json,re,os,threading,functools,http.server
from playwright.sync_api import sync_playwright
lib=sys.argv[1];flt=sys.argv[2] if len(sys.argv)>2 else '';shots=len(sys.argv)>3
class H(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(H,directory='/home/claude/live/out'));threading.Thread(target=srv.serve_forever,daemon=True).start()
U=f'http://127.0.0.1:{srv.server_port}/{lib}/index.html'
g=open(f'/home/claude/live/{lib}/demos.gen.tsx').read();D={}
for m in re.finditer(r'^("[^"]+"):\[\n(.*?)^\],',g,re.S|re.M): D[json.loads(m[1])]=[json.loads(x) for x in re.findall(r'^  \[("(?:[^"\\]|\\.)*"),',m[2],re.M)]
bad=[];n=0;os.makedirs(f'/home/claude/live/shots/{lib}',exist_ok=True)
with sync_playwright() as p:
    b=p.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox']);c=b.new_context(viewport={'width':760,'height':520},reduced_motion='reduce')
    c.route('**/*',lambda r:r.continue_() if '127.0.0.1' in r.request.url or r.request.url.startswith(('data:','blob:')) else r.abort())
    pg=c.new_page();log=[];pg.on('console',lambda m:log.append(m.text[:300]) if m.type=='error' and 'ERR_FAILED' not in m.text and 'Failed to load' not in m.text else None);pg.on('pageerror',lambda e:log.append('PE '+str(e)[:300]))
    miss=set();pg.on('response',lambda r:miss.add(r.url.split('/',3)[-1]) if r.status==404 else None)
    pg.goto(U)
    for s,v in D.items():
        if flt and not re.search(flt,s): continue
        for i,l in enumerate(v):
            n+=1;log.clear()
            try:
                pg.evaluate("h=>{document.documentElement.dataset.state='wait';location.hash=h}",f'{s}/{i}/light')
                pg.wait_for_function("['ok','error','missing'].includes(document.documentElement.dataset.state)",timeout=9000)
                st=pg.evaluate('''()=>{const w=document.querySelector('.live-pad');let vis=0;document.querySelectorAll('.live-pad *, body>*:not(#root):not(script) *').forEach(e=>{const r=e.getBoundingClientRect();if(r.width>3&&r.height>3)vis++});return[document.documentElement.dataset.state,vis,(document.body.innerText||'').slice(0,40)]}''')
            except Exception as e: st=['timeout',0,str(e)[:80]]
            hard=[x for x in log if x.startswith(('PE','DEMO'))]
            if st[0]!='ok' or st[1]<1 or hard: bad.append([s,i,l,st,hard[:1] or log[:1]])
            if i==0 or shots:
                try: pg.screenshot(path=f'/home/claude/live/shots/{lib}/{s}-{i}.jpg',type='jpeg',quality=60)
                except Exception: pass
            if st[0]=='timeout' or n%60==0: pg.goto('about:blank');pg.goto(U)
    b.close()
json.dump(bad,open(f'/home/claude/live/report-{lib}.json','w'),indent=0)
dead=[s for s in D if all(any(x[0]==s and x[1]==i for x in bad) for i in range(len(D[s]))) and (not flt or re.search(flt,s))]
print(lib,n,'demos; problems',len(bad),'| dead:',dead);G={}
for x in bad: G.setdefault((x[4][0] if x[4] else str(x[3]))[:170],[]).append(f'{x[0]}/{x[1]} {x[2]}')
for k,v in sorted(G.items(),key=lambda a:-len(a[1])): print('  *',len(v),k.replace('\n',' '),v[:5])
print('404',sorted(miss)[:40])
