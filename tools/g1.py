import sys,os,re,json,shutil; sys.path.insert(0,'common'); from gen import *
def cp(a,b): shutil.rmtree(b,ignore_errors=True); shutil.copytree(a,b)
# Salt
cp(S+'salt/site/src/examples',L+'salt/src'); D={}
for s,*_ in items('salt'):
    s0=s; s={'splitter':'react-resizable-panels-theme'}.get(s,s); p=L+'salt/src/'+s
    if not os.path.isdir(p): continue
    idx=open(p+'/index.ts').read() if os.path.exists(p+'/index.ts') else ''
    order=re.findall(r'''from ["']\./([\w/-]+)["']''',idx) or sorted(f[:-4] for f in os.listdir(p) if f.endswith('.tsx'))
    order=[f for f in order if os.path.exists(f'{p}/{f}.tsx')]
    rank=lambda f:0 if f.lower()=='default' else 1 if re.fullmatch(r'(Basic|Single|Primary|Standard|Simple)\w{0,8}',f) else 3 if re.search('Deprec|Control|Disabled|ReadOnly|Border|Custom|Error|Valid|Empty|Hide|Min|Lazy|AllCou|Secondary|Locale|Zone',f) else 2
    order.sort(key=rank)
    v=[]
    for f in order:
        ex=re.findall(r'export (?:const|function) ([A-Z]\w*)',open(f'{p}/{f}.tsx').read())
        if ex: n=f if f in ex else ex[-1]; v.append((label(f),f"()=>import('./src/{s}/{f}').then(m=>m[{json.dumps(n)}])"))
        elif 'export default' in open(f'{p}/{f}.tsx').read(): v.append((label(f),f"()=>import('./src/{s}/{f}').then(m=>m.default)"))
    D[s0]=v
u=scan([L+'salt/src']); deps=pick(S+'salt/site/package.json',u); 
for k in u:
    if k not in deps and k!='next' and k not in('react','react-dom'): deps[k]='latest'
deps.update({'@salt-ds/theme':'latest','@date-fns/tz':'latest','moment-timezone':'latest','embla-carousel-react':'latest','@salt-ds/ag-grid-theme':'latest'})
for a,_,x in os.walk(L+'salt/src'):
    for f in x:
        if f.endswith(('.tsx','.ts','.css')):
            q=a+'/'+f; t=open(q).read(); n=re.sub(r'(?<=["\'(])/img/','./img/',t)
            if n!=t: open(q,'w').write(n)
shutil.copytree(S+'salt/site/public/img/examples',L+'salt/public/img/examples',dirs_exist_ok=True)
[deps.pop(x,None) for x in('ag-grid-enterprise','highcharts','highcharts-react-official','@salt-ds/highcharts-theme')]; D['chart']=[]
h=L+'salt/src/ag-grid-theme/useAgGridHelpers.ts'; t=open(h).read(); open(h,'w').write(t.replace('import { AllEnterpriseModule } from "ag-grid-enterprise";','').replace('AllEnterpriseModule','AllCommunityModule').replace('import','import { AllCommunityModule } from "ag-grid-community";\nimport',1))
D['ag-grid-theme']=[x for x in D['ag-grid-theme'] if x[0] not in('Context menu','Master detail','Row group panel','Row grouping','Status bar','Parent child rows')]

write('salt',D,deps=deps,css="@import '@salt-ds/theme/index.css';\n@import '@salt-ds/theme/css/theme-next.css';\n@import 'ag-grid-community/styles/ag-grid.css';\n@import '@salt-ds/ag-grid-theme/salt-ag-theme.css';\n")
open(L+'salt/setup.tsx','w').write('''import React from 'react';import {SaltProviderNext} from '@salt-ds/core';import {LocalizationProvider} from '@salt-ds/date-components';import {AdapterDateFns} from '@salt-ds/date-adapters/date-fns';
export const setTheme=()=>{};
export const Wrap=({children,theme}:any)=><SaltProviderNext mode={theme} density="medium"><LocalizationProvider DateAdapter={AdapterDateFns}><div className="live-pad" style={{background:'var(--salt-container-primary-background)',color:'var(--salt-content-primary-foreground)',fontFamily:'var(--salt-text-fontFamily)'}}>{children}</div></LocalizationProvider></SaltProviderNext>;
''')
print(sorted(deps))
# Base UI
cp(S+'base/docs/src/app/(docs)/react/components',L+'base/src'); D={}
def fnd(p):
    return f"()=>import('./{p}').then(m=>m.default??Object.values(m).find(x=>typeof x==='function'))"
for s,*_ in items('base'):
    p=f'{L}base/src/{s}/demos'
    if not os.path.isdir(p): continue
    v=[]
    for d in sorted(os.listdir(p),key=lambda x:(x!='hero',x)):
        for sub in('css-modules','tailwind',''):
            f=f'{p}/{d}/{sub}/index.tsx'.replace('//','/')
            if os.path.exists(f): v.append((label('default' if d=='hero' else d),fnd(os.path.relpath(f,L+'base')[:-4]))); break
    D[s]=v
open(L+'salt/vite.config.mjs','w').write("import mk from '../common/config.mjs'; export default mk('salt',{alias:[{find:'@salt-ds/date-components/stories/date-picker/CustomDatePickerPanel',replacement:'/home/claude/live/salt/CustomDatePickerPanel.tsx'}]});")
u=scan([L+'base/src'])-{'docs','next','react','react-dom'}; deps={k:v for k,v in pick(S+'base/docs/package.json',u).items() if 'mdx' not in k and 'infra' not in k}; deps['@base-ui/react']='latest'
write('base',D,deps=deps); print(sorted(u))
