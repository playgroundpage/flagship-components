import{B as Be}from"./Button-Bwz4E-OF.js";import{m as pe}from"./makePrefixer-CBS7WdFM.js";import{u as xt}from"./useEventCallback-BJzKvH_1.js";import{u as ge}from"./useForkRef-BO3eHP28.js";import{r as l,u as be,a as Ie,j as C,c as ye,d as at,e as ve}from"./index-DinP48vE.js";import{u as Rt}from"./SemanticIconProvider-Co3YmJPe.js";import{a as st,F as kt,u as Ot}from"./useFloatingUI-Vfb-ydXl.js";import{D as Et}from"./Divider-BiiWQb4J.js";import{g as Ft}from"./getRefFromChildren-Cxrm5skR.js";import{o as Mt,s as It,f as Nt,e as Dt,u as St,c as Gt,a as Pt}from"./floating-ui.react-Cfuja7BZ.js";import{r as $t}from"./index-ZB5LAn8U.js";import{o as we}from"./ownerWindow-DZ2govts.js";import{T as Wt}from"./Text-Bs3DIqjj.js";import{S as Bt}from"./Slider-NnETV2Cd.js";var Lt=`.saltToolbarContent {
  display: flex;
  align-items: center;
  gap: var(--salt-spacing-100);
  min-width: 0;
  flex-shrink: 0;
}

.saltToolbarContent[data-position="start"] {
  justify-content: flex-start;
}

.saltToolbarContent[data-position="center"] {
  justify-content: center;
}

.saltToolbarContent[data-position="end"] {
  justify-content: flex-end;
}

.saltToolbarContent[data-implicit] > .saltTooltray[data-align="center"],
.saltToolbarContent[data-implicit] > .saltTooltray[data-align="end"] {
  margin-inline-start: 0;
  margin-inline-end: 0;
}
`;const jt=pe("saltToolbarContent"),it=l.forwardRef(function({children:t,className:r,position:n,...o},s){const i=be();return Ie({testId:"salt-toolbar-content",css:Lt,window:i}),C.jsx("div",{className:ye(jt(),r),...o,"data-position":n,ref:s,children:t})});var At=`.saltTooltray {
  display: flex;
  align-items: center;
  flex: 0 0 auto;
  gap: var(--salt-spacing-100);
  min-width: 0;
}

.saltTooltray > * {
  flex-shrink: 0;
}

.saltTooltray[data-align="end"] {
  margin-inline-start: auto;
}

.saltTooltray[data-align="center"] {
  margin-inline-start: auto;
  margin-inline-end: auto;
}
`;const Kt=pe("saltTooltray"),Ht=l.forwardRef(function({"aria-label":t,"aria-labelledby":r,align:n="start",children:o,className:s,overflowGroup:i="shared",overflowLabel:c,overflowMode:f="independent",overflowPriority:R=0,role:O,...h},w){const F=be();return Ie({testId:"salt-tooltray",css:At,window:F}),C.jsx("div",{className:ye(Kt(),s),...h,"data-align":n,"data-overflow-group":i,"data-overflow-label":c,"data-overflow-mode":f,"data-overflow-priority":R,ref:w,role:O,...O!=null?{"aria-label":t,"aria-labelledby":r}:{},children:o})});var zt=`.saltToolbar {
  box-sizing: border-box;
  inline-size: 100%;
  min-width: 0;
  position: relative;
}

.saltToolbar-layout {
  align-items: center;
  --saltToolbar-band-gap: var(--salt-spacing-100);
}

.saltToolbar-layout:not([data-centered]) {
  display: flex;
  column-gap: var(--saltToolbar-band-gap);
}

.saltToolbar-layout[data-centered] {
  display: grid;
  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);
}

.saltToolbar-band {
  display: flex;
  align-items: center;
  gap: var(--saltToolbar-band-gap);
  min-width: 0;
}

.saltToolbar-layout:not([data-centered]) > .saltToolbar-band[data-band-position="end"] {
  justify-content: flex-end;
  margin-inline-start: auto;
}

.saltToolbar-layout[data-centered] > .saltToolbar-band[data-band-position="start"] {
  grid-column: 1;
}

.saltToolbar-layout[data-centered] > .saltToolbar-band[data-band-position="center"] {
  grid-column: 2;
  justify-content: center;
}

.saltToolbar-layout[data-centered] > .saltToolbar-band[data-band-position="end"] {
  grid-column: 3;
  justify-content: flex-end;
}

.saltToolbar-fallback {
  display: flex;
  align-items: center;
  gap: var(--salt-spacing-100);
}

.saltToolbar-layout > * {
  min-width: 0;
}

.saltToolbar-primary {
  --toolbar-background: var(--salt-container-primary-background);
  --toolbar-borderColor: var(--salt-container-bold-borderColor);
}

.saltToolbar-secondary {
  --toolbar-background: var(--salt-container-secondary-background);
  --toolbar-borderColor: var(--salt-container-bold-borderColor);
}

.saltToolbar-tertiary {
  --toolbar-background: var(--salt-container-tertiary-background);
  --toolbar-borderColor: var(--salt-container-bold-borderColor);
}

.saltToolbar-bordered {
  background: var(--saltToolbar-background, var(--toolbar-background));
  border: var(--salt-size-fixed-100) var(--salt-borderStyle-solid) var(--saltToolbar-borderColor, var(--toolbar-borderColor));
  border-radius: var(--salt-palette-corner, 0);
  padding: var(--salt-spacing-100);
}

.saltToolbar-transparent {
  background: transparent;
  border: none;
  padding: 0;
}

.saltToolbar-measurements {
  display: flex;
  gap: var(--salt-spacing-100);
  position: absolute;
  visibility: hidden;
  pointer-events: none;
  inset: 0 auto auto 0;
  block-size: 0;
  overflow: hidden;
}

.saltToolbar-measureTrigger {
  white-space: nowrap;
}
`,_t=`.saltToolbarOverflow-content {
  position: relative;
}

.saltToolbarOverflow-slot,
.saltToolbarOverflow-panelItem {
  align-items: center;
  display: flex;
  flex-shrink: 0;
  gap: var(--salt-spacing-100);
  min-width: 0;
}

.saltToolbarOverflow-slot[data-align="end"] {
  margin-inline-start: auto;
}

.saltToolbarOverflow-slot[data-align="center"] {
  margin-inline-start: auto;
  margin-inline-end: auto;
}

.saltToolbarOverflow-item {
  align-items: center;
  display: flex;
  flex-shrink: 0;
  min-width: 0;
}

.saltToolbarOverflow-menu {
  display: flex;
  flex-shrink: 0;
}

.saltToolbarOverflow-itemHost,
.saltToolbarOverflow-contentHost {
  display: contents;
}

.saltToolbarOverflow-trigger {
  white-space: nowrap;
}

.saltToolbarOverflow-panel {
  background: var(--salt-container-primary-background);
  border: var(--salt-size-fixed-100) var(--salt-borderStyle-solid) var(--salt-selectable-borderColor-selected);
  border-radius: var(--salt-palette-corner, 0);
  box-shadow: var(--salt-overlayable-shadow-popout);
  box-sizing: border-box;
  max-width: min(32rem, calc(100vw - var(--salt-spacing-300)));
  overflow: auto;
  position: absolute;
  z-index: var(--salt-zIndex-flyover);
}

/* TODO: improve this as brittle */
.saltToolbarOverflow-floatingDescendant.saltToolbarOverflow-floatingDescendant {
  z-index: calc(var(--salt-zIndex-flyover) + var(--salt-zIndex-default));
}

.saltToolbarOverflow-panelContent {
  align-items: center;
  display: flex;
  flex-wrap: wrap;
  gap: var(--salt-spacing-100);
  max-width: inherit;
  min-width: max-content;
  padding: var(--salt-spacing-100);
}

.saltToolbarOverflow-panel .saltTooltray[data-align="center"],
.saltToolbarOverflow-panel .saltTooltray[data-align="end"] {
  margin-inline-start: 0;
  margin-inline-end: 0;
}

.saltToolbarOverflow-panel .saltTooltray > * {
  inline-size: auto;
}

.saltToolbarOverflow-content > .saltToolbarOverflow-slot .saltTooltray[data-align="center"],
.saltToolbarOverflow-content > .saltToolbarOverflow-slot .saltTooltray[data-align="end"] {
  margin-inline-start: 0;
  margin-inline-end: 0;
}
`;const ne="data-salt-toolbar-scope-root",ae="data-salt-toolbar-item-id",Te="data-salt-toolbar-overflow-group-key",Ne="data-salt-toolbar-overflow-trigger",Ce=["button","[href]","input","select","textarea","[tabindex]"].join(", "),qt=new Set(["","date","datetime-local","email","month","number","password","search","tel","text","time","url","week"]);function ie(e){return e instanceof Element?e.closest(`[${ne}]`):null}function qe(e){var t;return(e==null||(t=e.closest(`[${ae}]`))===null||t===void 0?void 0:t.getAttribute(ae))??null}function Vt(e,t){if(!(t instanceof Node))return!1;if(e===t||e.contains(t))return!0;if(!(t instanceof Element))return!1;const r=qe(e),n=qe(t);return r!=null&&r===n}function ce(e,t={}){return Array.from(e.querySelectorAll(Ce)).filter(r=>ie(r)===e&&(xe(r,t)||ft(r)))}function Le(e,t,r={}){const n=ce(e,r).indexOf(t);if(n===-1)return null;const o=t.closest(`[${Ne}]`),s=o?.getAttribute(Te);if(s)return{groupKey:s,scopeIndex:n,type:"overflow-trigger"};const i=t.closest(`[${ae}]`),c=i?.getAttribute(ae);if(i&&c){const f=dt(i,e,r).indexOf(t);return{controlIndex:Math.max(f,0),itemId:c,scopeIndex:n,type:"item"}}return{scopeIndex:n,type:"scope"}}function ke(e,t,{includeTabIndexMinusOne:r,items:n=[],overflowedIds:o}={}){const s={includeTabIndexMinusOne:r};if(!t)return ce(e,s)[0]??null;const i=Xt(e,t.scopeIndex,s);if(t.type==="overflow-trigger"){const c=Ue(e,t.groupKey);if(c)return c;const f=n.find(R=>R.overflowGroupKey===t.groupKey);return f?Ve(e,f.id,0,s)??i:i}if(t.type==="item"){const c=Ve(e,t.itemId,t.controlIndex,s);if(c)return c;const f=n.find(R=>R.id===t.itemId);return f&&o?.has(f.id)?Ue(e,f.overflowGroupKey)??i:i}return i}function Ut(e,t,r,n={}){if(r!=="ArrowLeft"&&r!=="ArrowRight"||mt(t).preserveHorizontalArrows)return null;const o=Jt(t);if(o.length>0){const c=Xe(e,r),f=o.indexOf(t);if(f===-1||!Yt(f,o.length,c))return null}const s=ce(e,n),i=s.indexOf(t);return i===-1||s.length<=1?null:s[(i+Xe(e,r)+s.length)%s.length]??null}function ut(e,t){const r=gt(e.ownerDocument);if(t){for(let n=r.length-1;n>=0;n-=1){const o=r[n];if(!(!o||e.contains(o))&&o.compareDocumentPosition(e)&Node.DOCUMENT_POSITION_FOLLOWING)return o}return null}return r.find(n=>!e.contains(n)&&!!(e.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_FOLLOWING))??null}function ct(e){return mt(e).preserveNativeTab}function dt(e,t,r={}){return Array.from(e.querySelectorAll(Ce)).filter(n=>ie(n)===t&&(xe(n,r)||ft(n)))}function Ve(e,t,r,n={}){const o=e.querySelector(`[${ae}="${t}"]`);if(!o)return null;const s=dt(o,e,n);return s[Math.min(r,s.length-1)]??s[0]??null}function Ue(e,t){return e.querySelector(`[${Ne}][${Te}="${t}"]`)}function Xt(e,t,r={}){const n=ce(e,r);return n.length===0?null:n[Math.max(0,Math.min(t,n.length-1))]??n[0]}function Xe(e,t){var r;const n=(r=e.ownerDocument.defaultView)===null||r===void 0?void 0:r.getComputedStyle(e).direction;return t==="ArrowRight"?n==="rtl"?-1:1:n==="rtl"?1:-1}function Yt(e,t,r){return r>0?e===t-1:e===0}function Jt(e){const t=e.closest(".saltToggleButtonGroup");return!t||e.tagName!=="BUTTON"?[]:Array.from(t.querySelectorAll("button")).filter(r=>xe(r,{includeTabIndexMinusOne:!0}))}function ft(e){return e.tagName==="BUTTON"&&e.closest(".saltToggleButtonGroup")!=null&&xe(e,{includeTabIndexMinusOne:!0})}function mt(e){return e.isContentEditable||nn(e)||Qt(e)||Zt(e)?{preserveHorizontalArrows:!0,preserveNativeTab:!0}:en(e)?{preserveHorizontalArrows:!1,preserveNativeTab:!1}:tn(e)||e.closest(".saltDatePickerTrigger")!=null?{preserveHorizontalArrows:!1,preserveNativeTab:!0}:{preserveHorizontalArrows:!1,preserveNativeTab:!1}}function Qt(e){return e.tagName==="INPUT"&&e.closest('[role="combobox"], .saltComboBox')!=null}function Zt(e){return e.tagName==="BUTTON"&&e.classList.contains("saltPill")&&e.closest(".saltPillInput")!=null}function en(e){return e.closest(".saltDropdown")!=null}function tn(e){return e.tagName==="SELECT"||e.closest('[role="combobox"], .saltComboBox, .saltDropdown')!=null}function nn(e){return e.tagName==="TEXTAREA"?!0:e.tagName!=="INPUT"?!1:qt.has(e.type.toLowerCase())}function rn(e){return"disabled"in e&&e.disabled}function xe(e,{includeTabIndexMinusOne:t=!1}={}){if(rn(e)||e.getAttribute("aria-hidden")==="true"||!t&&e.getAttribute("tabindex")==="-1"||e.hidden)return!1;const r=e.ownerDocument.defaultView;if(!r)return!1;const n=r.getComputedStyle(e);return n.display==="none"||n.visibility==="hidden"?!1:e.getClientRects().length>0}const on=[{root:".saltComboBox",interactive:'input[role="combobox"]'}];function me(e){const t=ln(e);t?.isConnected&&t.focus({preventScroll:!0})}function ln(e){if(!e)return e;for(const{root:t,interactive:r}of on)if(e.matches(t))return e.querySelector(r)??e;return e}function he(e,t=e?.ownerDocument.defaultView){if(!e)return()=>{};if(t?.requestAnimationFrame){const r=t.requestAnimationFrame(()=>{me(e)});return()=>{t.cancelAnimationFrame(r)}}return queueMicrotask(()=>{me(e)}),()=>{}}function gt(e){return Array.from(e.querySelectorAll(Ce)).filter(t=>xe(t))}const an=pe("saltToolbarOverflow"),vt=l.createContext(null),pt=l.createContext(null);function bt(e){return e!=null&&"nodeType"in e}function sn(e,t){return!e||!bt(t)?!1:e===t||e.contains(t)}function un({children:e}){const t=l.useRef(new Map),r=l.useCallback((s,i)=>{let c=t.current.get(s);return c||(c=new Set,t.current.set(s,c)),c.add(i),()=>{const f=t.current.get(s);f?.delete(i),f?.size===0&&t.current.delete(s)}},[]),n=l.useCallback((s,i)=>{if(!bt(i))return!1;const c=t.current.get(s);if(!c)return!1;for(const f of c){if(!f.isConnected){c.delete(f);continue}if(f===i||f.contains(i))return!0}return c.size===0&&t.current.delete(s),!1},[]),o=l.useMemo(()=>({isTargetInsideBoundary:n,registerFloatingRoot:r}),[n,r]);return C.jsx(vt.Provider,{value:o,children:e})}function ht(){return l.useContext(vt)}function Ye(e,t,r,n){return sn(e,n)?!0:t?.isTargetInsideBoundary(r,n)??!1}function cn(e){const t=e?.closest(`[${ne}]`),r=t?.getAttribute(ne);return r&&r!=="main"?r:null}const dn=l.forwardRef(function({className:t,open:r,...n},o){const s=l.useContext(pt),i=l.useRef(null),c=l.useCallback(O=>{var h;if((h=i.current)===null||h===void 0||h.call(i),i.current=null,O&&r){var w;i.current=s?.boundaryKey!=null?((w=s.floatingBoundary)===null||w===void 0?void 0:w.registerFloatingRoot(s.boundaryKey,O))??null:null}},[s,r]),f=ge(o,c);if(l.useEffect(()=>()=>{var O;(O=i.current)===null||O===void 0||O.call(i),i.current=null},[]),!s)return null;const{ParentFloatingComponent:R}=s;return C.jsx(R,{className:ye(t,s.boundaryKey!=null&&an("floatingDescendant")),open:r,...n,ref:f})});function fn({boundaryKey:e,children:t}){const{Component:r}=st(),n=ht(),o=l.useMemo(()=>({boundaryKey:e,floatingBoundary:n,ParentFloatingComponent:r}),[e,n,r]);return C.jsx(pt.Provider,{value:o,children:C.jsx(kt,{Component:dn,children:t})})}function wt(e,t,r){const n=new Map;for(const i of r){const c=e.find(f=>t.has(f.id)&&f.overflowGroupKey===i);c&&n.set(c.id,i)}const o=[];let s=!1;for(const i of e){const c=t.has(i.id),f=n.get(i.id),R=!c||f!=null;c&&!f||(o.push({item:i,overflowed:c,showLeadingDecorations:i.leadingDecorations.length>0&&s&&R,showTrailingDecorations:!c&&i.trailingDecorations.length>0,triggerGroupKey:f}),R&&(s=!0))}return o}function He(e){const t=[];return l.Children.forEach(e,r=>{if(!(r==null||typeof r=="boolean")){if(l.isValidElement(r)&&r.type===l.Fragment){t.push(...He(r.props.children));return}t.push(r)}}),t}function je(e){return l.isValidElement(e)&&e.type===it}function ze(e){return l.isValidElement(e)&&e.type===Ht}function _e(e){return l.isValidElement(e)&&e.type===Et}function mn(e,t,r){return`${e}-${t.key!=null?String(t.key):`tray-${r}`}-${r}`}function gn(e,t){return t==="shared"?"shared":`${e}:${t}`}function yt(e,t){const r=He(e),n=[];let o=[];for(const i of r){if(_e(i)){o.push(i);continue}if(!ze(i))return null;const{align:c="start",overflowGroup:f="shared",overflowLabel:R,overflowMode:O="independent",overflowPriority:h=0}=i.props,w=n.length;n.push({align:c,element:i,id:mn(t,i,w),leadingDecorations:o,order:w,overflowGroup:f,overflowGroupKey:gn(t,f),overflowLabel:R,overflowMode:O,overflowPriority:h,contentKey:t,trailingDecorations:[]}),o=[]}if(o.length>0&&n.length>0){var s;(s=n[n.length-1])===null||s===void 0||s.trailingDecorations.push(...o)}return n}function vn(e){const t=[];for(const[r,n]of e.entries()){if(!je(n))continue;const{children:o,position:s,...i}=n.props,c=n.key!=null?String(n.key):`${s}-content-${r}`,f=yt(o,c);if(f==null)return null;t.push({implicit:!1,items:f,key:c,position:s,props:i,ref:Ft(n)})}return t}function pn(e){const t={start:[],center:[],end:[]};let r="start";for(const n of e){if(ze(n)){r=n.props.align??"start",t[r].push(n);continue}if(_e(n)){t[r].push(n);continue}return null}return Object.keys(t).reduce((n,o)=>{const s=`${o}-implicit`,i=yt(t[o],s);return i==null||i.length===0||n.push({implicit:!0,items:i,key:s,position:o,props:{},ref:null}),n},[])}function Je(e){const t=He(e),r=t.some(je)&&t.every(je),n=t.every(o=>ze(o)||_e(o));if(r){const o=vn(t);return o==null?{mode:"invalid",content:[]}:{mode:"explicit",content:o}}if(n){const o=pn(t);return o==null?{mode:"invalid",content:[]}:{mode:"flat",content:o}}return{mode:"invalid",content:[]}}function Tt({includeTabIndexMinusOne:e=!1,items:t=[],overflowedIds:r,scopeRef:n}){const o=l.useRef(null),s=l.useRef(null),i=l.useRef(!1),c=l.useCallback(d=>{const v=o.current;if(v?.type!=="item")return!1;const m=t.find(N=>N.id===v.itemId);return m?.overflowGroupKey===d&&(r==null||r.has(m.id))},[t,r]),f=l.useCallback(d=>{const v=n.current;if(!v)return;const m=Le(v,d,{includeTabIndexMinusOne:e});if(m){if(m.type==="overflow-trigger"&&c(m.groupKey))return;o.current=m}},[e,n,c]),R=l.useCallback((d,v)=>{var m;const N=n.current;if(!N)return;const I=ce(N,{includeTabIndexMinusOne:e}),B=I.filter(K=>{var L;return((L=K.closest(`[${ae}]`))===null||L===void 0?void 0:L.getAttribute(ae))===d}),$=t.find(K=>K.id===d),W=B[Math.min(v,B.length-1)]??B[0],T=$?I.find(K=>{const L=K.closest(`[${Ne}]`);return L?.getAttribute(Te)===$.overflowGroupKey}):void 0,_={controlIndex:v,itemId:d,scopeIndex:Math.max(I.indexOf(W??T),((m=o.current)===null||m===void 0?void 0:m.scopeIndex)??0),type:"item"};o.current=_},[e,t,n]),O=l.useCallback(()=>{const d=n.current;if(!d)return;const v=ke(d,o.current,{items:t,includeTabIndexMinusOne:e,overflowedIds:r});v&&queueMicrotask(()=>{me(v)})},[e,t,r,n]),h=l.useCallback(d=>{i.current=!0,me(d)},[]),w=l.useCallback(d=>{const v=n.current,m=d.target;if(!v||!(m instanceof HTMLElement)||ie(m)!==v)return;if(i.current){i.current=!1,s.current=null,f(m);return}const N=d.relatedTarget;if(!(!(N instanceof HTMLElement)||ie(N)!==v)){s.current=null,f(m);return}const I=Le(v,m,{includeTabIndexMinusOne:e}),B=s.current;if(s.current=null,Vt(m,B)){f(m);return}if(I?.type==="overflow-trigger"){var $;if(c(I.groupKey))return;if((($=o.current)===null||$===void 0?void 0:$.type)==="item"){const T=ke(v,o.current,{items:t,includeTabIndexMinusOne:e,overflowedIds:r});if(T&&T!==m){d.stopPropagation(),h(T);return}}o.current=I;return}const W=ke(v,o.current,{items:t,includeTabIndexMinusOne:e,overflowedIds:r});if(W&&W!==m){d.stopPropagation(),h(W);return}f(m)},[e,t,r,f,h,n,c]),F=l.useCallback(d=>{w(d)},[w]),E=l.useCallback(d=>{const v=n.current,m=d.target;if(!v||!(m instanceof Element)||ie(m)!==v){s.current=null;return}s.current=m},[n]),x=l.useCallback(d=>{E(d)},[E]),M=l.useCallback(d=>{const v=n.current,m=d.target;if(!v||!(m instanceof HTMLElement)||ie(m)!==v)return;const N=d.relatedTarget;(!(N instanceof HTMLElement)||ie(N)!==v)&&f(m)},[f,n]),G=l.useCallback(d=>{M(d)},[M]),P=l.useCallback(d=>{const v=n.current,m=d.target;if(!v||!(m instanceof HTMLElement)||ie(m)!==v||d.altKey||d.ctrlKey||d.metaKey)return;if(d.key==="Tab"&&v.getAttribute(ne)==="main"&&!ct(m)){const I=ut(v,d.shiftKey);d.preventDefault(),d.stopPropagation(),f(m),queueMicrotask(()=>{I?.isConnected?me(I):m.blur()});return}const N=Ut(v,m,d.key,{includeTabIndexMinusOne:e});N&&(d.preventDefault(),d.stopPropagation(),f(N),me(N))},[e,f,n]),k=l.useCallback(d=>{P(d)},[P]);return{focusEntryTarget:O,getEntryFocusable:l.useCallback(()=>{const d=n.current;return d?ke(d,o.current,{items:t,includeTabIndexMinusOne:e,overflowedIds:r})??ce(d,{includeTabIndexMinusOne:e})[0]??null:null},[e,t,r,n]),handleBlurCapture:G,handleFocusCapture:F,handleKeyDownCapture:k,handlePointerDownCapture:x,handleScopeBlur:M,handleScopeFocus:w,handleScopeKeyDown:P,handleScopePointerDown:E,rememberItemFocus:R,rememberedFocusRef:o}}const Qe=e=>typeof e=="object"&&e!=null&&e.nodeType===1,Ze=(e,t)=>(!t||e!=="hidden")&&e!=="visible"&&e!=="clip",Oe=(e,t)=>{if(e.clientHeight<e.scrollHeight||e.clientWidth<e.scrollWidth){const r=getComputedStyle(e,null);return Ze(r.overflowY,t)||Ze(r.overflowX,t)||(n=>{const o=(s=>{if(!s.ownerDocument||!s.ownerDocument.defaultView)return null;try{return s.ownerDocument.defaultView.frameElement}catch{return null}})(n);return!!o&&(o.clientHeight<n.scrollHeight||o.clientWidth<n.scrollWidth)})(e)}return!1},Ee=(e,t,r,n,o,s,i,c)=>s<e&&i>t||s>e&&i<t?0:s<=e&&c<=r||i>=t&&c>=r?s-e-n:i>t&&c<r||s<e&&c>r?i-t+o:0,bn=e=>{const t=e.parentElement;return t??(e.getRootNode().host||null)},hn=(e,t)=>{var r,n,o,s;if(typeof document>"u")return[];const{boundary:i,skipOverflowHiddenElements:c}=t,f=typeof i=="function"?i:W=>W!==i;if(!Qe(e))throw new TypeError("Invalid target");const R=document.scrollingElement||document.documentElement,O=[];let h=e;for(;Qe(h)&&f(h);){if(h=bn(h),h===R){O.push(h);break}h!=null&&h===document.body&&Oe(h)&&!Oe(document.documentElement)||h!=null&&Oe(h,c)&&O.push(h)}const w=(n=(r=window.visualViewport)==null?void 0:r.width)!=null?n:innerWidth,F=(s=(o=window.visualViewport)==null?void 0:o.height)!=null?s:innerHeight,{scrollX:E,scrollY:x}=window,{height:M,width:G,top:P,right:k,bottom:d,left:v}=e.getBoundingClientRect(),{top:m,left:N}=(W=>{const T=window.getComputedStyle(W);return{top:parseFloat(T.scrollMarginTop)||0,right:parseFloat(T.scrollMarginRight)||0,bottom:parseFloat(T.scrollMarginBottom)||0,left:parseFloat(T.scrollMarginLeft)||0}})(e);let I=P-m,B=v-N;const $=[];for(let W=0;W<O.length;W++){const T=O[W],{height:_,width:K,top:L,right:V,bottom:U,left:re}=T.getBoundingClientRect();if(P>=0&&v>=0&&d<=F&&k<=w&&(T===R&&!Oe(T)||P>=L&&d<=U&&v>=re&&k<=V))return $;const X=getComputedStyle(T),Y=parseInt(X.borderLeftWidth,10),Z=parseInt(X.borderTopWidth,10),H=parseInt(X.borderRightWidth,10),A=parseInt(X.borderBottomWidth,10);let q=0,b=0;const D="offsetWidth"in T?T.offsetWidth-T.clientWidth-Y-H:0,u="offsetHeight"in T?T.offsetHeight-T.clientHeight-Z-A:0,p="offsetWidth"in T?T.offsetWidth===0?0:K/T.offsetWidth:0,a="offsetHeight"in T?T.offsetHeight===0?0:_/T.offsetHeight:0;if(R===T)q=Ee(x,x+F,F,Z,A,x+I,x+I+M,M),b=Ee(E,E+w,w,Y,H,E+B,E+B+G,G),q=Math.max(0,q+x),b=Math.max(0,b+E);else{q=Ee(L,U,_,Z,A+u,I,I+M,M),b=Ee(re,V,K,Y,H+D,B,B+G,G);const{scrollLeft:g,scrollTop:y}=T;q=a===0?0:Math.max(0,Math.min(y+q/a,T.scrollHeight-_/a+u)),b=p===0?0:Math.max(0,Math.min(g+b/p,T.scrollWidth-K/p+D)),I+=y-q,B+=g-b}$.push({el:T,top:q,left:b})}return $},Q=pe("saltToolbarOverflow"),wn=[".saltComboBox-focused",".saltDateInput-focused",".saltInput-focused"].join(", "),yn=[".saltComboBox",".saltDateInput",".saltDropdown",".saltInput",".saltSwitch"].join(", ");function et(e,t,r){var n;const o=(n=t.ownerDocument.defaultView)===null||n===void 0?void 0:n.FocusEvent,s={bubbles:e==="focusout",relatedTarget:r};return o?new o(e,s):new Event(e,s)}function tt(e){const t=e.ownerDocument.activeElement;if(e.contains(t))return;const r=Array.from(e.querySelectorAll(wn)).map(n=>n.querySelector("input")??n.querySelector(Ce)).filter(n=>n!=null);for(const n of r){const o=t instanceof Element?t:null;n.dispatchEvent(et("blur",n,o)),n.dispatchEvent(et("focusout",n,o))}}function Tn(e){const t=e.closest(`[${ae}]`),r=e.closest(yn);return r&&t?.contains(r)?r:e}function Cn(e){var t;const r=e.closest(`[${ne}]`),n=r==null||(t=r.ownerDocument.defaultView)===null||t===void 0?void 0:t.getComputedStyle(r);return{left:Number.parseFloat(n?.paddingLeft??"0")||0,right:Number.parseFloat(n?.paddingRight??"0")||0}}function xn(e,t){if(!e||!e.contains(t))return;const r=Tn(t),n=hn(r,{boundary:e});for(const{el:o,left:s,top:i}of n){if(o===e){const c=r.getBoundingClientRect(),f=e.getBoundingClientRect().left+e.clientLeft,R=f+e.clientWidth,O=Cn(r),h=c.left<f+O.left?s-O.left:c.right>R-O.right?s+O.right:s;o.scrollLeft=Math.max(0,h)}else o.scrollLeft=s;o.scrollTop=i}}function Rn(e,t){return e?.type==="item"&&t.items.some(r=>r.id===e.itemId)}function kn({host:e,item:t}){const r=be(),[n,o]=l.useState(null),s=l.useRef(null),i=l.useRef(new WeakMap),c=l.useRef(null),f=cn(e);e&&(c.current=f);const R=e?f:c.current;if(ve(()=>{var h;const w=r?.document;if(!w)return;const F=((h=s.current)===null||h===void 0?void 0:h.ownerDocument)===w?s.current:w.createElement("div");return F.className=Q("contentHost"),s.current=F,o(F),()=>{var E;(E=F.parentElement)===null||E===void 0||E.removeChild(F)}},[r]),ve(()=>{var h;if(n){if(e){var w;if(n.parentElement!==e&&(e.appendChild(n),tt(n)),((w=e.closest(`[${ne}]`))===null||w===void 0?void 0:w.getAttribute(ne))==="main"){const F=Array.from(n.querySelectorAll(Ce));for(const E of F){const x=i.current.get(E);x!==void 0&&(x==null?E.removeAttribute("tabindex"):E.setAttribute("tabindex",x))}for(const E of F)i.current.set(E,E.getAttribute("tabindex"))}return}tt(n),(h=n.parentElement)===null||h===void 0||h.removeChild(n)}},[e,n]),!n)return null;const O=l.cloneElement(t.element,{[Te]:t.overflowGroupKey,[ae]:t.id});return $t.createPortal(C.jsx(fn,{boundaryKey:R,children:O}),n)}function On({hostNodes:e,items:t}){return C.jsx(C.Fragment,{children:t.map(r=>C.jsx(kn,{host:e[r.id]??null,item:r},r.id))})}function Me(e,t,r){return l.Children.toArray(t).flatMap(n=>l.isValidElement(n)?[l.cloneElement(n,{key:`${e}-${r}-${String(n.key??(typeof n.type=="string"?n.type:"decoration"))}`})]:[])}function Ae({label:e,named:t}){const{OverflowIcon:r}=Rt();return t?C.jsx(C.Fragment,{children:e}):C.jsx(r,{"aria-hidden":!0})}function En(e){return e.named?`${e.label} overflow. Hidden controls.`:"Overflow. Hidden controls."}function Ct({focusMemoryRef:e,getItemHostRef:t,group:r,onItemFocus:n}){var o,s;const i=at(),[c,f]=l.useState(!1),R=l.useRef(null),O=l.useRef(null),h=l.useRef(null),[w,F]=l.useState(null),E=l.useRef(!1),x=l.useRef(!1),M=l.useRef(null),G=ht(),{focusEntryTarget:P,handleScopeBlur:k,handleScopeFocus:d,handleScopeKeyDown:v,handleScopePointerDown:m,rememberedFocusRef:N}=Tt({includeTabIndexMinusOne:!0,items:r.items,scopeRef:h}),{refs:I,x:B,y:$,strategy:W,context:T,elements:_}=Ot({open:c,onOpenChange(b,D,u){f(b),b||(M.current=null),!b&&u==="escape-key"&&he(R.current)},placement:"bottom-end",middleware:[Mt(1),It({apply({elements:b,availableHeight:D}){Object.assign(b.floating.style,{maxHeight:`${D}px`})}}),Nt(),Dt({padding:8})]}),{getFloatingProps:K,getReferenceProps:L}=St([Gt(T),Pt(T,{escapeKey:!1,outsidePress(b){return!Ye(h.current,G,r.key,b.target)}})]),V=l.useCallback(b=>{if(!c&&["Enter"," "].includes(b.key)){b.preventDefault(),M.current="keyboard",f(!0);return}c&&b.key==="Escape"&&(b.preventDefault(),f(!1),he(R.current))},[c]),U=l.useCallback(b=>{!c&&b.button===0&&(M.current="pointer")},[c]),re=l.useCallback(b=>{!c&&b.button===0&&(M.current="pointer")},[c]),X=l.useCallback(b=>{if(b.key==="Tab"){const u=h.current,p=b.target;if(u&&p instanceof HTMLElement&&ct(p)){const a=gt(u.ownerDocument),g=a.indexOf(p),y=a[g+(b.shiftKey?-1:1)];if(g!==-1&&y&&u.contains(y))return}}if(b.key==="Tab"&&!b.shiftKey){var D;const u=(D=R.current)===null||D===void 0?void 0:D.closest(`[${ne}]`),p=u?ut(u,!1):null;p&&(b.preventDefault(),b.stopPropagation(),f(!1),he(p));return}if(b.key==="Tab"&&b.shiftKey){b.preventDefault(),b.stopPropagation(),f(!1),he(R.current);return}b.key==="Escape"&&(b.preventDefault(),b.stopPropagation(),f(!1),he(R.current))},[]),Y=ge(R,I.setReference),Z=ge(O,I.setFloating),H=ge(h,F),A=l.useCallback(b=>{d(b);const D=h.current,u=b.target;if(!D||!(u instanceof HTMLElement))return;const p=Le(D,u,{includeTabIndexMinusOne:!0});p?.type==="item"&&(xn(O.current,u),n?.(p.itemId,p.controlIndex))},[d,n]),{Component:q}=st();return l.useEffect(()=>{if(c&&!E.current){const b=e?.current;Rn(b,r)&&(N.current=b),M.current!=="pointer"&&P()}E.current=c},[P,e,r,c,N]),l.useEffect(()=>{if(!c||!w)return;const b=g=>{A(g)},D=g=>{Ye(h.current,G,r.key,g.relatedTarget)||k(g)},u=g=>{v(g)},p=g=>{m(g)},a=g=>{g.defaultPrevented||X(g)};return w.addEventListener("focusin",b),w.addEventListener("focusout",D),w.addEventListener("keydown",u,!0),w.addEventListener("pointerdown",p,!0),w.addEventListener("keydown",a),()=>{w.removeEventListener("focusin",b),w.removeEventListener("focusout",D),w.removeEventListener("keydown",u,!0),w.removeEventListener("pointerdown",p,!0),w.removeEventListener("keydown",a)}},[A,X,k,v,m,G,r.key,c,w]),ve(()=>{if(!c){x.current=!1;return}if(!w||x.current||M.current==="pointer")return;const b=()=>ce(w,{includeTabIndexMinusOne:!0}),D=()=>b().length===0?!1:(x.current=!0,P(),!0);if(D())return;const u=w.ownerDocument.defaultView,p=u?.MutationObserver,a=u?.ResizeObserver;let g=null,y=null;return g=p!=null?new p(()=>{D()&&(g?.disconnect(),y?.disconnect())}):null,y=a!=null?new a(()=>{D()&&(g?.disconnect(),y?.disconnect())}):null,g?.observe(w,{childList:!0,subtree:!0}),y?.observe(w),()=>{g?.disconnect(),y?.disconnect()}},[P,c,w]),C.jsxs("div",{className:Q("menu"),"data-overflowgroup":r.overflowGroup,children:[C.jsx(Be,{appearance:"transparent","aria-controls":i,"aria-expanded":c,"aria-label":En(r),className:Q("trigger"),[Te]:r.key,[Ne]:"",...L({onKeyDown:V,onMouseDown:re,onPointerDown:U}),ref:Y,sentiment:"neutral",children:C.jsx(Ae,{label:r.label,named:r.named})}),C.jsx(q,{...K({role:"presentation"}),className:Q("panel"),focusManagerProps:T?{context:T,initialFocus:-1,returnFocus:!1,modal:!1,closeOnFocusOut:!1}:void 0,id:i,left:B??0,open:c,position:W,ref:Z,top:$??0,width:(o=_.floating)===null||o===void 0?void 0:o.offsetWidth,height:(s=_.floating)===null||s===void 0?void 0:s.offsetHeight,children:C.jsx("div",{"aria-label":`${r.label} overflow`,"aria-orientation":"horizontal",className:Q("panelContent"),[ne]:r.key,role:"toolbar",ref:H,children:r.items.map((b,D)=>C.jsxs("div",{className:Q("panelItem"),children:[D>0&&b.leadingDecorations.length>0&&Me(b.id,b.leadingDecorations,"leading"),C.jsx("div",{className:Q("itemHost"),ref:c?t(b.id,"overflow"):null}),Me(b.id,b.trailingDecorations,"trailing")]},`${r.id}-${b.id}`))})})]})}function Fn({content:e,focusMemoryRef:t,getItemHostRef:r,getItemRef:n,getNamedTriggerRef:o,getContentRef:s,onItemFocus:i,overflowGroups:c,overflowedIds:f}){const R=be();Ie({testId:"salt-toolbar-overflow",css:_t,window:R});const{className:O,...h}=e.props,w=ge(e.ref,s(e.key)),F=new Map(c.map(x=>[x.key,x])),E=wt(e.items,f,new Set(c.map(x=>x.key)));return C.jsx(it,{...h,"data-implicit":e.implicit||void 0,className:ye(O,Q("content")),position:e.position,ref:w,children:E.map(({item:x,overflowed:M,showLeadingDecorations:G,showTrailingDecorations:P,triggerGroupKey:k})=>{const d=k!=null?F.get(k):void 0;return C.jsxs("div",{className:Q("slot"),"data-align":x.align,"data-priority":x.overflowPriority,ref:d?o(x.id):n(x.id),children:[G?Me(x.id,x.leadingDecorations,"leading"):null,M?null:C.jsx("div",{className:Q("item"),children:C.jsx("div",{className:Q("itemHost"),ref:r(x.id,"main")})}),d?C.jsx("div",{className:Q("item"),children:C.jsx(Ct,{focusMemoryRef:t,getItemHostRef:r,group:d,onItemFocus:i})}):null,P?Me(x.id,x.trailingDecorations,"trailing"):null]},d?`${e.key}-${d.id}-anchor-${x.id}`:x.id)})})}const le={overflowGroups:[],overflowedIds:new Set},Ke=["start","center","end"],Mn=.5;function Fe(e){if(!e)return 0;const{width:t}=e.getBoundingClientRect();return t}function In(e){if(!(e instanceof HTMLElement))return!1;const{width:t,height:r}=e.getBoundingClientRect(),n=we(e).getComputedStyle(e);return t>0&&r>0&&n.display!=="none"&&n.visibility!=="hidden"}function nt(e){if(!e)return 0;const t=e.getBoundingClientRect();let r=t.left,n=t.right;for(const o of e.querySelectorAll("*")){if(!In(o))continue;const s=o.getBoundingClientRect();r=Math.min(r,s.left),n=Math.max(n,s.right)}return Math.max(t.width,n-r)}function rt(e,t){return e-t>Mn}function Ge(e){return Number.parseFloat(e||"0")||0}function Pe(e,t){return e.length===0?0:e.reduce((r,n)=>r+n,0)+t*(e.length-1)}function Nn(e){const t=new Map;for(const[r,n]of e.entries()){if(n.overflowMode==="none")continue;const o=t.get(n.overflowGroupKey);if(o){if(!o.named&&n.overflowGroup==="shared")continue;o.label===n.overflowGroup&&n.overflowLabel&&(o.label=n.overflowLabel);continue}t.set(n.overflowGroupKey,{id:`${n.overflowGroupKey}-${r}`,key:n.overflowGroupKey,label:n.overflowGroup==="shared"?"More":n.overflowLabel??n.overflowGroup,named:n.overflowGroup!=="shared",order:r,overflowGroup:n.overflowGroup,contentKey:n.overflowGroup==="shared"?void 0:n.contentKey})}return Array.from(t.values()).sort((r,n)=>r.order-n.order)}function Dn(e){const t=new Map,r=[];for(const[n,o]of e.entries())if(o.overflowMode!=="none"){if(o.overflowMode==="grouped"&&o.overflowGroup!=="shared"){const s=t.get(o.overflowGroupKey);if(s){s.itemIds.push(o.id),s.order=Math.max(s.order,n),s.priority=Math.max(s.priority,o.overflowPriority);continue}const i={groupKey:o.overflowGroupKey,itemIds:[o.id],order:n,priority:o.overflowPriority};t.set(o.overflowGroupKey,i),r.push(i);continue}r.push({groupKey:o.overflowGroupKey,itemIds:[o.id],order:n,priority:o.overflowPriority})}return r.sort((n,o)=>n.priority!==o.priority?o.priority-n.priority:o.order-n.order)}function Sn(e,t){if(e.overflowedIds.size!==t.overflowedIds.size)return!1;for(const r of e.overflowedIds)if(!t.overflowedIds.has(r))return!1;return e.overflowGroups.length!==t.overflowGroups.length?!1:e.overflowGroups.every((r,n)=>{const o=t.overflowGroups[n];return o==null||r.id!==o.id||r.label!==o.label||r.items.length!==o.items.length?!1:r.items.every((s,i)=>{var c;return s.id===((c=o.items[i])===null||c===void 0?void 0:c.id)})})}function Gn({bandGaps:e,collapseUnits:t,containerWidth:r,groupDefinitions:n,itemWidths:o,items:s,namedTriggerWidths:i,content:c,contentGaps:f,rootGap:R,triggerWidths:O}){const h=c.some(k=>k.position==="center"),w=Ke.reduce((k,d)=>(k[d]=c.filter(v=>v.position===d),k),{start:[],center:[],end:[]}),F=new Set,E=new Set,x=k=>{const d=wt(k.items,F,new Set(n.filter(m=>m.named&&m.contentKey===k.key&&E.has(m.key)).map(m=>m.key))),v=[];for(const m of d){const N=m.triggerGroupKey!=null?i.get(m.item.id):o.get(m.item.id);if(N==null||N<=0)return null;v.push(N)}return Pe(v,f.get(k.key)??0)},M=k=>{const d=[];for(const v of w[k]){const m=x(v);if(m==null)return null;m>0&&d.push(m)}if(k==="end"){for(const v of n)if(!v.named&&E.has(v.key)){const m=O.get(v.key);if(m==null||m<=0)return null;d.push(m)}}return Pe(d,e.get(k)??0)},G=()=>{if(h){const d=M("start"),v=M("center"),m=M("end");return d==null||v==null||m==null?null:v+Math.max(d,m)*2}const k=[];for(const d of Ke){const v=M(d);if(v==null)return null;v>0&&k.push(v)}return Pe(k,R)},P=G();if(P==null)return le;if(rt(P,r))for(const k of t){for(const v of k.itemIds)F.add(v);E.add(k.groupKey);const d=G();if(d==null)return le;if(!rt(d,r))break}return{overflowGroups:n.reduce((k,d)=>{const v=s.filter(m=>m.overflowGroupKey===d.key&&F.has(m.id));return v.length>0&&k.push({id:d.id,items:v,key:d.key,label:d.label,named:d.named,overflowGroup:d.overflowGroup,contentKey:d.contentKey}),k},[]),overflowedIds:F}}function Pn({content:e,onBeforeOverflowUpdate:t}){const r=be(),n=l.useMemo(()=>e.flatMap(u=>u.items),[e]),o=l.useRef(null),s=l.useRef({start:null,center:null,end:null}),i=l.useRef(new Map),c=l.useRef({}),f=l.useRef(new Map),R=l.useRef({}),O=l.useRef(new Map),h=l.useRef({}),w=l.useRef(new Map),F=l.useRef({}),E=l.useRef(new Map),x=l.useRef({}),M=l.useRef(new Map),G=l.useRef(null),P=l.useRef(null),k=l.useRef(!1),d=l.useRef(!1),v=l.useRef(null),m=l.useRef(new Map),N=l.useRef({}),I=l.useRef({}),B=l.useRef({}),[$,W]=l.useState(le),T=l.useMemo(()=>n.filter(u=>u.overflowMode!=="none"&&u.overflowGroup!=="shared"),[n]),_=l.useMemo(()=>Nn(n),[n]),K=l.useMemo(()=>Dn(n),[n]),L=l.useCallback(()=>{const u=o.current;if(!u)return le;const p=we(u).getComputedStyle(u),a=Number.parseFloat(p.paddingLeft||"0")||0,g=Number.parseFloat(p.paddingRight||"0")||0,y=Number.parseFloat(p.borderLeftWidth||"0")||0,ee=Number.parseFloat(p.borderRightWidth||"0")||0,oe=u.getBoundingClientRect().width-a-g-y-ee;if(oe<=0)return le;const te=Ge(p.columnGap||p.gap||"0"),J=new Map,de=new Map,De=new Map,Re=new Map,Se=new Map;for(const S of Ke){const j=s.current[S];if(!j){J.set(S,0);continue}const z=we(j).getComputedStyle(j);J.set(S,Ge(z.columnGap||z.gap||"0"))}for(const S of e){const j=c.current[S.key];if(!j)return le;const z=we(j).getComputedStyle(j);de.set(S.key,Ge(z.columnGap||z.gap||"0"))}for(const S of n){const j=R.current[S.id];if(j){const ue=nt(j);if(ue>0){De.set(S.id,ue),N.current[S.id]=ue;continue}}const z=N.current[S.id];if(z!=null&&z>0){De.set(S.id,z);continue}return le}for(const S of T){const j=Fe(h.current[S.id]);if(j>0){Re.set(S.id,j),I.current[S.id]=j;continue}const z=Fe(F.current[S.id]);if(z>0){Re.set(S.id,z),I.current[S.id]=z;continue}const ue=I.current[S.id];if(ue!=null&&ue>0){Re.set(S.id,ue);continue}return le}for(const S of _.filter(j=>!j.named)){const j=Fe(x.current[S.key]);if(j<=0){const z=B.current[S.key];if(z!=null&&z>0){Se.set(S.key,z);continue}return le}Se.set(S.key,j),B.current[S.key]=j}return Gn({bandGaps:J,collapseUnits:K,containerWidth:oe,groupDefinitions:_,itemWidths:De,items:n,namedTriggerWidths:Re,content:e,contentGaps:de,rootGap:te,triggerWidths:Se})},[K,_,n,T,e]),V=l.useRef(()=>{}),U=l.useCallback(()=>{if(r){if(k.current){d.current=!0;return}G.current!=null&&r.cancelAnimationFrame(G.current),G.current=r.requestAnimationFrame(()=>{G.current=null,k.current=!0;try{const u=L();t?.(),W(p=>Sn(p,u)?p:u)}finally{P.current=r.requestAnimationFrame(()=>{P.current=null,k.current=!1,d.current&&(d.current=!1,V.current())})}})}},[L,t,r]);ve(()=>(V.current=U,()=>{V.current=()=>{}}),[U]);const re=l.useCallback(u=>{switch(u.kind){case"item":return N.current[u.id];case"named-trigger":case"named-trigger-measure":return I.current[u.id];case"shared-trigger-measure":return B.current[u.groupKey]}},[]),X=l.useCallback((u,p)=>{switch(u.kind){case"item":N.current[u.id]=p;return;case"named-trigger":case"named-trigger-measure":I.current[u.id]=p;return;case"shared-trigger-measure":B.current[u.groupKey]=p;return}},[]),Y=l.useCallback((u,p)=>{var a;u&&(m.current.set(u,p),(a=v.current)===null||a===void 0||a.observe(u))},[]),Z=l.useCallback(u=>{var p;u&&(m.current.delete(u),(p=v.current)===null||p===void 0||p.unobserve(u))},[]),H=l.useCallback((u,p,a,g)=>{const y=u[p];y!==a&&(y&&Z(y),u[p]=a,a&&Y(a,g))},[Y,Z]);ve(()=>{U()},[U]),l.useEffect(()=>{const u=o.current;if(!u)return;let p=!1;const a=we(u),g=new a.ResizeObserver(y=>{let ee=!1;for(const oe of y){const te=m.current.get(oe.target);if(!te)continue;if(te.kind==="container"){ee=!0;continue}const J=te.kind==="item"?nt(oe.target):Fe(oe.target);J<=0||re(te)!==J&&(X(te,J),ee=!0)}ee&&V.current()});v.current=g,Y(u,{kind:"container"});for(const y of m.current.keys())g.observe(y);return a.document.fonts&&a.document.fonts.ready.then(()=>{p||V.current()}),()=>{p=!0,v.current=null,g.disconnect(),G.current!=null&&(a.cancelAnimationFrame(G.current),G.current=null),P.current!=null&&(a.cancelAnimationFrame(P.current),P.current=null),k.current=!1,d.current=!1}},[re,Y,X]);const A=l.useCallback(u=>{const p=O.current.get(u);if(p)return p;const a=g=>{H(R.current,u,g,{id:u,kind:"item"})};return O.current.set(u,a),a},[H]),q=l.useCallback(u=>{const p=w.current.get(u);if(p)return p;const a=g=>{H(h.current,u,g,{id:u,kind:"named-trigger"})};return w.current.set(u,a),a},[H]),b=l.useCallback(u=>{const p=E.current.get(u);if(p)return p;const a=g=>{H(F.current,u,g,{id:u,kind:"named-trigger-measure"})};return E.current.set(u,a),a},[H]),D=l.useCallback(u=>{const p=f.current.get(u);if(p)return p;const a=g=>{c.current[u]=g};return f.current.set(u,a),a},[]);return{containerRef:o,getBandRef:l.useCallback(u=>{const p=i.current.get(u);if(p)return p;const a=g=>{s.current[u]=g};return i.current.set(u,a),a},[]),getItemRef:A,getNamedTriggerMeasureRef:b,getNamedTriggerRef:q,getContentRef:D,getTriggerMeasureRef:l.useCallback(u=>{const p=M.current.get(u);if(p)return p;const a=g=>{H(x.current,u,g,{groupKey:u,kind:"shared-trigger-measure"})};return M.current.set(u,a),a},[H]),isOverflowing:$.overflowGroups.length>0,overflowGroups:$.overflowGroups,overflowedIds:$.overflowedIds,overflowTriggerGroups:_}}const se=pe("saltToolbar"),fe=pe("saltToolbarOverflow"),ot=["start","center","end"];function $e(e,t,r){return r.map((n,o)=>l.cloneElement(n,{key:`${e}-${t}-measurement-${String(n.key??o)}`}))}function lt(e){const t=e.activeElement;return!t||t===e.body||t===e.documentElement||!t.isConnected}const Zn=l.forwardRef(function({children:t,className:r,onBlurCapture:n,onFocusCapture:o,onKeyDownCapture:s,onPointerDownCapture:i,appearance:c="bordered",variant:f="primary",...R},O){const h=be();Ie({testId:"salt-toolbar",css:zt,window:h});const{mode:w,content:F}=Je(t),E=l.useMemo(()=>Je(t).content,[t]),x=l.useMemo(()=>F.flatMap(a=>a.items),[F]),M=l.useRef(!1),G=l.useRef(!1),P=l.useCallback(()=>{const a=h?.document;M.current&&a&&lt(a)&&(M.current=!1),G.current=M.current},[h]),{containerRef:k,getBandRef:d,getItemRef:v,getNamedTriggerMeasureRef:m,getNamedTriggerRef:N,getContentRef:I,getTriggerMeasureRef:B,overflowGroups:$,overflowTriggerGroups:W,overflowedIds:T}=Pn({content:E,onBeforeOverflowUpdate:P}),_=ge(O,k);l.useRef(!1);const K=l.useRef(new Map),[L,V]=l.useState({}),U=l.useMemo(()=>$.filter(a=>!a.named),[$]),re=l.useMemo(()=>$.filter(a=>a.named),[$]),X=l.useMemo(()=>new Map(W.map(a=>[a.key,a])),[W]),Y=l.useMemo(()=>x.filter(a=>a.overflowMode!=="none"&&a.overflowGroup!=="shared"),[x]),Z=l.useMemo(()=>ot.reduce((a,g)=>(a[g]=F.filter(y=>y.position===g),a),{start:[],center:[],end:[]}),[F]),H=Z.center.length>0,A=Tt({items:x,overflowedIds:T,scopeRef:k}),q=l.useMemo(()=>Array.from(T).sort().join("\0"),[T]),b=xt(A.getEntryFocusable),D=l.useCallback((a,g)=>{const y=`${a}:${g}`,ee=K.current.get(y);if(ee)return ee;const oe=te=>{V(J=>{var de;return((de=J[a])===null||de===void 0?void 0:de[g])===te?J:{...J,[a]:{...J[a],[g]:te}}})};return K.current.set(y,oe),oe},[]),u=l.useMemo(()=>x.reduce((a,g)=>{const y=L[g.id];return a[g.id]=y?.overflow??y?.main??y?.measurement??null,a},{}),[x,L]),p=l.useMemo(()=>x.filter(a=>{var g;return T.has(a.id)&&!(!((g=L[a.id])===null||g===void 0)&&g.overflow)}),[x,L,T]);return ve(()=>{if(!h||!G.current)return;const a=h.document,g=h.requestAnimationFrame(()=>{if(lt(a)){var y;(y=b())===null||y===void 0||y.focus({preventScroll:!0})}});return()=>{h.cancelAnimationFrame(g)}},[b,q,h]),l.useEffect(()=>{},[w]),C.jsx("div",{className:ye(se(),{[se("fallback")]:w==="invalid",[se("layout")]:w!=="invalid"},se(f),se(c),r),...R,"data-centered":w!=="invalid"&&H?"":void 0,"data-mode":w,[ne]:"main",ref:_,onBlurCapture:a=>{a.target!==a.currentTarget.ownerDocument.activeElement&&(M.current=!1),A.handleBlurCapture(a),n?.(a)},onFocusCapture:a=>{M.current=!0,A.handleFocusCapture(a),o?.(a)},onKeyDownCapture:a=>{A.handleKeyDownCapture(a),s?.(a)},onPointerDownCapture:a=>{A.handlePointerDownCapture(a),i?.(a)},role:"toolbar","aria-orientation":"horizontal",children:w==="invalid"?t:C.jsxs(un,{children:[C.jsx(On,{hostNodes:u,items:x}),C.jsxs("div",{"aria-hidden":!0,className:se("measurements"),children:[W.filter(a=>!a.named).map(a=>C.jsx(Be,{appearance:"transparent",className:se("measureTrigger"),ref:B(a.key),sentiment:"neutral",tabIndex:-1,children:C.jsx(Ae,{label:a.label,named:a.named})},a.id)),Y.map(a=>{const g=X.get(a.overflowGroupKey);return g?C.jsxs("div",{className:fe("slot"),ref:m(a.id),children:[$e(a.id,"leading",a.leadingDecorations),C.jsx("div",{className:fe("item"),children:C.jsx(Be,{appearance:"transparent",className:fe("trigger"),sentiment:"neutral",tabIndex:-1,children:C.jsx(Ae,{label:g.label,named:g.named})})})]},`measure-${a.id}`):null}),p.map(a=>C.jsxs("div",{className:fe("slot"),ref:v(a.id),children:[$e(a.id,"leading",a.leadingDecorations),C.jsx("div",{className:fe("item"),children:C.jsx("div",{className:fe("itemHost"),ref:D(a.id,"measurement")})}),$e(a.id,"trailing",a.trailingDecorations)]},`measure-item-${a.id}`))]}),ot.map(a=>{const g=Z[a];return H||(a==="end"?g.length>0||U.length>0:g.length>0)?C.jsxs("div",{className:se("band"),"data-band-position":a,ref:d(a),children:[g.map(y=>C.jsx(Fn,{focusMemoryRef:A.rememberedFocusRef,getItemHostRef:D,getItemRef:v,getNamedTriggerRef:N,getContentRef:I,onItemFocus:A.rememberItemFocus,overflowGroups:re.filter(ee=>ee.contentKey===y.key),overflowedIds:T,content:y},y.key)),a==="end"?U.map(y=>C.jsx(Ct,{focusMemoryRef:A.rememberedFocusRef,getItemHostRef:D,group:y,onItemFocus:A.rememberItemFocus},y.id)):null]},a):null})]})})}),$n="_root_1sii2_1",Wn="_control_1sii2_8",Bn="_preview_1sii2_14",We={root:$n,control:Wn,preview:Bn},er=({children:e,defaultWidth:t=100,minWidth:r=25,maxWidth:n=100,label:o="Container width"})=>{const s=at(),[i,c]=l.useState(t);return C.jsxs("div",{className:We.root,children:[C.jsxs("div",{className:We.control,children:[C.jsx(Wt,{id:s,styleAs:"label",children:o}),C.jsx(Bt,{"aria-labelledby":s,min:r,max:n,value:i,minLabel:`${r}%`,maxLabel:`${n}%`,format:f=>`${f}%`,onChange:(f,R)=>c(R)})]}),C.jsx("div",{className:We.preview,style:{inlineSize:`${i}%`},children:e})]})};export{er as R,Zn as T,Ht as a,it as b};
