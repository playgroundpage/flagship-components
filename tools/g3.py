import sys,os,re,json,shutil; sys.path.insert(0,'common'); from gen import *
def cp(a,b,**k): shutil.rmtree(b,ignore_errors=True); shutil.copytree(a,b,**k)
ONLY=sys.argv[1:]
on=lambda l:not ONLY or l in ONLY
TW={'@tailwindcss/vite':'^4.1.0','tailwindcss':'^4.1.0'}
def cfg(lib,alias=''): return f"import mk from '../common/config.mjs'; import tw from '@tailwindcss/vite'; export default mk('{lib}',{{plugins:[tw()],alias:[{alias}]}});"
A=lambda f,r:f"{{find:/{f}/,replacement:'{r}'}},"
exps=lambda p:re.findall(r'export (?:const|function|default function) ([A-Z]\w*)',open(p).read())
drop=lambda deps:{k:v for k,v in deps.items() if k not in('next','react','react-dom','eslint','typescript','vite','storybook','prettier','server-only') and not k.startswith(('@types/','eslint','@next/','@mdx','@vercel/','@storybook','prettier','@ianvs'))}
SETUP='''import React from 'react';
export const setTheme=(t:string)=>{%s};
export const Wrap=({children}:any)=><div className="live-pad %s">{children}</div>;
'''
# --- Motion Primitives and prompt-kit share a layout
for lib,extra in(('mp',{'react':'^18.3.1','react-dom':'^18.3.1'}),('pk',{})):
    if not on(lib): continue
    R=S+lib+'/'; T=L+lib+'/src/'
    for d in('app','components','lib','hooks'):
        if os.path.isdir(R+d): cp(R+d,T+d,ignore=shutil.ignore_patterns('*.mdx','api'))
    for a,_,fs in os.walk(T):
        for f in fs:
            if f.endswith('.tsx'):
                t=open(a+'/'+f).read(); n=re.sub(r'(?<=["\'])/(?=(mp_|eb-27|avatars/|[a-z_]+_logo\.))','./',t); open(a+'/'+f,'w').write(n)
    D={}
    for s,*_ in items(lib):
        mdx=open(f'{R}app/docs/{s}/page.mdx').read(); v=[]
        imp={n:p for ns,p in re.findall(r"import \{([^}]+)\} from ['\"](\./[^'\"]+)['\"]",mdx) for n in [x.strip() for x in ns.split(',')] if n}
        dflt={n:p for n,p in re.findall(r"import (\w+) from ['\"]((?:\./|@/components/(?:core|prompt-kit))[^'\"]+)['\"]",mdx)}
        for n,p in dflt.items(): v.append(('Default',f"()=>import('{('./src/app/docs/'+s+'/'+p[2:]) if p[0]=='.' else './src/'+p[2:]}').then(m=>m.default)"))
        seen=set()
        for m in re.finditer(r'component=\{\s*<(\w+)',mdx):
            n=m[1]
            if n not in imp or n in seen: continue
            seen.add(n); hs=re.findall(r'^#{2,4} (.+)$',mdx[:m.start()],re.M); v.append((hs[-1][:60] if hs and v else 'Default',f"()=>import('./src/app/docs/{s}/{imp[n][2:]}').then(m=>m.{n})"))
        for n,p in imp.items():
            if n not in seen and os.path.exists(f'{T}app/docs/{s}/{p[2:]}.tsx') and 'metadata' not in n.lower(): v.append((label(n),f"()=>import('./src/app/docs/{s}/{p[2:]}').then(m=>m.{n})"))
        D[s]=v
    u=scan([T+'app/docs',T+'components',T+'lib']); d=drop(pick(R+'package.json',u|{'@tailwindcss/typography','tailwindcss-animate','tw-animate-css'}))
    write(lib,D,deps={**d,**extra},dev=TW,css="@import './src/app/globals.css';\n",cfg=cfg(lib,A('^@\\/',T)))
    open(L+lib+'/setup.tsx','w').write(SETUP%('','bg-white text-zinc-950 dark:bg-zinc-950 dark:text-zinc-50' if lib=='mp' else 'bg-background text-foreground'))
# --- Agent Elements
if on('ae'):
    R=S+'ae/'; T=L+'ae/src/'
    for d in('app','lib'): cp(R+d,T+d)
    src=open(R+'app/components/component-example-preview.tsx').read(); ids=re.findall(r'previewId === "([^"]+)"',src); D={}
    sc=open(R+'app/data/component-showcase.tsx').read(); names=re.findall(r'name: "([A-Z]\w+)"',sc[sc.index('COMPONENT_SHOWCASES'):])
    kb=lambda n:re.sub(r'(?<=[a-z])(?=[A-Z])','-',n).lower()
    for s,*_ in items('ae'):
        n=next((x for x in names if kb(x)==s),None); v=[]
        if n: v.append(('Default',f"()=>import('./src/app/data/component-showcase').then(m=>{{const s:any=m.COMPONENT_SHOWCASES.find((x:any)=>x.name==='{n}');return ()=><div style={{{{width:'100%',maxWidth:640,display:'grid',justifyItems:s.align==='center'||!s.align?'center':'stretch'}}}}>{{s.node}}</div>}})"))
        v+=[(label(i.split('/',1)[1]),f"()=>import('./src/app/components/component-example-preview').then(m=>()=><div style={{{{width:'100%',maxWidth:640}}}}><m.ComponentExamplePreview previewId='{i}'/></div>)") for i in dict.fromkeys(ids) if kb(i.split('/')[0])==s]
        D[s]=v
    u=scan([T+'app/data',T+'lib',T+'app/components'])|{'tw-animate-css','streamdown','shadcn'}
    write('ae',D,deps=drop(pick(R+'package.json',u)),dev=TW,css="@import './src/app/globals.css';\n@source './node_modules/streamdown/dist/*.js';\n",cfg=cfg('ae',A('^@\\/',T)))
    g=T+'app/globals.css'; t=open(g).read(); open(g,'w').write(re.sub(r'@source "../node_modules[^;]*;','',t))
    open(L+'ae/setup.tsx','w').write(SETUP%('','bg-background text-foreground'))
# --- Untitled UI
if on('untitled'):
    R=S+'untitled/'; T=L+'untitled/src/'
    for d in('components','hooks','utils','styles'): cp(R+d,T+d)
    F={'avatars':'base/avatar/avatar','badge-groups':'base/badges/badge-groups','badges':'base/badges/badges','button-groups':'base/button-group/button-group','buttons':'base/buttons/buttons','checkboxes':'base/checkbox/checkbox','credit-cards':'shared-assets/credit-card/credit-card','featured-icons':'foundations/featured-icon/featured-icon','inputs':'base/input/inputs','progress-indicators':'base/progress-indicators/progress-indicators','radio-buttons':'base/radio-buttons/radio-buttons','select':'base/select/select','multi-select':'base/select/select','sliders':'base/slider/slider','tags':'base/tags/tags','textareas':'base/textarea/textarea','toggles':'base/toggle/toggle','tooltips':'base/tooltip/tooltip','utility-buttons':'base/buttons/buttons','verification-code-inputs':'base/input/pin-input','activity-gauges':'application/charts/activity-gauges','calendars':'application/date-picker/date-picker','date-pickers':'application/date-picker/date-picker','carousels':'application/carousel/carousel','file-uploaders':'application/file-upload/file-upload','header-navigations':'application/app-navigation/header-navigation','sidebar-navigations':'application/app-navigation/sidebar-navigation','line-bar-charts':'application/charts/line-charts','loading-indicators':'application/loading-indicator/loading-indicator','pagination':'application/pagination/pagination','pie-charts':'application/charts/pie-charts','radar-charts':'application/charts/radar-charts','tables':'application/table/table','tabs':'application/tabs/tabs'}
    flt={'multi-select':lambda n:'MultiSelect' in n or 'Tags' in n,'select':lambda n:'MultiSelect' not in n,'utility-buttons':lambda n:'Utility' in n or 'CloseX' in n,'buttons':lambda n:'Utility' not in n and 'CloseX' not in n,'calendars':lambda n:'Calendar' in n,'date-pickers':lambda n:'Picker' in n}
    D={}
    def add(s,f,only=None):
        ns=[n for n in exps(f'{T}components/{f}.demo.tsx') if (not only or only(n)) and n not in('CarouselIndicator','CustomRadarChartTick')]
        ns=[n for n in ns if not(n+'Demo' in ns)] or ns
        return [(label(re.sub('Demo$','',n)) or 'Default',f"()=>import('./src/components/{f}.demo').then((m:any)=>{('()=><div style={{width:"100%",maxWidth:720,height:280}}><m.'+n+'/></div>') if 'charts/line' in f or 'charts/bar' in f else ('()=><div style={{width:320}}><m.'+n+'/></div>') if 'base/slider' in f else 'm.'+n})") for n in ns]
    for s,*_ in items('untitled'):
        if s in F: D[s]=add(s,F[s],flt.get(s))
    D['line-bar-charts']+=add('',"application/charts/bar-charts"); D['progress-indicators']+=add('','application/charts/progress-circles')
    X=lambda *a:[(l,f"()=>import('./extra').then(m=>m.{n})") for l,n in a]
    dd=[f[:-4] for f in sorted(os.listdir(T+'components/base/dropdown')) if f.startswith('dropdown-') and f.endswith('.tsx')]
    dx=lambda c:[(label(f.replace('dropdown-','').replace('context-menu-','')),f"()=>import('./src/components/base/dropdown/{f}').then((m:any)=>Object.values(m)[0])") for f in dd if ('context-menu' in f)==c]
    D['dropdowns']=dx(False); D['context-menus']=dx(True); D['modals']=X(('Default','ModalDemo')); D['drawers']=X(('Default','DrawerDemo')); D['empty-states']=X(('Default','EmptyDemo')); D['qr-codes']=X(('Default','QrDemo')); D['rating-badge-and-stars']=X(('Stars','StarsDemo'),('Badge','BadgeDemo'))
    u=scan([T+'components',T+'utils',T+'hooks'])|{'@tailwindcss/typography','tailwindcss-react-aria-components','tailwindcss-animate'}
    write('untitled',D,deps={**drop(pick(R+'package.json',u)),'react-is':'latest'},dev=TW,css="@import './src/styles/globals.css';\n",cfg=cfg('untitled',A('^@\\/',T)))
    open(L+'untitled/setup.tsx','w').write(SETUP%("document.documentElement.classList.toggle('dark-mode',t==='dark')",'bg-primary text-primary'))
# --- shadcn/ui and AI Elements
R=S+'shadcn/apps/v4/'
for lib in('shadcn','aiel'):
    if not on(lib): continue
    T=L+lib+'/src/'
    for d in('examples/base','registry/bases/base/ui','registry/bases/base/lib','registry/bases/base/hooks','registry/new-york-v4','registry/styles','lib','hooks','components'): cp(R+d,T+d)
    os.makedirs(T+'registry/icons',exist_ok=True)
    for f in os.listdir(R+'app'):
        if f.endswith('.css') and os.path.isfile(R+'app/'+f): os.makedirs(T+'app',exist_ok=True); shutil.copy(R+'app/'+f,T+'app/'+f)
    shutil.copy(R+'registry/icons/__lucide__.ts',T+'registry/icons/__lucide__.ts'); cp(S+'shadcn/packages/react/src',T+'shadcn-react'); cp(S+'shadcn/packages/helpers/src',T+'shadcn-helpers')
    for a,_,q in os.walk(T):
        for f in q:
            if f.endswith('.tsx'):
                t=open(a+'/'+f).read(); n=re.sub(r'(?<=["\'])/(?=avatars/)','./',t)
                if n!=t: open(a+'/'+f,'w').write(n)
    ics=set()
    for a,_,fs in os.walk(T):
        for f in fs:
            if f.endswith('.tsx'): ics|=set(re.findall(r'lucide="(\w+)"',open(a+'/'+f).read()))
    open(T+'icon-placeholder.tsx','w').write("import * as I from './lucide-used';\nexport const IconPlaceholder=({lucide,tabler,hugeicons,phosphor,remixicon,...p}:any)=>{const C=(I as any)[lucide];return C?<C {...p}/>:null};\n")
    open(T+'lucide-used.ts','w').write('export {'+','.join(sorted(ics))+"} from 'lucide-react';\n")
    fs=sorted(f[:-4] for f in os.listdir(T+'examples/base') if f.endswith('.tsx')); D={}; its=[i[0] for i in items(lib)]; every=[i[0] for i in items('shadcn')+items('aiel')]
    alias={'context-menu':'context-menu','data-table':'data-table','field':'field'}
    for s in its:
        v=[]
        for f in fs:
            if f.endswith('-rtl'): continue
            o=[x for x in every if f==x or f.startswith(x+'-')]
            if s=='context' and f.startswith('context-menu'): continue
            if not o or max(o,key=len)!=s: continue
            t=open(f'{T}examples/base/{f}.tsx').read(); st='rhea' if 'base-rhea' in t else 'nova'
            v.append(('Default' if f==s+'-demo' else label(f[len(s):]) ,f"()=>import('./src/examples/base/{f}').then((m:any)=>st('{st}',m.default??Object.values(m).find(x=>typeof x==='function')))"))
        v.sort(key=lambda x:x[0]!='Default'); D[s]=v
    g=open(T+'app/globals.css').read(); g=re.sub(r'@source [^;]*;\n','',g).replace('"./legacy-themes.css"','"./src/app/legacy-themes.css"')
    u=scan([T+'examples',T+'registry/bases',T+'shadcn-react'])|{'tw-animate-css','shadcn','streamdown','recharts','zod','@tailwindcss/typography'}
    al=A('^@\\/styles\\/(?:base|radix)-(nova|rhea)\\/ui(-rtl)?\\/',T+'registry/bases/base/ui/')+A('^@\\/app\\/\\(create\\)\\/components\\/icon-placeholder$',T+'icon-placeholder.tsx')+A('^@shadcn\\/react\\/([\\w-]+)$',T+'shadcn-react/$1/index.ts')+A('^@shadcn\\/helpers\\/([\\w-]+)$',T+'shadcn-helpers/$1/index.ts')+A('^@\\/',T)
    write(lib,D,head="const st=(s:string,C:any)=>{for(const x of['nova','rhea'])document.documentElement.classList.toggle('style-'+x,x===s);return C};",deps={**drop(pick(R+'package.json',u)),'react-is':'latest','@tanstack/ai':'0.40.0','@tanstack/ai-client':'0.20.0'},dev=TW,css=g+"\n@import './src/registry/styles/style-nova.css';\n@import './src/registry/styles/style-rhea.css';\n@source './node_modules/streamdown/dist/*.js';\n.live-pad>[data-slot=card],.live-pad>[data-slot=chart]{width:100%}\n",cfg=cfg(lib,al))
    # @import must come first
    c=open(L+lib+'/live.css').read(); im=re.findall(r'^@import [^;]+;$',c,re.M); c=re.sub(r'^@import [^;]+;\n?','',c,flags=re.M); open(L+lib+'/live.css','w').write('@layer ui-sdk;\n'+'\n'.join(im)+'\n'+c)
    open(L+lib+'/setup.tsx','w').write(SETUP%('','bg-background text-foreground')); print(sorted(u-set(drop(pick(R+'package.json',u)))))

# --- assistant-ui
if on('aui'):
    R=S+'aui/apps/docs/'; P=S+'aui/packages/ui/src/'; T=L+'aui/src/'
    for d in('components','lib','hooks','styles'):
        if os.path.isdir(R+d): cp(R+d,T+d,ignore=shutil.ignore_patterns('*.test.tsx','*.test.ts','xulux'))
    cp(P,T+'pkg',ignore=shutil.ignore_patterns('*.test.tsx','vue')); UI=P+'components/react/ui/'; cp(UI+'radix',T+'uimix'); shutil.copytree(UI+'base',T+'uimix',dirs_exist_ok=True)
    if os.path.isdir(S+'aui/packages/docs-theme'): cp(S+'aui/packages/docs-theme',T+'docs-theme',ignore=shutil.ignore_patterns('node_modules'))
    for a,_,fs in os.walk(T):
        for f in fs:
            if f.endswith(('.tsx','.ts')):
                t=open(a+'/'+f).read(); n=re.sub(r'(?<=["\'])/(?=(media|icons|screenshot|favicon)/)','./',t)
                if n!=t: open(a+'/'+f,'w').write(n)
    g=T+'styles/globals.css'; t=open(g).read(); open(g,'w').write(t.replace('@assistant-ui/docs-theme/','../docs-theme/styles/'))
    for a,_,fs in os.walk(T):
        for f in fs:
            if f.endswith('.css'):
                t=open(a+'/'+f).read(); open(a+'/'+f,'w').write(t.replace('@fumadocs/tailwind/typography','@tailwindcss/typography').replace('@import "@farming-labs/theme/shadcn/css";',''))
    s_=open(R+'components/pages/elements/element-demos.tsx').read(); s_=s_[s_.index('HANDWRITTEN_DEMOS'):]
    E=re.findall(r'''^  "?([\w/-]+)"?: guardLazy\(\s*dynamic\(\s*\(\) =>\s*import\(\s*"([^"]+)"\s*\)\.then\(\s*\(?(?:\w+|\{[^}]*\})\)?\s*=>\s*(?:\w+\.)?(\w+)''',s_,re.M); D={}
    for k_,p,n in E:
        b=k_.split('/')[0]; D.setdefault(b,[])
        D[b].append((label(k_.split('/',1)[1]) if '/' in k_ else 'Default',f"()=>import('{p}').then((m:any)=>m.{n})",n))
    for b,v in D.items():  # the bare entry repeats one of its variants
        if len(v)>1 and v[0][0]=='Default' and any(x[1]==v[0][1] for x in v[1:]): v=v[1:]
        D[b]=[x[:2] for x in v]
    X='\\/'; al=(A('^@\\/components\\/ui\\/radix\\/',T+'pkg/components/react/ui/radix/')+A('^@\\/components\\/ui\\/',T+'uimix/')+A('^@\\/components\\/icons\\/(discord|github|grok)$',T+'pkg/components/react/icons/$1')+A('^@\\/lib\\/utils$',T+'pkg/lib/utils')+A('^@\\/hooks\\/(use-mobile|use-copy-to-clipboard|use-attachment-src)$',T+'pkg/hooks/$1')
      +(A('^@\\/components\\/assistant-ui\\/elements\\/markdown-text$',T+'components/assistant-ui/elements/markdown-text') if os.path.exists(T+'components/assistant-ui/elements/markdown-text.tsx') else '')+A('^@\\/components\\/assistant-ui\\/',T+'pkg/components/react/assistant-ui/')+A('^@assistant-ui\\/ui\\/',T+'pkg/')+A('^@assistant-ui\\/docs-theme\\/',T+'docs-theme/src/')+A('^@\\/',T))
    u=scan([T+'components/demo',T+'components/pages/docs/samples',T+'pkg'])|{'katex','remark-math','rehype-katex','remark-gfm','tw-animate-css','tw-shimmer','tailwind-scrollbar','@tailwindcss/typography','tailwindcss-animate','diff','parse-diff','@tailwindcss/typography','streamdown'}
    deps=drop(pick(R+'package.json',u)); 
    for k_ in u:
        if k_ not in deps and (k_.startswith('@assistant-ui/') and k_ not in('@assistant-ui/ui','@assistant-ui/docs-theme') or k_ in('katex','remark-math','rehype-katex','remark-gfm','@tailwindcss/typography','tailwind-scrollbar','diff','parse-diff','assistant-stream','assistant-cloud','heat-graph','generative-frame','tw-shimmer','diagrammatic')): deps[k_]='latest'
    ok=lambda k_:subprocess.run(['npm','view',k_,'version'],capture_output=True).returncode==0
    deps={k_:v for k_,v in deps.items() if v!='latest' or ok(k_)}
    deps['react-is']='latest'; print(sorted(u-set(deps)))
    write('aui',D,deps=deps,dev=TW,css="@import './src/styles/globals.css';\n",cfg=cfg('aui',al)); open(L+'aui/setup.tsx','w').write(SETUP%('','bg-background text-foreground'))
