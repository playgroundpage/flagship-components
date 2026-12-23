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
const ALL=LIBS.flatMap(l=>l.items.map(([s,n,url,cmd])=>({key:l.id+'--'+s,s,n,url,cmd,l,f:famOf(l,s)})));
const KM=Object.fromEntries(ALL.map(c=>[c.key,c]));
const ls={get(k,d){try{return JSON.parse(localStorage.getItem('fci-'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('fci-'+k,JSON.stringify(v))}catch{}}};

let picks=ls.get('picks',{}),pend=ls.get('pend',{}),ui=Object.assign({q:'',cat:'All',lib:'',n:40},ls.get('ui',{}),{n:40}),name=ls.get('name','Untitled flagship'),open=null,db=null,ready=false;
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
    if(!same){count();if(!document.activeElement?.matches('textarea.n'))project();list();if(open)detail(open)}
  },()=>say('Saved on this device only'));
  db.doc('meta/project').onSnapshot(s=>{if(s.exists&&!pend['~name']&&document.activeElement!==$('pn')){name=s.data().name||name;$('pn').value=name;keep()}},()=>{})})();

// Search: every word must match name, library, family or its synonyms; names rank first.
const hay=c=>c.h??=[c.n,c.s,c.l.name,c.l.maker,c.f&&FM[c.f][1],c.f&&FM[c.f][2],c.f&&FM[c.f][4]].join(' ').toLowerCase();
const words=()=>ui.q.toLowerCase().trim().split(/\s+/).filter(Boolean);
const hits=()=>{const w=words();return ALL.filter(c=>(ui.cat==='All'||c.f&&FM[c.f][2]===ui.cat)&&(!ui.lib||c.l.id===ui.lib)&&w.every(x=>hay(c).includes(x)))
  .map((c,i)=>[w.length&&w.every(x=>c.n.toLowerCase().includes(x))?0:1,i,c]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(x=>x[2])};
const pickBtn=c=>`<button class="btn ${picks[c.key]?'on':''}" data-pick="${c.key}" aria-pressed="${!!picks[c.key]}">${picks[c.key]?'In project':'Add'}</button>`;
const row=(c,cmd)=>`<div class="row"><div><b>${E(c.n)}</b><br><span class="muted sm">${E(c.l.name)}, ${E(c.l.lic)}</span></div><div class="a"><a class="btn" href="${E(c.url)}" target="_blank" rel="noopener">Docs</a>${pickBtn(c)}</div>${cmd&&c.cmd?`<div class="cmd"><code>${E(c.cmd)}</code><button data-copy="${E(c.cmd)}">Copy</button></div>`:''}</div>`;
const spec=f=>`<div class="s">${f[6]}</div>`;
let H=[];
const list=()=>{$('list').innerHTML=H.slice(0,ui.n).map(c=>row(c)).join('')||`<p style="padding:16px 0">Nothing matches “${E(ui.q)}”. Try a broader word such as “table”, or clear the filters.</p>`;$('more').hidden=H.length<=ui.n};
const index=()=>{H=hits();ls.set('ui',{q:ui.q,cat:ui.cat,lib:ui.lib});
  const by={};H.forEach(c=>c.f&&(by[c.f]??=[]).push(c));
  let fs=FAMS.filter(f=>by[f[0]]);const w=words();
  if(w.length)fs=fs.map((f,i)=>[w.every(x=>f[1].toLowerCase().includes(x))?0:w.every(x=>f[4].includes(x))?1:2,i,f]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(x=>x[2]);
  $('fams').innerHTML=fs.map(f=>{const n=by[f[0]].length,l=new Set(by[f[0]].map(c=>c.l.id)).size;return`<article class="fam"><div class="tray" inert aria-hidden="true">${spec(f)}</div><h3><button data-fam="${f[0]}">${f[1]}</button></h3><p class="muted sm">${n} component${n>1?'s':''} in ${l} ${l>1?'libraries':'library'}</p></article>`}).join('');
  $('lt').textContent=w.length||ui.lib||ui.cat!=='All'?'Matching components':'All components';$('ln').textContent=H.length+' of '+ALL.length;list();
  const ch=(id,arr,cur,k)=>$(id).innerHTML=arr.map(([v,t])=>`<button data-${k}="${v}" aria-pressed="${v===cur}">${E(t)}</button>`).join('');
  ch('cats',['All','Agent','Data','Inputs','Actions','Overlays','Feedback','Navigation','Layout'].map(x=>[x,x]),ui.cat,'cat');ch('libsf',[['','Every library'],...LIBS.map(l=>[l.id,l.name])],ui.lib,'lib')};
const count=()=>{const n=Object.keys(picks).length;$('cnt').textContent=n?`(${n})`:''};

const detail=id=>{const f=FM[id];open=id;$('dh').textContent=f[1];$('ds').innerHTML=spec(f);$('dp').innerHTML=f[5].map(x=>`<li>${x}</li>`).join('');
  const c=ALL.filter(c=>c.f===id);$('di').innerHTML=`<h3>${c.length} to compare</h3>`+c.map(x=>row(x,1)).join('');if(!$('d').open){$('d').showModal();$('d').scrollTop=0}};

const ROLES=['Study','Build on','Surpass'];
const SETS=[['Agent workspace','Plans, approvals, tool calls and evidence','aiel--plan aui--approval-card ae--subagent-tool aui--trace-waterfall aiel--inline-citation aui--reviewable-diff aiel--prompt-input'],
['Trading blotter','Live grid, instrument search, amounts and alerts','ag--data-update-high-frequency ag--cell-selection salt--combo-box aria--NumberField salt--toast blueprint--omnibar shadcn--resizable'],
['Regulated onboarding','Forms, steps, dates and documents','aria--Wizard salt--form-field aria--DatePicker aui--elicitation-form salt--file-drop-zone base--dialog']];
const groups=()=>{const g={};Object.keys(picks).filter(k=>KM[k]).sort((a,b)=>picks[a].at-picks[b].at).forEach(k=>(g[KM[k].f||'other']??=[]).push(KM[k]));return g};
const project=()=>{const g=groups(),ks=Object.keys(g);$('cb').hidden=$('sb').hidden=!ks.length;if(!ks.length)$('brief').hidden=true;
  $('proj').innerHTML=ks.length?ks.map(k=>`<section class="grp">${FM[k]?`<div><div class="tray" inert aria-hidden="true">${spec(FM[k])}</div></div>`:'<div></div>'}<div><h3 style="margin-bottom:14px">${FM[k]?FM[k][1]:'Other components'}</h3>${g[k].map(c=>`<div class="pick"><div class="t"><span><b>${E(c.n)}</b> <span class="muted">${E(c.l.name)}</span></span><button class="btn" data-pick="${c.key}">Remove</button></div><div class="seg" role="group" aria-label="Role for ${E(c.n)}">${ROLES.map(r=>`<button data-role="${r}" data-k="${c.key}" aria-pressed="${picks[c.key].role===r}">${r}</button>`).join('')}</div><textarea class="n" id="n-${c.key}" data-note="${c.key}" aria-label="Note on ${E(c.n)}" placeholder="What to keep, and what yours does better">${E(picks[c.key].note)}</textarea></div>`).join('')}</div></section>`).join('')
  :`<p style="padding-top:14px;max-width:60ch">Nothing collected yet. Add components from the index, or start from a set and edit it.</p><div class="start">${SETS.map((s,i)=>`<button data-set="${i}"><b>${s[0]}</b>${s[1]}</button>`).join('')}</div>`;if(!$('brief').hidden)$('brief').textContent=brief()};
const brief=()=>{const g=groups(),libs=[...new Set(Object.keys(picks).filter(k=>KM[k]).map(k=>KM[k].l))];
  return`# ${name}\n\nBuild original flagship components. References marked Study or Surpass are for learning only: don't copy their code or visual design. Build on means the library may be a dependency, within its licence.\n\n`+Object.entries(g).map(([k,cs])=>`## ${FM[k]?FM[k][1]:'Other components'}\n\n${FM[k]?'Quality bar:\n'+FM[k][5].map(x=>'- '+x).join('\n')+'\n\n':''}References:\n${cs.map(c=>`- ${picks[c.key].role}: ${c.n} (${c.l.name}) ${c.url}${c.cmd&&picks[c.key].role==='Build on'?`\n  Install: ${c.cmd}`:''}${picks[c.key].note?`\n  Note: ${picks[c.key].note.replace(/\n/g,' ')}`:''}`).join('\n')}\n`).join('\n')+`\n## Every component\n\n- Default, hover, focus, pressed, busy, disabled, error and empty states\n- Full keyboard use, screen reader names and WCAG 2.2 AA contrast\n- Light, dark and compact density from shared tokens\n- Reduced motion, 200% zoom, long text and slow data\n\n## Licences to check\n\n${libs.map(l=>`- ${l.name}: ${l.lic}`).join('\n')}\n`};
const copy=async(b,t)=>{const o=b.dataset.o??=b.textContent;try{await navigator.clipboard.writeText(t);b.textContent='Copied'}catch{b.textContent='Copy failed';if(b.id==='cb'){$('brief').hidden=false;$('brief').textContent=t}}setTimeout(()=>b.textContent=o,1600)};
const add=(k,role='Study')=>{picks[k]={role,note:'',at:Date.now()+Object.keys(picks).length};push(k)};

$('libs').innerHTML=LIBS.map(l=>`<article class="lib"><div><h3><a href="${E(l.home)}" target="_blank" rel="noopener">${E(l.name)}</a></h3><span class="muted">${E(l.maker)}</span></div><div>${E(l.note)}</div><div class="sm">${E(l.lic)}<br><span class="muted">${E(l.base)}<br>Repository updated ${new Date(l.date+'T12:00').toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})}</span></div><div class="big">${l.items.length}</div></article>`).join('');
$('sub').textContent=`Search ${ALL.length} components from ${LIBS.length} libraries, compare who does it best, then collect what your project has to beat.`;

const view=()=>{const v=['project','libraries'].includes(location.hash.slice(1))?location.hash.slice(1):'index';for(const x of['index','project','libraries'])$('v-'+x).hidden=x!==v;document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+v?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));if(v==='project')project()};
addEventListener('hashchange',view);
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;
  if(d.fam)detail(d.fam);
  else if(d.cat){ui.cat=d.cat;ui.n=40;const x=$('cats').scrollLeft;index();$('cats').scrollLeft=x}
  else if(d.lib!==undefined){ui.lib=d.lib;ui.n=40;const x=$('libsf').scrollLeft;index();$('libsf').scrollLeft=x}
  else if(d.pick){const k=d.pick;if(picks[k]){delete picks[k];push(k)}else add(k);count();
    if(b.closest('#proj'))project();document.querySelectorAll(`#list [data-pick="${k}"],#di [data-pick="${k}"]`).forEach(x=>x.outerHTML=pickBtn(KM[k]));document.querySelector(`${$('d').open?'#di':'#list'} [data-pick="${k}"]`)?.focus({preventScroll:true})}
  else if(d.copy)copy(b,d.copy);
  else if(d.role){picks[d.k]={...picks[d.k],role:d.role};push(d.k);b.parentNode.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===b));if(!$('brief').hidden)$('brief').textContent=brief()}
  else if(d.set){SETS[d.set][2].split(' ').forEach(k=>add(k));count();project();list()}
  else if(b.id==='more'){ui.n+=60;list()}
  else if(b.id==='cb')copy(b,brief());
  else if(b.id==='sb'){const p=$('brief');p.hidden=!p.hidden;p.textContent=brief();b.textContent=p.hidden?'Preview brief':'Hide brief'}
  else if(b.id==='dx')$('d').close()});
$('d').addEventListener('click',e=>{if(e.target===$('d'))$('d').close()});$('d').addEventListener('close',()=>open=null);
let t,tn={};
$('q').addEventListener('input',()=>{ui.q=$('q').value;clearTimeout(t);t=setTimeout(()=>{ui.n=40;if($('v-index').hidden)location.hash='index';index()},90)});
document.addEventListener('input',e=>{const k=e.target.dataset?.note;if(k&&picks[k]){picks[k]={...picks[k],note:e.target.value};keep();clearTimeout(tn[k]);tn[k]=setTimeout(()=>push(k),600)}});
$('pn').addEventListener('input',()=>{name=$('pn').value.trim()||'Untitled flagship';keep();clearTimeout(tn['~']);tn['~']=setTimeout(()=>push('~name'),600)});
$('q').value=ui.q;$('pn').value=name;index();count();view();
}
