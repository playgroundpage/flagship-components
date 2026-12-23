{
const $=i=>document.getElementById(i),E=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt()+';');
const FM=Object.fromEntries(FAMS.map(f=>[f[0],f])),LM=Object.fromEntries(LIBS.map(l=>[l.id,l]));
const agentLibs=['aiel','aui','ae','pk'];
// Assign each component to a family; agent libraries try agent families first.
const FIX={'ae--edit-tool':'diff','ae--search-tool':'citation','ae--subagent-tool':'agents','ae--thinking-tool':'reasoning','ae--agent-chat':'message','aria--ColorSlider':'color','salt--toggletip':'popover','blueprint--file-input':'upload','mp--progressive-blur':'motion','untitled--messaging':'message','untitled--progress-steps':'steps','blueprint--entity-title':'card'};
const famOf=(l,s)=>{if(FIX[l.id+'--'+s])return FIX[l.id+'--'+s];const k=s.replace(/([a-z])([A-Z])/g,'$1-$2').toLowerCase();
  if(l.id==='ag')return /spark|chart/.test(k)?'chart':'grid';
  if(l.id==='shadcn'&&k==='questionnaire')return'approval';
  const A=FAMS.filter(f=>f[2]==='Agent'),B=FAMS.filter(f=>f[2]!=='Agent');
  const f=(agentLibs.includes(l.id)?[...A,...B]:[...B,...A]).find(f=>f[3].test(k));
  return l.id==='mp'?(f&&f[2]!=='Agent'&&!/text|cursor|infinite/.test(k)?f[0]:'motion'):f?f[0]:null};
const ALL=LIBS.flatMap(l=>l.items.map(([s,n,url,cmd,v])=>({key:l.id+'--'+s,s,n,url,cmd,v,l,f:famOf(l,s)})));
const KM=Object.fromEntries(ALL.map(c=>[c.key,c]));
const ls={get(k,d){try{return JSON.parse(localStorage.getItem('fci-'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('fci-'+k,JSON.stringify(v))}catch{}}};

let picks=ls.get('picks',{}),pend=ls.get('pend',{}),ui=Object.assign({q:'',cat:'All',lib:'',pat:''},ls.get('ui',{})),name=ls.get('name','Untitled flagship'),open=null,db=null,ready=false;
const keep=()=>{ls.set('picks',picks);ls.set('pend',pend);ls.set('name',name)};

// Saving: local first, then one document per pick.
const chain={},say=t=>$('st').textContent=t;
const push=k=>{pend[k]=1;keep();if(ready)flush(k)};
const flush=k=>chain[k]=(chain[k]||Promise.resolve()).then(async()=>{if(!pend[k])return;delete pend[k];
  try{say('Saving');if(k==='~name')await db.doc('meta/project').set({name});else if(picks[k])await db.doc('picks/'+k).set({...picks[k]});else await db.doc('picks/'+k).delete();say('Saved')}
  catch{pend[k]=1;say('Saved on this device only')}keep()});
(async()=>{try{db=await window.claude?.use?.('db')}catch{}
  if(!db){say('Saved on this device only');return}
  db.collection('picks').onSnapshot(s=>{if(s.metadata?.fromCache)return;
    const n={};s.docs.forEach(d=>{const v=d.data();if(KM[d.id])n[d.id]={role:v.role,note:v.note||'',at:v.at||0}});
    for(const k in pend)if(k!=='~name'){if(picks[k])n[k]=picks[k];else delete n[k]}
    const same=JSON.stringify(Object.entries(n).sort())===JSON.stringify(Object.entries(picks).sort());picks=n;keep();
    if(!ready){ready=true;Object.keys(pend).forEach(flush)}
    if(!same){count();if(!document.activeElement?.matches('textarea.n'))project();list();if(open)side()}
  },()=>say('Saved on this device only'));
  db.doc('meta/project').onSnapshot(s=>{if(s.exists&&!pend['~name']&&document.activeElement!==$('pn')){name=s.data().name||name;$('pn').value=name;keep()}},()=>{})})();

// Search: every word must match name, library, family or its synonyms; names rank first.
const hay=c=>c.h??=[c.n,c.s,c.l.name,c.l.maker,c.f&&FM[c.f][1],c.f&&FM[c.f][2],c.f&&FM[c.f][4]].join(' ').toLowerCase();
const words=()=>ui.q.toLowerCase().trim().split(/\s+/).filter(Boolean);
const hits=()=>{const w=words();return ALL.filter(c=>(ui.cat==='All'||c.f&&FM[c.f][2]===ui.cat)&&(!ui.lib||c.l.id===ui.lib)&&w.every(x=>hay(c).includes(x)))
  .map((c,i)=>[w.length&&w.every(x=>c.n.toLowerCase().includes(x))?0:1,i,c]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(x=>x[2])};
const pickBtn=c=>`<button class="btn ${picks[c.key]?'on':''}" data-pick="${c.key}" aria-pressed="${!!picks[c.key]}">${picks[c.key]?'In project':'Add'}</button>`;
const dark=()=>{const t=document.documentElement.dataset.theme;return t?t==='dark':matchMedia('(prefers-color-scheme:dark)').matches};
const img=(c,lazy=1)=>`<img class="th" ${lazy?'loading="lazy" decoding="async"':''} width="560" height="364" alt="" src="live/thumbs/${c.l.id}/${c.s}.${dark()?'d':'l'}.webp">`;
const card=(c,x='')=>`<article class="c">${img(c)}${picks[c.key]?'<span class="in">In project</span>':''}<h3><button data-open="${c.key}">${E(c.n)}</button></h3><p class="muted sm">${E(c.l.name)}${x?'':`, ${c.v.length} demo${c.v.length>1?'s':''}`}</p>${x}</article>`;
let H=[],shownTo=0,lastF=null;
const more=(k=60)=>{const out=[];for(const c of H.slice(shownTo,shownTo+k)){if(c.f!==lastF){lastF=c.f;const n=H.filter(x=>x.f===c.f).length;out.push(`<div class="gh"><h2>${c.f?FM[c.f][1]:'Other components'}</h2><span class="muted sm">${n}</span></div>`)}out.push(card(c))}shownTo+=k;$('list').insertAdjacentHTML('beforeend',out.join(''))};
const list=()=>{const n=Math.max(60,shownTo);shownTo=0;lastF=null;$('list').innerHTML=H.length?'':`<p style="padding:16px 0;grid-column:1/-1">Nothing matches “${E(ui.q)}”. Try a broader word such as “table”, or clear the filters.</p>`;more(n)};
const FO=Object.fromEntries(FAMS.map((f,i)=>[f[0],i]));
const index=()=>{shownTo=0;const w=words(),r=f=>!w.length||!f?0:w.every(x=>FM[f][1].toLowerCase().includes(x))?0:w.every(x=>FM[f][4].includes(x))?1:2;
  H=hits().filter(c=>!ui.pat||c.f===ui.pat).map((c,i)=>[r(c.f),FO[c.f]??99,i,c]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]||a[2]-b[2]).map(x=>x[3]);ls.set('ui',{q:ui.q,cat:ui.cat,lib:ui.lib,pat:ui.pat});
  $('ln').textContent=H.length===ALL.length?`${ALL.length} components, ${ALL.reduce((a,c)=>a+c.v.length,0).toLocaleString('en-GB')} live demos`:`${H.length} of ${ALL.length} components`;list();
  const ch=(id,arr,cur,k)=>$(id).innerHTML=arr.map(([v,t])=>`<button data-${k}="${v}" aria-pressed="${v===cur}">${E(t)}</button>`).join('');
  ch('cats',['All','Agent','Data','Inputs','Actions','Overlays','Feedback','Navigation','Layout'].map(x=>[x,x]),ui.cat,'cat');ch('libsf',[['','Every library'],...LIBS.map(l=>[l.id,l.name])],ui.lib,'lib');
  $('pats').hidden=ui.cat==='All';ch('pats',[['','All '+ui.cat.toLowerCase()],...FAMS.filter(f=>f[2]===ui.cat).map(f=>[f[0],f[1]])],ui.pat,'pat')};
const count=()=>{const n=Object.keys(picks).filter(k=>KM[k]).length;$('cnt').textContent=n?`(${n})`:''};

// Viewer: each preview is this site's own page at live/<library>/, one frame per component.
let view_={th:null,w:'100%',a:null,b:null};
const src=(c,i)=>`live/${c.l.id}/index.html#${encodeURIComponent(c.s)}/${i}/${view_.th||(dark()?'dark':'light')}`;
const frame=(slot)=>{const {c,i}=view_[slot],d=document.createElement('div');d.className='fr';d.dataset.slot=slot;d.innerHTML=img(c,0).replace('class="th" ','')+`<div class="er"><p>This demo didn’t load.</p><button class="btn" data-retry="${slot}">Try again</button></div>`;
  const f=document.createElement('iframe');f.title=`${c.n} from ${c.l.name}, live demo`;f.src=src(c,i);d.append(f);clearTimeout(view_[slot].t);view_[slot].t=setTimeout(()=>{if(!d.classList.contains('ok'))d.classList.add('bad')},20000);return d};
const stage=()=>{const s=$('stage');s.innerHTML='';s.classList.toggle('two',!!view_.b);s.style.setProperty('--fw',view_.w);
  for(const k of['a','b'])if(view_[k]){const w=document.createElement('div');if(view_.b){w.innerHTML=`<div class="fl"><span><b>${E(view_[k].c.n)}</b> ${E(view_[k].c.l.name)}</span>${k==='b'?'<button class="btn" id="uc">Stop comparing</button>':''}</div>`}w.append(frame(k));s.append(w)}};
addEventListener('message',e=>{if(e.origin!==location.origin||!e.data?.live)return;const f=[...document.querySelectorAll('.fr iframe')].find(x=>x.contentWindow===e.source);if(!f)return;if(e.data.state==='ok')f.parentNode.classList.add('ok');if(e.data.state==='missing')f.parentNode.classList.add('bad');if(e.data.state==='error')f.parentNode.classList.add('ok')});
const seg=()=>{document.querySelectorAll('[data-w]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.w===view_.w));const t=view_.th||(dark()?'dark':'light');document.querySelectorAll('[data-t]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.t===t))};
const side=()=>{const c=view_.a.c,f=FM[c.f],sib=ALL.filter(x=>x.f===c.f&&x!==c&&c.f);$('da').innerHTML=pickBtn(c);
  $('di').innerHTML=`<div>${sib.length?`<h3>${f[1]} in ${new Set(ALL.filter(x=>x.f===c.f).map(x=>x.l.id)).size} libraries</h3><div class="cards">${sib.map(x=>card(x,`<button class="btn" data-cmp="${x.key}">Compare</button>`)).join('')}</div>`:'<p class="muted">Nothing else in the index follows this pattern.</p>'}</div>
  <div>${f?`<h3>What a flagship version gets right</h3><ul style="margin-bottom:24px">${f[5].map(x=>`<li>${x}</li>`).join('')}</ul>`:''}${c.cmd?`<h3>Install</h3><div class="cmd"><code>${E(c.cmd)}</code><button data-copy="${E(c.cmd)}">Copy</button></div>`:''}<dl><dt>Library</dt><dd>${E(c.l.name)}</dd><dt>Maker</dt><dd>${E(c.l.maker)}</dd><dt>Licence</dt><dd>${E(c.l.lic)}</dd><dt>Built on</dt><dd>${E(c.l.base)}</dd></dl></div>`};
const detail=(k,i=0)=>{const c=KM[k];if(!c)return;const same=open===k;open=k;if(!same||!view_.a)view_.b=null;view_.a={c,i};$('dh').textContent=c.n;$('dl').textContent=c.l.name;$('dv').innerHTML=c.v.map((x,n)=>`<option value="${n}">${E(x)}</option>`).join('');$('dv').value=i;$('dv').disabled=c.v.length<2;
  const p=H.indexOf(c);$('pv').disabled=p<1;$('nx').disabled=p<0||p>=H.length-1;stage();seg();side();if(!$('d').open)$('d').showModal();$('dw').scrollTop=0};
const go=k=>{const h='#c-'+k;if(location.hash===h)detail(k);else if($('d').open)history.replaceState(null,'',h),detail(k);else location.hash=h};
const step=n=>{const p=H.indexOf(view_.a.c)+n;if(H[p])go(H[p].key)};
new IntersectionObserver(e=>{if(e[0].isIntersecting&&shownTo<H.length)more()},{rootMargin:'900px'}).observe($('end'));

const ROLES=['Study','Build on','Surpass'];
const SETS=[['Agent workspace','Plans, approvals, tool calls and evidence','aiel--plan aui--approval-card ae--subagent-tool aui--trace-waterfall aiel--inline-citation aui--reviewable-diff aiel--prompt-input'],
['Trading blotter','Live grid, instrument search, amounts and alerts','ag--data-update-high-frequency ag--column-pinning salt--combo-box aria--NumberField salt--toast blueprint--omnibar shadcn--resizable'],
['Regulated onboarding','Forms, steps, dates and documents','aria--Wizard salt--form-field aria--DatePicker aui--elicitation-form salt--file-drop-zone base--dialog']];
const groups=()=>{const g={};Object.keys(picks).filter(k=>KM[k]).sort((a,b)=>picks[a].at-picks[b].at).forEach(k=>(g[KM[k].f||'other']??=[]).push(KM[k]));return g};
const project=()=>{const g=groups(),ks=Object.keys(g);$('cb').hidden=$('sb').hidden=!ks.length;if(!ks.length)$('brief').hidden=true;
  $('proj').innerHTML=ks.length?ks.map(k=>`<section class="grp"><div>${g[k].map(c=>`<div class="c" style="margin-bottom:12px">${img(c)}<h3><button data-open="${c.key}">Open ${E(c.n)}</button></h3></div>`).join('')}</div><div><h3 style="margin-bottom:14px">${FM[k]?FM[k][1]:'Other components'}</h3>${g[k].map(c=>`<div class="pick"><div class="t"><span><b>${E(c.n)}</b> <span class="muted">${E(c.l.name)}</span></span><button class="btn" data-pick="${c.key}">Remove</button></div><div class="seg" role="group" aria-label="Role for ${E(c.n)}">${ROLES.map(r=>`<button data-role="${r}" data-k="${c.key}" aria-pressed="${picks[c.key].role===r}">${r}</button>`).join('')}</div><textarea class="n" id="n-${c.key}" data-note="${c.key}" aria-label="Note on ${E(c.n)}" placeholder="What to keep, and what yours does better">${E(picks[c.key].note)}</textarea></div>`).join('')}</div></section>`).join('')
  :`<p style="padding-top:14px;max-width:60ch">Nothing collected yet. Add components from the index, or start from a set and edit it.</p><div class="start">${SETS.map((s,i)=>`<button data-set="${i}"><b>${s[0]}</b>${s[1]}</button>`).join('')}</div>`;if(!$('brief').hidden)$('brief').textContent=brief()};
const brief=()=>{const g=groups(),libs=[...new Set(Object.keys(picks).filter(k=>KM[k]).map(k=>KM[k].l))];
  return`# ${name}\n\nBuild original flagship components. References marked Study or Surpass are for learning only: don't copy their code or visual design. Build on means the library may be a dependency, within its licence.\n\n`+Object.entries(g).map(([k,cs])=>`## ${FM[k]?FM[k][1]:'Other components'}\n\n${FM[k]?'Quality bar:\n'+FM[k][5].map(x=>'- '+x).join('\n')+'\n\n':''}References:\n${cs.map(c=>`- ${picks[c.key].role}: ${c.n} (${c.l.name}) ${c.url}${c.cmd&&picks[c.key].role==='Build on'?`\n  Install: ${c.cmd}`:''}${picks[c.key].note?`\n  Note: ${picks[c.key].note.replace(/\n/g,' ')}`:''}`).join('\n')}\n`).join('\n')+`\n## Every component\n\n- Default, hover, focus, pressed, busy, disabled, error and empty states\n- Full keyboard use, screen reader names and WCAG 2.2 AA contrast\n- Light, dark and compact density from shared tokens\n- Reduced motion, 200% zoom, long text and slow data\n\n## Licences to check\n\n${libs.map(l=>`- ${l.name}: ${l.lic}`).join('\n')}\n`};
const copy=async(b,t)=>{const o=b.dataset.o??=b.textContent;try{await navigator.clipboard.writeText(t);b.textContent='Copied'}catch{b.textContent='Copy failed';if(b.id==='cb'){$('brief').hidden=false;$('brief').textContent=t}}setTimeout(()=>b.textContent=o,1600)};
const add=(k,role='Study')=>{picks[k]={role,note:'',at:Date.now()+Object.keys(picks).length};push(k)};

$('libs').innerHTML=LIBS.map(l=>`<article class="lib"><div><h3>${E(l.name)}</h3><span class="muted">${E(l.maker)}</span><br><button class="btn" style="margin-top:10px" data-lib="${l.id}" data-jump="1">Browse components</button></div><div>${E(l.note)}</div><div class="sm">${E(l.lic)}<br><span class="muted">${E(l.base)}<br>Repository updated ${new Date(l.date+'T12:00').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})}</span></div><div class="big">${l.items.length}</div></article>`).join('');
$('sub').textContent=`${ALL.length} real components from ${LIBS.length} libraries, all running here. Try them, compare two side by side, and collect what your project has to beat.`;

let base='index';
const view=()=>{const h=location.hash.slice(1);if(h.startsWith('c-')&&KM[h.slice(2)]){if($('v-index').hidden&&$('v-project').hidden&&$('v-libraries').hidden)tab(base);detail(h.slice(2));return}if($('d').open)$('d').close();tab(['project','libraries'].includes(h)?h:'index')};
const tab=v=>{base=v;for(const x of['index','project','libraries'])$('v-'+x).hidden=x!==v;document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));if(v==='project')project()};
addEventListener('hashchange',view);
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.open)go(d.open);
  else if(d.cat){ui.cat=d.cat;ui.pat='';const x=$('cats').scrollLeft;index();$('cats').scrollLeft=x}
  else if(d.pat!==undefined){ui.pat=d.pat;const x=$('pats').scrollLeft;index();$('pats').scrollLeft=x}
  else if(d.lib!==undefined){ui.lib=d.lib;if(d.jump){ui.q='';$('q').value='';ui.cat='All';ui.pat='';location.hash='index';scrollTo(0,0)}const x=$('libsf').scrollLeft;index();$('libsf').scrollLeft=x}
  else if(d.w){view_.w=d.w;$('stage').style.setProperty('--fw',d.w);seg()}
  else if(d.t){view_.th=d.t;seg();stage()}
  else if(d.cmp){view_.b={c:KM[d.cmp],i:0};stage();$('dw').scrollTo({top:0,behavior:'smooth'})}
  else if(d.retry||b.id==='rl')stage();
  else if(b.id==='uc'){view_.b=null;stage()}
  else if(b.id==='pv')step(-1);else if(b.id==='nx')step(1);
  else if(d.pick){const k=d.pick;if(picks[k]){delete picks[k];push(k)}else add(k);count();if(b.closest('#proj'))project();list();if(open){$('da').innerHTML=pickBtn(KM[open]);$('da').firstChild.focus()}}
  else if(d.copy)copy(b,d.copy);
  else if(d.role){picks[d.k]={...picks[d.k],role:d.role};push(d.k);b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));if(!$('brief').hidden)$('brief').textContent=brief()}
  else if(d.set){SETS[d.set][2].split(' ').forEach(k=>add(k));count();project();list()}
  else if(b.id==='cb')copy(b,brief());
  else if(b.id==='sb'){const p=$('brief');p.hidden=!p.hidden;p.textContent=brief();b.textContent=p.hidden?'Preview brief':'Hide brief'}
  else if(b.id==='dx')$('d').close()});
$('d').addEventListener('click',e=>{if(e.target===$('d'))$('d').close()});$('d').addEventListener('close',()=>{open=null;view_.a=view_.b=null;$('stage').innerHTML='';if(location.hash.startsWith('#c-'))history.replaceState(null,'','#'+base)});
$('dv').addEventListener('change',()=>{view_.a.i=+$('dv').value;stage()});
$('d').addEventListener('keydown',e=>{if(/INPUT|SELECT|TEXTAREA/.test(e.target.tagName))return;if(e.key==='ArrowRight')step(1);if(e.key==='ArrowLeft')step(-1)});
matchMedia('(prefers-color-scheme:dark)').addEventListener('change',()=>{list();project()});
let t,tn={};
$('q').addEventListener('input',()=>{ui.q=$('q').value;clearTimeout(t);t=setTimeout(()=>{if($('v-index').hidden)location.hash='index';index()},90)});
document.addEventListener('input',e=>{const k=e.target.dataset?.note;if(k&&picks[k]){picks[k]={...picks[k],note:e.target.value};keep();clearTimeout(tn[k]);tn[k]=setTimeout(()=>push(k),600)}});
$('pn').addEventListener('input',()=>{name=$('pn').value.trim()||'Untitled flagship';keep();clearTimeout(tn['~']);tn['~']=setTimeout(()=>push('~name'),600)});
$('q').value=ui.q;$('pn').value=name;index();count();tab('index');view();
}
