"""Helpers: write demos.gen.tsx, project files, and report index entries with no demo."""
import json,re,os,subprocess,shutil
L='/home/claude/live/';S='/home/claude/src/'
def libs():
    js=open('/home/claude/live/data.orig.js').read(); return json.loads(js[js.index('LIBS=[')+5:js.rindex(']')+1])
def items(lib): return next(l['items'] for l in libs() if l['id']==lib)
def label(s):
    s=re.sub(r'(?<=[a-z0-9])(?=[A-Z])',' ',s).replace('-',' ').replace('_',' ').strip(); s=re.sub(r'\s+',' ',s); return s[:1].upper()+s[1:].lower() if s else 'Default'
def write(lib,demos,head='',deps={},css='',dev={},cfg=''):
    """demos: {slug:[(label, js expression returning a Promise of a component)]}"""
    d=L+lib; os.makedirs(d,exist_ok=True)
    o=[head,'export const demos: Record<string,[string,()=>Promise<any>][]> = {']
    for k,v in demos.items(): o.append(f'{json.dumps(k)}:[\n'+',\n'.join(f'  [{json.dumps(a)}, {b}]' for a,b in v)+'\n],')
    o.append('};'); open(d+'/demos.gen.tsx','w').write('\n'.join(o))
    open(d+'/live.css','w').write(css)
    open(d+'/index.html','w').write('<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><title>Component preview</title></head><body><div id="root"></div><script type="module" src="./entry.tsx"></script></body></html>')
    open(d+'/entry.tsx','w').write("import '../common/base.css';\nimport './live.css';\nimport './main';\n")
    shutil.copy(L+'common/main.tsx',d+'/main.tsx')
    base={'react':'^19.2.0','react-dom':'^19.2.0'}; base.update(deps)
    json.dump({'private':True,'type':'module','dependencies':base,'devDependencies':{'vite':'^7.0.0','@vitejs/plugin-react':'^5.0.0',**dev}},open(d+'/package.json','w'),indent=1)
    open(d+'/vite.config.mjs','w').write(cfg or f"import mk from '../common/config.mjs'; export default mk('{lib}');")
    json.dump({'compilerOptions':{'jsx':'react-jsx','target':'es2022','moduleResolution':'bundler','module':'esnext'}},open(d+'/tsconfig.json','w'))
    miss=[i[0] for i in items(lib) if not demos.get(i[0])]
    print(lib,'components',len(demos),'demos',sum(map(len,demos.values())),'NO DEMO',miss)
def scan(paths):
    """bare packages imported under the given directories"""
    r=set()
    for p in paths:
        for a,_,fs in os.walk(p):
            if 'node_modules' in a: continue
            for f in fs:
                if re.search(r'\.(tsx?|jsx?|mdx)$',f) and 'test' not in f:
                    for m in re.findall(r'''(?:from|import)\s*\(?\s*['"]([^'"./][^'"]*)['"]''',open(a+'/'+f,errors='ignore').read()):
                        q=m.split('/'); r.add('/'.join(q[:2]) if m[0]=='@' else q[0])
    return r
def pick(pkgjson,used):
    p=json.load(open(pkgjson)); v={**p.get('devDependencies',{}),**p.get('dependencies',{})}
    return {k:v[k] for k in used if k in v and 'workspace' not in v[k] and 'catalog' not in v[k]}
