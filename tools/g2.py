import sys,os,re,json,shutil,textwrap; sys.path.insert(0,'common'); from gen import *
def cp(a,b): shutil.rmtree(b,ignore_errors=True); shutil.copytree(a,b)
# React Aria: every vanilla example in the docs pages becomes a file
A=S+'aria/'; cp(A+'starters/docs/src',L+'aria/starter'); P=A+'packages/dev/s2-docs/pages/react-aria/'
shutil.rmtree(L+'aria/ex',ignore_errors=True); os.makedirs(L+'aria/ex'); 
for f in os.listdir(P):
    if f.endswith(('.ts','.tsx','.json','.css')): shutil.copy(P+f,L+'aria/ex/'+f)
D={}
for s,*_ in items('aria'):
    t=open(P+s+'.mdx').read(); v=[]; seen={}
    for m in re.finditer(r'^( *)```tsx render([^\n]*)\n(.*?)^ *```',t,re.S|re.M):
        ind,meta,code=m.groups()
        if 'type="tailwind"' in meta or '@react-spectrum/s2' in code: continue
        code=textwrap.dedent(code); hs=re.findall(r'^#{1,4} (.+)$',t[:m.start()],re.M); h=re.sub(r'[`*{}<>]','',hs[-1]) if hs else s
        h='Default' if h==s or not v else h; seen[h]=seen.get(h,0)+1; lab=h+(f' {seen[h]}' if seen[h]>1 else '')
        ip=re.search(r'initialProps=\{(\{.*?\})\}(?= |$)',meta); ip=ip[1] if ip else '{}'
        j=re.search(r'^<',code,re.M)
        if j:
            jsx=code[j.start():].rstrip().rstrip(';'); jsx=re.sub(r'^\s*///-.*$','',jsx,flags=re.M)
            jsx=jsx.replace('/* PROPS */','{...__p}'); out=code[:j.start()]+f'\nconst __p:any={ip};\nexport default ()=>(<>{jsx}</>);\n'
        else:
            fn=re.findall(r'^(?:export )?(?:default )?function ([A-Z]\w*)',code,re.M); 
            if not fn: print('skip',s,h); continue
            n='Example' if 'Example' in fn else fn[-1]; out=re.sub(r'^export default ','',code,flags=re.M)+f'\nconst __P:any={n};export default ()=><__P {{...{ip}}}/>;\n'
        out=re.sub(r"(vanilla-starter/\w+)",r"\1",out); 
        fnm=f'{s}_{len(v)}'; open(f'{L}aria/ex/{fnm}.tsx','w').write('// @ts-nocheck\n'+("import * as React from 'react';\n" if not re.search(r'import (\* as )?React\b',out) else '')+out.replace('"use client";','').replace('"use client"',''))
        v.append((lab[:60],f"()=>import('./ex/{fnm}').then(m=>m.default)"))
    D[s]=v
X=lambda *a:[(l,f"()=>import('./extra').then(m=>m.{n})") for l,n in a]
D['Meter']=X(('Default','MeterDemo'));D['ProgressBar']=X(('Default','ProgressBarDemo'),('Indeterminate','ProgressBarBusy'));D['Separator']=X(('Default','SeparatorDemo'))
u=scan([L+'aria/ex',L+'aria/starter']); print(sorted(u))
write('aria',D,deps={k:('^0.517.0' if k=='lucide-react' else 'latest') for k in u-{'@react-spectrum/s2','@react-spectrum/s2-docs','vanilla-starter','react','react-dom','tailwind-starter','docs:react-aria-components'}},css="@import './starter/theme.css';\n@import './starter/utilities.css';\n",cfg="import mk from '../common/config.mjs'; export default mk('aria',{alias:[{find:/^vanilla-starter/,replacement:'/home/claude/live/aria/starter'}]});",dev={'lightningcss':'latest'})
# Blueprint
B=S+'blueprint/packages/docs-app/src/'; os.makedirs(L+'blueprint',exist_ok=True)
for d in('examples','common','tags','components'): cp(B+d,L+'blueprint/src/'+d)
cp(S+'blueprint/packages/select/src/__examples__',L+'blueprint/src/select-examples')
for f in os.listdir(L+'blueprint/src/examples/table-examples'):
    q=L+'blueprint/src/examples/table-examples/'+f; t=open(q).read(); i=0
    for m in list(re.finditer(r'require\((".*?")\)',t)): t=t.replace(m[0],f'__r{i}'); t=f'import __r{i} from {m[1]};\n'+t; i+=1
    if i: open(q,'w').write(t)
q=L+'blueprint/src/select-examples/filmSelect.tsx'; t=open(q).read(); open(q,'w').write(t.replace('../components/select/select','@blueprintjs/select'))
E_=L+'blueprint/src/examples/'; fs=[os.path.relpath(os.path.join(a,f),L+'blueprint') for a,_,x in os.walk(E_) for f in x if f.endswith('.tsx') and 'labs' not in a]
k=lambda x:re.sub('[^a-z0-9]','',x.lower())
M={'buttons':['button'],'sliders':['slider','rangeslider','multislider'],'control-card':['switchcard','checkboxcard','radiocardgroup','controlcardlist'],'progress-bar':['progress'],'numeric-input':['numericinputbasic','numericinputextended'],'input-group':['inputgroup','searchinput'],'dialog':['dialog','multistepdialog'],'select-component':['select'],'toast':['toast','toastcreateasync'],'features':['tabledollar','tableeditable','tableformats','tablefreezing','tableloading','tablereorderable','tablesortable','cellloading','columnloading'],'multi-select':['multiselect'],'timepicker':['timepicker'],'date-picker':['datepicker','datepickerlocalized','datepickermodifier'],'menu':['menu','dropdownmenu','menuitem'],'popover':['popover','popoverplacement','popoverinteractionkind','popoverminimal','popoverdismiss','popoversizing','popoverportal'],'popover-next':['popovernext'],'icon':['icon'],'control-group':['controlgroup']}
D={}
for s,*_ in items('blueprint'):
    keys=M.get(s,[k(s)]); v=[]
    dirs=[f for f in fs if k(os.path.basename(os.path.dirname(f)))==k(s if s!='buttons' else 'button') and '/common/' not in f and 'examples' not in os.path.basename(os.path.dirname(f))]
    dirs.sort(key=lambda f:('Basic' not in f,f))
    for f in dirs:
        b=os.path.basename(f)[:-4]; pre=re.sub('[^A-Za-z]','',s.title().replace('-','')).rstrip('s'); v.append((label(re.sub('^'+pre+'(s)?(?=[A-Z])','',b,flags=re.I)),f"()=>import('./{f[:-4]}').then(m=>m.default)"))
    pl=[f for x in keys for f in fs if k(os.path.basename(f)[:-4]) in(x+'example',x+'playgroundexample')]
    for f in pl:
        src=open(L+'blueprint/'+f).read(); ex=re.findall(r'export (?:const|class|function) (\w*Example\w*)',src)
        if not ex: continue
        b=os.path.basename(f)[:-4]; n=b[0].upper()+b[1:]; n=n if n in ex else ex[0]
        v.append(('Playground' if 'layground' in b or k(b)==k(keys[0])+'example' else label(b.replace('Example','')),f"()=>import('./{f[:-4]}').then(m=>()=>{{const X:any=m[{json.dumps(n)}];return <X id='demo' data={{{{}}}}/>}})"))
    D[s]=v
D['html-table']=X(('Default','Html'),('Striped and bordered','HtmlStriped'),('Compact','HtmlCompact'));D['overflow-list']=X(('Default','Overflow'));D['skeleton']=X(('Default','Skeleton'));D['label']=X(('Default','LabelDemo'));D['query-list']=X(('Default','Query'))
u=scan([L+'blueprint/src/examples',L+'blueprint/src/common']); print(sorted(u))
deps={x:'latest' for x in u if x.startswith('@blueprintjs')}; deps.update({'@blueprintjs/docs-theme':'latest','@blueprintjs/icons':'latest','classnames':'latest','dedent':'^1.5.1','date-fns':'^2.28.0','chroma-js':'^2.4.2','normalize.css':'^8','downloadjs':'^1.4.7','moment':'latest','react':'^18.3.1','react-dom':'^18.3.1','@blueprintjs/colors':'latest'})
write('blueprint',D,deps=deps,css="@import 'normalize.css';\n@import '@blueprintjs/icons/lib/css/blueprint-icons.css';\n@import '@blueprintjs/core/lib/css/blueprint.css';\n@import '@blueprintjs/datetime/lib/css/blueprint-datetime.css';\n@import '@blueprintjs/select/lib/css/blueprint-select.css';\n@import '@blueprintjs/table/lib/css/table.css';\n@import '@blueprintjs/docs-theme/lib/css/docs-theme.css';\nhtml,body{overflow:auto!important;height:auto!important}.docs-example-frame{width:100%;max-width:900px}\n@media(max-width:700px){.docs-example-frame{display:flex!important;flex-direction:column!important;min-height:0}.docs-example-frame>*{width:100%!important;max-width:none!important;flex:none!important;box-sizing:border-box}.docs-example{margin:0!important}}\n")
open(L+'blueprint/vite.config.mjs','w').write("import mk from '../common/config.mjs'; export default mk('blueprint',{alias:[{find:'@blueprintjs/select/examples',replacement:'/home/claude/live/blueprint/src/select-examples'}]});")
open(L+'blueprint/setup.tsx','w').write('''import React from 'react';import {BlueprintProvider,FocusStyleManager} from '@blueprintjs/core';FocusStyleManager.onlyShowFocusOnTabs();
export const setTheme=(t:string)=>{const d=t==='dark';for(const c of['bp5-dark','bp6-dark','bp7-dark'])document.body.classList.toggle(c,d);document.body.style.background=d?'#1c2127':'#fff'};
export const Wrap=({children}:any)=><BlueprintProvider><div className="live-pad docs-root" style={{background:'transparent'}}>{children}</div></BlueprintProvider>;
''')
