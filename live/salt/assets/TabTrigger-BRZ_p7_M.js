import{m as me}from"./makePrefixer-CBS7WdFM.js";import{u as ve}from"./useForkRef-BO3eHP28.js";import{b as Ce,r as s,u as pe,a as he,d as Ee,e as q,j as K,c as fe}from"./index-DinP48vE.js";import{r as ct}from"./index-ZB5LAn8U.js";import{u as ft}from"./useAriaAnnouncer-CsAr6vq1.js";import{c as dt}from"./capitalize-BvaVwY7B.js";import{u as Ie}from"./useEventCallback-BJzKvH_1.js";import{u as qe}from"./usePrevious-BUZhSSkg.js";import{B as bt}from"./Button-Bwz4E-OF.js";import{u as vt}from"./SemanticIconProvider-Co3YmJPe.js";import{u as mt,a as pt}from"./useFloatingUI-Vfb-ydXl.js";import{o as ht,s as gt,f as Tt,e as yt,u as wt,c as xt,a as St}from"./floating-ui.react-Cfuja7BZ.js";import{o as be}from"./ownerWindow-DZ2govts.js";import{u as Ct}from"./useControlled-C4ZDwDBQ.js";const Ge=Ce("TabContext",{focused:!1,selected:!1,disabled:!1,value:"",actions:[],registerAction:()=>()=>{}});function Rt(){return s.useContext(Ge)}const Ke=Ce("TabsContext",{getFirst:()=>null,getLast:()=>null,getNext:()=>null,getPrevious:()=>null,item:()=>null,getIndex:()=>-1,itemAt:()=>null,sortItems:()=>{},renderMode:"inline",registerBootstrapTab:()=>()=>{},setBootstrapTabReady:()=>{},setBootstrapOverflowReady:()=>{},selected:void 0,registerTab:()=>()=>{},updateTab:()=>{},registerRenderedTab:()=>()=>{},updateRenderedTab:()=>{},getRenderedTab:()=>{},getRenderedTabOrder:()=>-1,renderedTabs:[],registerPanel:()=>()=>{},getPanelId:()=>{},getTabId:()=>{},setSelected:()=>{},activeTab:{current:void 0},selectionFromOverflowValueRef:{current:null},menuOpen:!1,setMenuOpen:()=>{},removalVersion:0,getRemovedItems:()=>new Map,peekRemovedItems:()=>new Map});function Re(){return s.useContext(Ke)}const kt=.5;function ce(e){return e&&(e.getBoundingClientRect().width||e.clientWidth)||0}function Le(e){if(!e)return 0;const t=e.offsetWidth-e.clientWidth;return Math.max(ce(e),e.scrollWidth+t)}function Ue(e){return Number.parseFloat(e.columnGap||e.gap||"0")||0}function Xe(e){const t=new Map;for(const n of e)t.set(n,ce(n));return t}function Qe(e,t,n,a=kt){const o=e.get(t);return e.set(t,n),o===void 0?!1:Math.abs(o-n)>a}const Et=.5;function It(e){return e.closest(".saltTabOverflowList-list")||e.closest(".saltTabList-measureContainer")}function Lt({hostElement:e,renderMode:t,tabRootRef:n,targetWindow:a,updateRenderedTab:o,value:m}){s.useEffect(()=>{if(!e)return;const u=n.current,l=a?.ResizeObserver,c=a?.MutationObserver;if(!u||!l)return;const f=(S=!1)=>{if(!u.isConnected||!S&&It(u))return;const _=Le(u);_<=Et||o(m,{width:_})};let i=null;const C=(S=!1)=>{if(!a?.requestAnimationFrame){f(S);return}i!=null&&a.cancelAnimationFrame(i),i=a.requestAnimationFrame(()=>{i=null,f(S)})};t==="portal"?C(!0):f(!0);const w=new l(()=>{f()});w.observe(u);const h=c?new c(()=>{C()}):null;return h?.observe(u,{childList:!0,characterData:!0,subtree:!0}),()=>{i!=null&&a&&a.cancelAnimationFrame(i),h?.disconnect(),w.disconnect()}},[e,t,n,a,o,m])}var Ot=`/* Class applied to root Tab element */
.saltTab {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  appearance: none;
  -webkit-appearance: none;
  gap: var(--salt-spacing-100);
  border: none;
  border-left: var(--salt-size-fixed-100) var(--salt-borderStyle-solid) transparent;
  border-right: var(--salt-size-fixed-100) var(--salt-borderStyle-solid) transparent;
  white-space: pre;
  min-height: calc(var(--salt-size-base) + var(--salt-spacing-100));
  min-width: 4em;
  padding: var(--salt-spacing-50) var(--salt-spacing-100);
  position: relative;
  flex-shrink: 0;
  box-sizing: border-box;
  overflow: hidden;

  cursor: var(--salt-cursor-hover);
  color: var(--salt-content-primary-foreground);
  font-weight: var(--salt-text-fontWeight);
  font-family: var(--salt-text-fontFamily);
  text-align: var(--salt-text-textAlign);
  letter-spacing: var(--salt-text-letterSpacing);
  line-height: var(--salt-text-lineHeight);
  font-size: var(--salt-text-fontSize);
  max-width: 100%;
}

@supports selector(:has(*)) {
  .saltTabList:has([data-overflowbutton]) .saltTab {
    /* 100% of the tab list but reserving space for the overflow button */
    max-width: calc(100% - var(--salt-spacing-100) - var(--salt-size-base));
  }
}

.saltTab::after {
  content: "";
  position: absolute;
  left: calc(var(--salt-size-fixed-100) * -1);
  right: calc(var(--salt-size-fixed-100) * -1);
  height: var(--salt-size-indicator);
}

.saltTabList-bordered .saltTab::after {
  top: 0;
}

.saltTabList-transparent .saltTab::after {
  bottom: 0;
}

.saltTab:hover::after,
.saltTab-focusVisible::after {
  background: var(--salt-navigable-indicator-hover);
}

.saltTab-disabled:hover::after,
.saltTab-disabled.saltTab-focusVisible::after {
  background: none;
}

.saltTab-focusVisible {
  outline: var(--salt-focused-outline);
}

.saltTabList-bordered .saltTab.saltTab-selected {
  background: var(--saltTabList-activeColor);
  border-left: var(--salt-size-fixed-100) var(--salt-borderStyle-solid) var(--salt-separable-secondary-borderColor);
  border-right: var(--salt-size-fixed-100) var(--salt-borderStyle-solid) var(--salt-separable-secondary-borderColor);
}

.saltTab.saltTab-selected::after {
  background: var(--salt-navigable-accent-indicator-active);
}

.saltTab.saltTab-disabled {
  cursor: var(--salt-cursor-disabled);
  color: var(--salt-content-primary-foreground-disabled);
}
`;const we=me("saltTab"),vr=s.forwardRef(function(t,n){const{children:a,className:o,disabled:m,onBlur:u,onMouseDown:l,onFocus:c,onFocusCapture:f,value:i,id:C,...w}=t,h=pe();he({testId:"salt-tab",css:Ot,window:h});const{selected:S,activeTab:_,renderMode:p,registerBootstrapTab:g,setBootstrapTabReady:d,registerRenderedTab:r,updateRenderedTab:b}=Re(),v=!!m,M=Ee(C),L=s.useRef(!1),[y,V]=s.useState(!1),[T,j]=s.useState(!1),[A,R]=s.useState(null),F=s.useRef(null),O=s.useRef(null),H=N=>{f?.(N),M&&(_.current={value:i,id:M})},$=N=>{c?.(N),j(!0),!L.current&&N.target.getAttribute("role")==="tab"&&V(!0),L.current=!1},x=N=>{u?.(N),j(!1),V(!1)},E=N=>{l?.(N),M&&(_.current={value:i,id:M}),L.current=!0},[k,z]=s.useState(()=>new Set),G=s.useCallback(N=>(z(D=>{if(D.has(N))return D;const Q=new Set(D);return Q.add(N),Q}),()=>{z(D=>{if(!D.has(N))return D;const Q=new Set(D);return Q.delete(N),Q})}),[]),X=s.useMemo(()=>Array.from(k),[k]),J=s.useMemo(()=>({tabId:M,selected:S===i,focused:T,value:i,disabled:v,actions:X,registerAction:G}),[M,S,i,T,v,X,G]);q(()=>{const N=h?.document;if(!N)return;const D=N.createElement("div");return D.dataset.tabHost=i,D.role="presentation",D.style.display="contents",R(D),()=>{D.remove()}},[h,i]),q(()=>{if(p==="inline")return g(i)},[g,p,i]),q(()=>(d(i,A!=null),()=>{d(i,!1)}),[A,d,i]),q(()=>{if(!(!A||!M))return r({host:A,id:M,marker:F.current,root:O.current,trigger:null,value:i,width:Le(O.current)})},[A,M,r,i]),q(()=>{const N={marker:F.current,root:O.current};p==="inline"&&(N.width=Le(O.current)),b(i,N)},[p,b,i]),Lt({hostElement:A,renderMode:p,tabRootRef:O,targetWindow:h,updateRenderedTab:b,value:i});const te=ve(O,n),Z=K.jsx(Ge.Provider,{value:J,children:K.jsx("div",{className:fe(we(),{[we("selected")]:S===i,[we("disabled")]:v,[we("focusVisible")]:y},o),"data-overflowitem":"true","data-value":i,ref:te,onMouseDown:E,onFocusCapture:H,onFocus:$,onBlur:x,role:"presentation",...w,children:a})});return K.jsxs(K.Fragment,{children:[K.jsx("span",{role:"presentation","data-tab-marker":"",hidden:!0,ref:F}),p==="inline"?Z:A?ct.createPortal(Z,A):null]})});var Mt=`.saltTabBar {
  display: flex;
  align-items: center;
  flex-direction: row;
  position: relative;
  box-sizing: border-box;
  min-width: 0;
  max-width: 100%;
}

.saltTabBar-strip {
  display: flex;
  align-items: center;
  flex-direction: row;
  flex: 1 1 auto;
  gap: var(--salt-spacing-100);
  box-sizing: border-box;
  min-width: 0;
  max-width: 100%;
}

.saltTabBar-divider::before {
  content: "";
  position: absolute;
  inset: auto 0 0 0;
  height: var(--salt-size-fixed-100);
  border-bottom: var(--salt-size-fixed-100) var(--salt-borderStyle-solid) var(--salt-separable-secondary-borderColor);
}

.saltTabBar-inset {
  padding-left: var(--salt-spacing-300);
  padding-right: var(--salt-spacing-300);
}
`;const xe=me("saltTabBar"),mr=s.forwardRef(function(t,n){const{className:a,children:o,divider:m,inset:u,...l}=t,c=pe();return he({testId:"salt-tab-bar",css:Mt,window:c}),K.jsx("div",{className:fe(xe(),{[xe("divider")]:m,[xe("inset")]:u},a),...l,ref:n,children:K.jsx("div",{className:xe("strip"),children:o})})}),Ye=Ce("TabListLayoutContext",null);function At(){return s.useContext(Ye)}const Je=Ce("TabSlotRegistryContext",null);function Ft(){return s.useContext(Je)}function Nt({maxAttempts:e=120,targetWindow:t}){const n=s.useRef(null),a=s.useCallback(()=>{n.current!=null&&t&&(t.cancelAnimationFrame(n.current),n.current=null)},[t]),o=s.useCallback(m=>{const u=t?.document;if(!u){var l;(l=m())===null||l===void 0||l.focus({preventScroll:!0});return}a();let c=0;const f=()=>{const i=m();if(!i?.isConnected){if(c>=e||!t?.requestAnimationFrame)return;c+=1,n.current=t.requestAnimationFrame(f);return}if(i.focus({preventScroll:!0}),u.activeElement===i||c>=e){n.current=null;return}c+=1,t?.requestAnimationFrame?n.current=t.requestAnimationFrame(f):queueMicrotask(f)};f()},[a,e,t]);return s.useEffect(()=>()=>{a()},[a]),{cancelScheduledFocus:a,focusElementWithRetry:o}}function de(e){if(!e||typeof e!="object")return!1;const t=e.ownerDocument,n=t?.defaultView;return!!n&&e instanceof n.HTMLElement}function Pt({removalVersion:e,targetWindow:t,tabstripRef:n,overflowListRef:a,handleTabRemoval:o,pendingRemovalRecoveryRef:m,pendingRemovalRecoveryRetriesRef:u}){s.useEffect(()=>{if(e<1)return;m.current=!0,u.current=0;const l=t?.requestAnimationFrame(()=>{o()});return()=>{l!=null&&t?.cancelAnimationFrame(l)}},[o,m,u,e,t]),s.useEffect(()=>{const l=f=>{var i,C;return f?(((i=n.current)===null||i===void 0?void 0:i.contains(f))??!1)||(((C=a.current)===null||C===void 0?void 0:C.contains(f))??!1):!1},c=f=>{if(!m.current)return;const i=de(f.target)&&l(f.target),C=de(f.relatedTarget)&&l(f.relatedTarget);i&&!C&&(t?.requestAnimationFrame?t.requestAnimationFrame(()=>o()):queueMicrotask(()=>o()))};return t?.document.addEventListener("focusout",c,!0),()=>{t?.document.removeEventListener("focusout",c,!0)}},[o,a,m,n,t])}function je(e){const t=e.activeElement;return!t||t===e.body||t===e.documentElement||!t.isConnected}function Dt({activeTab:e,focusElementWithRetry:t,focusWithinRef:n,getFirst:a,getIndex:o,getLast:m,getRemovedItems:u,getRenderedTab:l,getSelectedTabElement:c,isLayoutSettled:f,item:i,itemAt:C,maxRetryAttempts:w,menuOpen:h,overflowButtonRef:S,overflowListRef:_,peekRemovedItems:p,pendingRemovalRecoveryRef:g,pendingRemovalRecoveryRetriesRef:d,removalRecoveryRafRef:r,removalVersion:b,selected:v,setSelected:M,tabstripRef:L,targetWindow:y}){const V=s.useCallback(()=>{g.current=!1,d.current=0,u()},[u,g,d]),T=s.useRef(new WeakSet),j=s.useRef(null),A=s.useRef(!0),R=x=>{let E=(x>=0?C(x):null)??(x>0?C(x-1):null)??m()??a();if(E?.element===S.current){const k=o(E.id);E=(k>0?C(k-1):null)??(x>0?C(x-1):null)??a()}return E?.element?E:null},F=x=>{if(!y?.requestAnimationFrame){x();return}y.requestAnimationFrame(()=>{y.requestAnimationFrame(x)})},O=Ie(()=>{const x=v!==void 0&&!l(v);let E;for(const z of p().values())T.current.has(z)||(T.current.add(z),x&&z.value===v&&(E=z));if(!E)return;const k=R(E.staleIndex??-1);k&&(j.current=E,M(null,k.value,"removal"))});q(()=>{const x=y?.document;b>0&&x&&(A.current=n.current||!je(x))},[n,b,y]),q(()=>{b>0&&(f||h)&&O()},[f,h,b,O]);const H=(x,E)=>x!==void 0&&(x===v||E!==void 0&&E===j.current),$=Ie(()=>{var x;const E=y?.document;if(!E)return;if(O(),!A.current){V();return}const k=H((x=e.current)===null||x===void 0?void 0:x.value,e.current?p().get(e.current.id):void 0),z=()=>{var N;if(je(E))return!0;const D=E.activeElement;if(!de(D))return!1;if(!h){var Q;return D===S.current?k:((Q=L.current)===null||Q===void 0?void 0:Q.contains(D))&&D.getAttribute("role")!=="tab"}return D===S.current?!0:!((N=_.current)===null||N===void 0)&&N.contains(D)?D.getAttribute("role")!=="tab":!1};if(!z()){if(g.current&&r.current==null)if(d.current<w){if(d.current+=1,!y?.requestAnimationFrame){$();return}r.current=y.requestAnimationFrame(()=>{r.current=null,$()})}else V();return}if(!e.current){V();return}const G=u().get(e.current.id);if(!G){V();return}V();const X=H(G.value,G),J=G.staleIndex??-1,te=G.id;F(()=>{var N;const D=i(te),Q=l(G.value),ie=E.activeElement===S.current;if(!(D==null||(N=D.element)===null||N===void 0)&&N.isConnected&&Q?.trigger===D.element&&!(X&&ie)){z()&&t(()=>{var W;return(W=i(te))===null||W===void 0?void 0:W.element});return}if(!z())return;const P=R(J);P&&t(()=>X?c()??P.element:P.element)})});return s.useEffect(()=>()=>{r.current!=null&&y&&y.cancelAnimationFrame(r.current)},[r,y]),$}var jt=Object.prototype.toString;function Vt(e){return typeof e=="function"||jt.call(e)==="[object Function]"}function _t(e){var t=Number(e);return isNaN(t)?0:t===0||!isFinite(t)?t:(t>0?1:-1)*Math.floor(Math.abs(t))}var zt=Math.pow(2,53)-1;function Bt(e){var t=_t(e);return Math.min(Math.max(t,0),zt)}function ae(e,t){var n=Array,a=Object(e);if(e==null)throw new TypeError("Array.from requires an array-like object - not null or undefined");for(var o=Bt(a.length),m=Vt(n)?Object(new n(o)):new Array(o),u=0,l;u<o;)l=a[u],m[u]=l,u+=1;return m.length=o,m}function ye(e){"@babel/helpers - typeof";return ye=typeof Symbol=="function"&&typeof Symbol.iterator=="symbol"?function(t){return typeof t}:function(t){return t&&typeof Symbol=="function"&&t.constructor===Symbol&&t!==Symbol.prototype?"symbol":typeof t},ye(e)}function $t(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function Ht(e,t){for(var n=0;n<t.length;n++){var a=t[n];a.enumerable=a.enumerable||!1,a.configurable=!0,"value"in a&&(a.writable=!0),Object.defineProperty(e,Ze(a.key),a)}}function qt(e,t,n){return t&&Ht(e.prototype,t),Object.defineProperty(e,"prototype",{writable:!1}),e}function Gt(e,t,n){return t=Ze(t),t in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function Ze(e){var t=Kt(e,"string");return ye(t)=="symbol"?t:t+""}function Kt(e,t){if(ye(e)!="object"||!e)return e;var n=e[Symbol.toPrimitive];if(n!==void 0){var a=n.call(e,t);if(ye(a)!="object")return a;throw new TypeError("@@toPrimitive must return a primitive value.")}return(t==="string"?String:Number)(e)}var Ut=(function(){function e(){var t=arguments.length>0&&arguments[0]!==void 0?arguments[0]:[];$t(this,e),Gt(this,"items",void 0),this.items=t}return qt(e,[{key:"add",value:function(n){return this.has(n)===!1&&this.items.push(n),this}},{key:"clear",value:function(){this.items=[]}},{key:"delete",value:function(n){var a=this.items.length;return this.items=this.items.filter(function(o){return o!==n}),a!==this.items.length}},{key:"forEach",value:function(n){var a=this;this.items.forEach(function(o){n(o,o,a)})}},{key:"has",value:function(n){return this.items.indexOf(n)!==-1}},{key:"size",get:function(){return this.items.length}}])})();const Xt=typeof Set>"u"?Set:Ut;function ee(e){var t;return(t=e.localName)!==null&&t!==void 0?t:e.tagName.toLowerCase()}var Qt={article:"article",aside:"complementary",button:"button",datalist:"listbox",dd:"definition",details:"group",dialog:"dialog",dt:"term",fieldset:"group",figure:"figure",form:"form",footer:"contentinfo",h1:"heading",h2:"heading",h3:"heading",h4:"heading",h5:"heading",h6:"heading",header:"banner",hr:"separator",html:"document",legend:"legend",li:"listitem",math:"math",main:"main",menu:"list",nav:"navigation",ol:"list",optgroup:"group",option:"option",output:"status",progress:"progressbar",section:"region",summary:"button",table:"table",tbody:"rowgroup",textarea:"textbox",tfoot:"rowgroup",td:"cell",th:"columnheader",thead:"rowgroup",tr:"row",ul:"list"},Yt={caption:new Set(["aria-label","aria-labelledby"]),code:new Set(["aria-label","aria-labelledby"]),deletion:new Set(["aria-label","aria-labelledby"]),emphasis:new Set(["aria-label","aria-labelledby"]),generic:new Set(["aria-label","aria-labelledby","aria-roledescription"]),insertion:new Set(["aria-label","aria-labelledby"]),none:new Set(["aria-label","aria-labelledby"]),paragraph:new Set(["aria-label","aria-labelledby"]),presentation:new Set(["aria-label","aria-labelledby"]),strong:new Set(["aria-label","aria-labelledby"]),subscript:new Set(["aria-label","aria-labelledby"]),superscript:new Set(["aria-label","aria-labelledby"])};function Jt(e,t){return["aria-atomic","aria-busy","aria-controls","aria-current","aria-description","aria-describedby","aria-details","aria-dropeffect","aria-flowto","aria-grabbed","aria-hidden","aria-keyshortcuts","aria-label","aria-labelledby","aria-live","aria-owns","aria-relevant","aria-roledescription"].some(function(n){var a;return e.hasAttribute(n)&&!((a=Yt[t])!==null&&a!==void 0&&a.has(n))})}function We(e,t){return Jt(e,t)}function Zt(e){var t=en(e);if(t===null||Oe.indexOf(t)!==-1){var n=Wt(e);if(Oe.indexOf(t||"")===-1||We(e,n||""))return n}return t}function Wt(e){var t=Qt[ee(e)];if(t!==void 0)return t;switch(ee(e)){case"a":case"area":case"link":if(e.hasAttribute("href"))return"link";break;case"img":return e.getAttribute("alt")===""&&!We(e,"img")?"presentation":"img";case"input":{var n=e,a=n.type;switch(a){case"button":case"image":case"reset":case"submit":return"button";case"checkbox":case"radio":return a;case"range":return"slider";case"email":case"tel":case"text":case"url":return e.hasAttribute("list")?"combobox":"textbox";case"search":return e.hasAttribute("list")?"combobox":"searchbox";case"number":return"spinbutton";default:return null}}case"select":return e.hasAttribute("multiple")||e.size>1?"listbox":"combobox"}return null}function en(e){var t=e.getAttribute("role");if(t!==null){var n=t.trim().split(" ")[0];if(n.length>0)return n}return null}var Oe=["presentation","none"];function U(e){return e!==null&&e.nodeType===e.ELEMENT_NODE}function et(e){return U(e)&&ee(e)==="caption"}function Se(e){return U(e)&&ee(e)==="input"}function tn(e){return U(e)&&ee(e)==="optgroup"}function nn(e){return U(e)&&ee(e)==="select"}function rn(e){return U(e)&&ee(e)==="table"}function an(e){return U(e)&&ee(e)==="textarea"}function sn(e){var t=e.ownerDocument===null?e:e.ownerDocument,n=t.defaultView;if(n===null)throw new TypeError("no window available");return n}function on(e){return U(e)&&ee(e)==="fieldset"}function ln(e){return U(e)&&ee(e)==="legend"}function un(e){return U(e)&&ee(e)==="slot"}function cn(e){return U(e)&&e.ownerSVGElement!==void 0}function fn(e){return U(e)&&ee(e)==="svg"}function dn(e){return cn(e)&&ee(e)==="title"}function Me(e,t){if(U(e)&&e.hasAttribute(t)){var n=e.getAttribute(t).split(" "),a=e.getRootNode?e.getRootNode():e.ownerDocument;return n.map(function(o){return a.getElementById(o)}).filter(function(o){return o!==null})}return[]}function ue(e,t){return U(e)?t.indexOf(Zt(e))!==-1:!1}function bn(e){return e.trim().replace(/\s\s+/g," ")}function vn(e,t){if(!U(e))return!1;if(e.hasAttribute("hidden")||e.getAttribute("aria-hidden")==="true")return!0;var n=t(e);return n.getPropertyValue("display")==="none"||n.getPropertyValue("visibility")==="hidden"}function mn(e){return ue(e,["button","combobox","listbox","textbox"])||tt(e,"range")}function tt(e,t){if(!U(e))return!1;if(t==="range")return ue(e,["meter","progressbar","scrollbar","slider","spinbutton"]);throw new TypeError("No knowledge about abstract role '".concat(t,"'. This is likely a bug :("))}function Ve(e,t){var n=ae(e.querySelectorAll(t));return Me(e,"aria-owns").forEach(function(a){n.push.apply(n,ae(a.querySelectorAll(t)))}),n}function pn(e){return nn(e)?e.selectedOptions||Ve(e,"[selected]"):Ve(e,'[aria-selected="true"]')}function hn(e){return ue(e,Oe)}function gn(e){return et(e)}function Tn(e){return ue(e,["button","cell","checkbox","columnheader","gridcell","heading","label","legend","link","menuitem","menuitemcheckbox","menuitemradio","option","radio","row","rowheader","switch","tab","tooltip","treeitem"])}function yn(e){return!1}function wn(e){return Se(e)||an(e)?e.value:e.textContent||""}function _e(e){var t=e.getPropertyValue("content");return/^["'].*["']$/.test(t)?t.slice(1,-1):""}function nt(e){var t=ee(e);return t==="button"||t==="input"&&e.getAttribute("type")!=="hidden"||t==="meter"||t==="output"||t==="progress"||t==="select"||t==="textarea"}function rt(e){if(nt(e))return e;var t=null;return e.childNodes.forEach(function(n){if(t===null&&U(n)){var a=rt(n);a!==null&&(t=a)}}),t}function xn(e){if(e.control!==void 0)return e.control;var t=e.getAttribute("for");return t!==null?e.ownerDocument.getElementById(t):rt(e)}function Sn(e){var t=e.labels;if(t===null)return t;if(t!==void 0)return ae(t);if(!nt(e))return null;var n=e.ownerDocument;return ae(n.querySelectorAll("label")).filter(function(a){return xn(a)===e})}function Cn(e){var t=e.assignedNodes();return t.length===0?ae(e.childNodes):t}function Rn(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{},n=new Xt,a=typeof Map>"u"?void 0:new Map,o=sn(e),m=t.compute,u=m===void 0?"name":m,l=t.computedStyleSupportsPseudoElements,c=l===void 0?t.getComputedStyle!==void 0:l,f=t.getComputedStyle,i=f===void 0?o.getComputedStyle.bind(o):f,C=t.hidden,w=C===void 0?!1:C,h=function(b,v){if(v!==void 0)throw new Error("use uncachedGetComputedStyle directly for pseudo elements");if(a===void 0)return i(b);var M=a.get(b);if(M)return M;var L=i(b,v);return a.set(b,L),L};function S(r,b){var v="";if(U(r)&&c){var M=i(r,"::before"),L=_e(M);v="".concat(L," ").concat(v)}var y=un(r)?Cn(r):ae(r.childNodes).concat(Me(r,"aria-owns"));if(y.forEach(function(j){var A=d(j,{isEmbeddedInLabel:b.isEmbeddedInLabel,isReferenced:!1,recursion:!0}),R=U(j)?h(j).getPropertyValue("display"):"inline",F=R!=="inline"?" ":"";v+="".concat(F).concat(A).concat(F)}),U(r)&&c){var V=i(r,"::after"),T=_e(V);v="".concat(v," ").concat(T)}return v.trim()}function _(r,b){var v=r.getAttributeNode(b);return v!==null&&!n.has(v)&&v.value.trim()!==""?(n.add(v),v.value):null}function p(r){return U(r)?_(r,"title"):null}function g(r){if(!U(r))return null;if(on(r)){n.add(r);for(var b=ae(r.childNodes),v=0;v<b.length;v+=1){var M=b[v];if(ln(M))return d(M,{isEmbeddedInLabel:!1,isReferenced:!1,recursion:!1})}}else if(rn(r)){n.add(r);for(var L=ae(r.childNodes),y=0;y<L.length;y+=1){var V=L[y];if(et(V))return d(V,{isEmbeddedInLabel:!1,isReferenced:!1,recursion:!1})}}else if(fn(r)){n.add(r);for(var T=ae(r.childNodes),j=0;j<T.length;j+=1){var A=T[j];if(dn(A))return A.textContent}return null}else if(ee(r)==="img"||ee(r)==="area"){var R=_(r,"alt");if(R!==null)return R}else if(tn(r)){var F=_(r,"label");if(F!==null)return F}if(Se(r)&&(r.type==="button"||r.type==="submit"||r.type==="reset")){var O=_(r,"value");if(O!==null)return O;if(r.type==="submit")return"Submit";if(r.type==="reset")return"Reset"}var H=Sn(r);if(H!==null&&H.length!==0)return n.add(r),ae(H).map(function(k){return d(k,{isEmbeddedInLabel:!0,isReferenced:!1,recursion:!0})}).filter(function(k){return k.length>0}).join(" ");if(Se(r)&&r.type==="image"){var $=_(r,"alt");if($!==null)return $;var x=_(r,"title");return x!==null?x:"Submit Query"}if(ue(r,["button"])){var E=S(r,{isEmbeddedInLabel:!1});if(E!=="")return E}return null}function d(r,b){if(n.has(r))return"";if(!w&&vn(r,h)&&!b.isReferenced)return n.add(r),"";var v=U(r)?r.getAttributeNode("aria-labelledby"):null,M=v!==null&&!n.has(v)?Me(r,"aria-labelledby"):[];if(u==="name"&&!b.isReferenced&&M.length>0)return n.add(v),M.map(function(R){return d(R,{isEmbeddedInLabel:b.isEmbeddedInLabel,isReferenced:!0,recursion:!1})}).join(" ");var L=b.recursion&&mn(r)&&u==="name";if(!L){var y=(U(r)&&r.getAttribute("aria-label")||"").trim();if(y!==""&&u==="name")return n.add(r),y;if(!hn(r)){var V=g(r);if(V!==null)return n.add(r),V}}if(ue(r,["menu"]))return n.add(r),"";if(L||b.isEmbeddedInLabel||b.isReferenced){if(ue(r,["combobox","listbox"])){n.add(r);var T=pn(r);return T.length===0?Se(r)?r.value:"":ae(T).map(function(R){return d(R,{isEmbeddedInLabel:b.isEmbeddedInLabel,isReferenced:!1,recursion:!0})}).join(" ")}if(tt(r,"range"))return n.add(r),r.hasAttribute("aria-valuetext")?r.getAttribute("aria-valuetext"):r.hasAttribute("aria-valuenow")?r.getAttribute("aria-valuenow"):r.getAttribute("value")||"";if(ue(r,["textbox"]))return n.add(r),wn(r)}if(Tn(r)||U(r)&&b.isReferenced||gn(r)||yn()){var j=S(r,{isEmbeddedInLabel:b.isEmbeddedInLabel});if(j!=="")return n.add(r),j}if(r.nodeType===r.TEXT_NODE)return n.add(r),r.textContent||"";if(b.recursion)return n.add(r),S(r,{isEmbeddedInLabel:b.isEmbeddedInLabel});var A=p(r);return A!==null?(n.add(r),A):(n.add(r),"")}return bn(d(e,{isEmbeddedInLabel:!1,isReferenced:u==="description",recursion:!1}))}function kn(e){return ue(e,["caption","code","deletion","emphasis","generic","insertion","none","paragraph","presentation","strong","subscript","superscript"])}function En(e){var t=arguments.length>1&&arguments[1]!==void 0?arguments[1]:{};return kn(e)?"":Rn(e,t)}function In(e){const t=e.activeElement;return!t||t===e.body||t===e.documentElement||!t.isConnected}function Ln(e){return En(e).trim()}function On({announce:e,focusElementWithRetry:t,focusWithinRef:n,getRenderedTab:a,getSelectedTabElement:o,menuOpen:m,resolvedOverflowActiveValue:u,selected:l,selectionFromOverflowValueRef:c,targetWindow:f}){const i=qe(l,[l]),C=s.useCallback(()=>{t(o)},[t,o]),w=Ie(h=>{var S;return(S=a(h))===null||S===void 0?void 0:S.trigger});q(()=>{!m||!u||t(()=>w(u))},[t,w,m,u]),q(()=>{var h;const S=f?.document;!S||l===void 0||i===void 0||l===i||In(S)&&(!(!((h=w(i))===null||h===void 0)&&h.isConnected)&&!n.current||C())},[C,n,w,i,l,f]),q(()=>{const h=c.current;if(h==null||l===void 0||l===i)return;if(l!==h){c.current=null;return}C();const S=o();e(`${S&&Ln(S)||l} moved to main tab list`,100),c.current=null},[e,o,i,C,l,c])}var Mn=`.saltTabOverflowList {
  position: relative;
}

.saltTabOverflowList-list {
  background: var(--salt-container-primary-background);
  border: var(--salt-size-fixed-100) var(--salt-borderStyle-solid) var(--salt-selectable-borderColor-selected);
  overflow: hidden;
  overflow-y: auto;
  position: absolute;
  box-shadow: var(--salt-overlayable-shadow-popout);
  box-sizing: border-box;
  border-radius: var(--salt-palette-corner, 0);
  z-index: var(--salt-zIndex-flyover);
}

.saltTabOverflowList-listContainer {
  display: flex;
  flex-direction: column;
  gap: var(--salt-spacing-fixed-100);
  max-height: inherit;
  min-height: inherit;
}

.saltTabOverflowList-list .saltTab {
  color: var(--salt-content-primary-foreground);
  background: var(--salt-selectable-background);
  font-size: var(--salt-text-fontSize);
  font-weight: var(--salt-text-fontWeight);
  min-height: calc(var(--salt-size-base) + var(--salt-spacing-100));
  padding-left: var(--salt-spacing-100);
  padding-right: var(--salt-spacing-100);
  display: flex;
  gap: var(--salt-spacing-100);
  position: relative;
  align-items: center;
  cursor: var(--salt-cursor-hover);
  box-sizing: border-box;
  flex-shrink: 0;
  justify-content: flex-start;
}

@supports selector(:has(*)) {
  .saltTabList:has([data-overflowbutton]) .saltTabOverflowList-list .saltTab {
    max-width: unset;
  }
}

.saltTabOverflowList-list .saltTab .saltTabTrigger {
  justify-content: start;
}

.saltTabOverflowList-list .saltTab::after {
  display: none;
}

.saltTabOverflowList-list .saltTab-focusVisible {
  outline: var(--salt-focused-outline);
  outline-offset: calc(var(--salt-size-fixed-100) * -2);
}

.saltTabOverflowList-list .saltTab:hover {
  background: var(--salt-selectable-background-hover);
}

.saltTabOverflowList-list .saltTab-disabled {
  color: var(--salt-content-primary-foreground-disabled);
  cursor: var(--salt-cursor-disabled);
}

.saltTabOverflowList-list .saltTab-disabled:hover,
.saltTabOverflowList-list .saltTab-disabled:active {
  background: var(--salt-selectable-background);
  box-shadow: none;
}

.saltTabOverflowList-list .saltTab:active {
  background: var(--salt-selectable-background-selected);
  box-shadow:
    0 calc(var(--salt-size-fixed-100) * -1) 0 0 var(--salt-selectable-borderColor-selected),
    0 var(--salt-size-fixed-100) 0 0 var(--salt-selectable-borderColor-selected);
}
`;function Ae({slotId:e,value:t,...n}){const a=Ft(),o=s.useCallback(m=>{a?.registerSlot(e,m)},[e,a]);return K.jsx("div",{role:"presentation","data-tabslot":"","data-slotid":e,"data-value":t,ref:o,style:{display:"contents"},...n})}const ke=me("saltTabOverflowList"),An=s.forwardRef(function(t,n){var a,o;const{buttonRef:m,className:u,hiddenValues:l,order:c,open:f,setOpen:i,...C}=t,w=pe();he({testId:"salt-tab-overflow-list",css:Mn,window:w});const h=s.useRef(null),S=s.useRef(!1),{OverflowIcon:_}=vt(),{registerTab:p,updateTab:g,activeTab:d}=Re(),{refs:r,x:b,y:v,strategy:M,context:L,elements:y}=mt({open:f,onOpenChange(k,z,G){if(i(k),G==="escape-key"){var X;(X=h.current)===null||X===void 0||X.focus()}},placement:"bottom-start",middleware:[ht(1),gt({apply({elements:k,availableHeight:z}){Object.assign(k.floating.style,{maxHeight:`max(calc((var(--salt-size-base) + var(--salt-spacing-100)) * 5), calc(${z}px - var(--salt-spacing-100)))`})}}),Tt(),yt({padding:8})]}),{getFloatingProps:V,getReferenceProps:T}=wt([xt(L),St(L)]),j=ve(n,r.setFloating),A=ve(m,r.setReference),R=ve(A,h),{Component:F}=pt(),O=Ee(),H=Ee(),$=()=>{O&&(d.current={value:O,id:O})},x=l.length>0,E=s.useRef(c);return s.useEffect(()=>{var k;const z=(k=h.current)===null||k===void 0?void 0:k.parentElement,G=w?.ResizeObserver;if(!f||!z||!G)return;const X=[z,z.parentElement].filter(Z=>Z!=null),J=Xe(X),te=new G(Z=>{for(const N of Z){if(!de(N.target))continue;const D=N.contentRect.width||ce(N.target);if(Qe(J,N.target,D)){i(!1);return}}});for(const Z of X)te.observe(Z);return()=>{te.disconnect()}},[f,i,w]),q(()=>{f&&!x&&i(!1)},[x,f,i]),q(()=>{x&&!S.current&&i(!1),S.current=x},[x,i]),q(()=>{if(O&&h.current&&x)return p({id:O,value:O,element:h.current,location:"main",order:E.current})},[x,O,p]),q(()=>{!O||!x||g(O,{element:h.current,location:"main",order:c})},[x,c,O,g]),x?K.jsxs(K.Fragment,{children:[K.jsx(bt,{className:fe(ke(),u),"data-overflowbutton":!0,appearance:"transparent",sentiment:"neutral",...T({onFocus:$}),ref:R,"aria-label":"Overflow","aria-expanded":f,"aria-controls":H,role:"tab",tabIndex:-1,...C,children:K.jsx(_,{"aria-hidden":!0})}),K.jsx(F,{ref:j,...V({id:H}),focusManagerProps:L?{context:L,initialFocus:0,returnFocus:!1,modal:!1,closeOnFocusOut:!0}:void 0,className:ke("list"),open:f,left:b??0,top:v??0,position:M,width:(a=y.floating)===null||a===void 0?void 0:a.offsetWidth,height:(o=y.floating)===null||o===void 0?void 0:o.offsetHeight,children:K.jsx("div",{role:"tablist","aria-orientation":"vertical",className:ke("listContainer"),"aria-label":"Overflow tab options",children:l.map(k=>K.jsx(Ae,{slotId:`overflow:${k}`,value:k},k))})})]}):null}),at=.5;function Fn({gap:e,maxWidth:t,overflowWidth:n,pinnedValue:a,tabs:o}){let m=t,u=0,l=0;const c=[];for(;l<o.length;){const i=o[l];if(!i)break;if(i.width==null)return null;const C=i.width+e;if(u+C>m)break;u+=C,c.push(i),l+=1}if(l>=o.length)return l;for(m-=n;u>m;){const i=c.pop();if(!i)break;if(i.width==null)return null;u-=i.width+e,l-=1}const f=a==null?null:o.find(i=>i.value===a)??null;if(f&&!c.includes(f)){if(f.width==null)return null;const i=f.width+e;for(;u+i>m;){const C=c.pop();if(!C)break;if(C.width==null)return null;u-=C.width+e,l-=1}}return Math.max(0,l)}function Nn(e,t,n){let a=e.slice(0,t),o=e.slice(t);const m=n!=null?o.indexOf(n):-1;if(m!==-1){const u=o[m];o=o.filter((l,c)=>c!==m),u!==void 0&&(a=[...a,u])}return{visibleValues:a,hiddenValues:o}}function Pn(e){const t=e.width||ce(e.root);return t>at?t:null}function Dn(e){const t=e.parentElement;if(!t)return ce(e);const n=ce(t),a=be(t).getComputedStyle(t),o=Ue(a),m=Array.from(t.children).filter(c=>!de(c)||c===e?!1:be(c).getComputedStyle(c).display!=="none"),u=m.reduce((c,f)=>c+ce(f),0),l=m.length>0?m.length:0;return Math.max(0,n-u-l*o)}function jn(e,t){return e!==void 0&&t.includes(e)}function ze(e,t,n){return t?e:n.current}function Vn({container:e,overflowButton:t,tabs:n,selected:a,menuOpen:o}){const m=s.useMemo(()=>n.map(R=>R.value),[n]),u=s.useMemo(()=>n.map(R=>`${R.value}:${R.width.toFixed(2)}`).join("\0"),[n]),[l,c]=s.useState(0),[f,i]=s.useState(!0),[C,w]=s.useState(null),[h,S]=s.useState(0),_=s.useRef(a),p=s.useRef(0),g=s.useRef(u),d=s.useRef(o),r=s.useRef(null),b=s.useRef(0),v=jn(a,m.slice(l)),M=ze(a,v,_),L=s.useCallback(()=>ze(a,v,_),[a,v]),y=s.useCallback(()=>{i(!0)},[]),V=s.useCallback(R=>{const F=e.current;if(!F)return null;const O=Dn(F),H=be(F).getComputedStyle(F),$=Ue(H),x=t.current?t.current.offsetWidth+$:0,E=n.map(k=>({value:k.value,width:Pn(k)}));return Fn({gap:$,maxWidth:O,overflowWidth:x,pinnedValue:R,tabs:E})},[e,t,n]),T=s.useCallback(()=>{const R=e.current,F=r.current;R&&F!=null&&be(R).cancelAnimationFrame(F),r.current=null,b.current=0},[e]);s.useEffect(()=>T,[T]),q(()=>{if(a!==void 0&&v){_.current=a;const R=V(a);if(R==null){y();return}R!==l&&c(R),f&&(i(!1),w(u))}},[f,y,V,u,a,v,l]),s.useEffect(()=>{const R=e.current;if(!R||o||f)return;const F=[R],O=R.parentElement;if(O){F.push(O);for(const E of Array.from(O.children))de(E)&&E!==R&&F.push(E)}const H=Xe(F),$=be(R).ResizeObserver;if(!$)return;const x=new $(E=>{for(const k of E){if(!de(k.target))continue;const z=k.contentRect.width;if(Qe(H,k.target,z)){const G=V(L());if(G!=null&&G===l)continue;y();return}}});for(const E of F)x.observe(E);return()=>{x.disconnect()}},[e,L,f,y,V,o,l]),q(()=>{d.current&&!o&&y(),d.current=o},[y,o]),q(()=>{var R;const F=((R=t.current)===null||R===void 0?void 0:R.offsetWidth)??0;p.current!==F&&(p.current=F,l<n.length&&y())}),q(()=>{g.current!==u&&(g.current=u,y())},[y,u]),q(()=>{if(!f||o)return;const R=V(L());if(R==null){if(r.current!=null)return;const F=e.current;if(!F||ce(F)<=at){b.current=0;return}if(b.current>=5)return;b.current+=1,r.current=be(F).requestAnimationFrame(()=>{r.current=null,S(O=>O+1)});return}T(),c(R),i(!1),w(u)},[T,e.current,L,f,h,V,u,o]);const{visibleValues:j,hiddenValues:A}=Nn(m,l,M);return[j,A,f,!f&&C===u]}function _n(e,t){return e.length===t.length&&e.every((n,a)=>n===t[a])}function zn(e,t,n){const a=e.indexOf(t),o=n!=null?e.indexOf(n):0;return a>=0?a:Math.max(0,o)}function Bn({exitOverflowMenu:e,hiddenValues:t,menuOpen:n,overflowMenuOpen:a,visibleValues:o}){const[m,u]=s.useState(null);s.useEffect(()=>{a||u(null)},[a]);const[l,c]=s.useState(t);if(!_n(l,t)&&(c(t),m&&!t.includes(m))){const S=l.indexOf(m);u(S>=0?t[Math.min(S,t.length-1)]??null:null)}const f=s.useMemo(()=>a?m&&t.includes(m)?m:t[0]??null:null,[t,a,m]),i=s.useMemo(()=>new Set(t),[t]),C=s.useMemo(()=>new Set(o),[o]),w=s.useCallback(S=>C.has(S)?"main":n&&i.has(S)?"overflow":"hidden",[i,n,C]),h=s.useCallback((S,_)=>{if(t.length<1)return!1;const p=zn(t,_,f),g=t.length-1;let d=p;switch(S){case"ArrowDown":d=p>=g?0:p+1;break;case"ArrowUp":d=p<=0?g:p-1;break;case"Home":d=0;break;case"End":d=g}const r=t[d];return r?(u(r),!0):!1},[t,f]);return{resolvedOverflowActiveValue:f,tabListLayoutContext:s.useMemo(()=>({exitOverflowMenu:e,getLocation:w,overflowActiveValue:f,setOverflowActiveValue:u,moveOverflowFocus:h}),[e,w,h,f])}}var $n=`/* Component class applied to the root element */
.saltTabList {
  display: flex;
  flex-wrap: nowrap;
  justify-content: flex-start;
  align-items: center;
  position: relative;
  background: transparent;
  min-height: calc(var(--salt-size-base) + var(--salt-spacing-100));
  gap: var(--salt-spacing-100);
  max-width: 100%;
  min-width: 0;
  flex: 0 1 auto;
}

.saltTabList-center {
  justify-content: center;
}

.saltTabList-right {
  justify-content: flex-end;
}

.saltTabList-activeColorPrimary {
  --saltTabList-activeColor: var(--salt-container-primary-background);
}

.saltTabList-activeColorSecondary {
  --saltTabList-activeColor: var(--salt-container-secondary-background);
}

.saltTabList-activeColorTertiary {
  --saltTabList-activeColor: var(--salt-container-tertiary-background);
}

.saltTabList-measureContainer {
  position: absolute;
  top: 0;
  left: 0;
  height: 0;
  overflow: hidden;
  pointer-events: none;
  visibility: hidden;
  white-space: nowrap;
}
`;const Te=me("saltTabList"),Be=120,pr=s.forwardRef(function(t,n){const{appearance:a="bordered",activeColor:o="primary",children:m,className:u,onBlurCapture:l,onFocusCapture:c,onKeyDown:f,onPointerDownCapture:i,...C}=t,w=pe();he({testId:"salt-tab-list",css:$n,window:w});const{renderMode:h,selected:S,setSelected:_,setBootstrapOverflowReady:p,getNext:g,getPrevious:d,getFirst:r,getLast:b,getIndex:v,item:M,itemAt:L,activeTab:y,selectionFromOverflowValueRef:V,menuOpen:T,setMenuOpen:j,sortItems:A,getRemovedItems:R,peekRemovedItems:F,getRenderedTab:O,renderedTabs:H,removalVersion:$}=Re(),x=s.useRef(null),E=s.useRef(null),k=s.useRef(new Map),z=s.useRef(null),G=s.useRef(!1),X=s.useRef(0),J=s.useRef(!1),[te,Z]=s.useState(0),N=ve(x,n),D=s.useRef(null);s.useEffect(()=>{const I=w?.document;if(!I)return;const B=ne=>{var re,oe;const ge=ne.target;!(!((re=x.current)===null||re===void 0)&&re.contains(ge))&&!(!((oe=E.current)===null||oe===void 0)&&oe.contains(ge))&&(J.current=!1)};return I.addEventListener("focusin",B,!0),I.addEventListener("pointerdown",B,!0),()=>{I.removeEventListener("focusin",B,!0),I.removeEventListener("pointerdown",B,!0)}},[w]);const{announce:Q}=ft(),ie=h==="portal"?T:!1,[P,W,Y,se]=Vn({container:x,menuOpen:ie,selected:S,tabs:H,overflowButton:D});s.useEffect(()=>{p(h==="inline"&&H.length>0&&!Y)},[Y,h,H.length,p]);const le=s.useCallback(()=>{j(!1);const I=()=>{var B;return(B=D.current)===null||B===void 0?void 0:B.focus({preventScroll:!0})};w?.requestAnimationFrame?w.requestAnimationFrame(I):queueMicrotask(I)},[j,w]),{resolvedOverflowActiveValue:st,tabListLayoutContext:ot}=Bn({exitOverflowMenu:le,hiddenValues:W,menuOpen:T,overflowMenuOpen:ie,visibleValues:P}),Fe=s.useCallback((I,B)=>{(k.current.get(I)??null)!==B&&(B?k.current.set(I,B):k.current.delete(I),Z(ne=>ne+1))},[]),it=s.useMemo(()=>({registerSlot:Fe}),[Fe]),Ne=s.useMemo(()=>{const I=new Map;for(const B of P)I.set(B,`main:${B}`);for(const B of W)I.set(B,T?`overflow:${B}`:`measure:${B}`);return{map:I,version:te}},[W,T,te,P]);q(()=>{if(h==="portal")for(const[B,ne]of Ne.map){var I;const re=(I=O(B))===null||I===void 0?void 0:I.host,oe=k.current.get(ne);re&&oe&&re.parentElement!==oe&&oe.appendChild(re)}},[O,h,Ne]);const lt=I=>{if(f?.(I),T)return;const B={ArrowRight:g,ArrowLeft:d,Home:r,End:b}[I.key];if(B){var ne;I.preventDefault(),A();const oe=(ne=y.current)===null||ne===void 0?void 0:ne.id;if(!oe)return;const ge=B(oe);if(ge){var re;(re=ge.element)===null||re===void 0||re.focus({preventScroll:!0})}}},Pe=s.useCallback(()=>{var I,B,ne;return((I=x.current)===null||I===void 0?void 0:I.querySelector('[role="tab"][aria-selected="true"]'))??((B=M((ne=y.current)===null||ne===void 0?void 0:ne.id))===null||B===void 0?void 0:B.element)},[M,y]),{focusElementWithRetry:De}=Nt({maxAttempts:Be,targetWindow:w});On({announce:Q,focusElementWithRetry:De,focusWithinRef:J,getRenderedTab:O,getSelectedTabElement:Pe,menuOpen:T,resolvedOverflowActiveValue:st,selected:S,selectionFromOverflowValueRef:V,targetWindow:w});const ut=Dt({activeTab:y,focusElementWithRetry:De,focusWithinRef:J,getFirst:r,getIndex:v,getLast:b,getRemovedItems:R,getRenderedTab:O,getSelectedTabElement:Pe,isLayoutSettled:se,item:M,itemAt:L,maxRetryAttempts:Be,menuOpen:T,overflowButtonRef:D,overflowListRef:E,peekRemovedItems:F,pendingRemovalRecoveryRef:G,pendingRemovalRecoveryRetriesRef:X,removalRecoveryRafRef:z,removalVersion:$,selected:S,setSelected:_,tabstripRef:x,targetWindow:w});return Pt({removalVersion:$,targetWindow:w,tabstripRef:x,overflowListRef:E,handleTabRemoval:ut,pendingRemovalRecoveryRef:G,pendingRemovalRecoveryRetriesRef:X}),K.jsx("div",{role:"tablist",className:fe(Te(),Te(a),Te("horizontal"),Te(`activeColor${dt(o)}`),u),"data-ismeasuring":h==="portal"&&Y?!0:void 0,ref:N,onBlurCapture:I=>{I.target!==I.currentTarget.ownerDocument.activeElement&&(J.current=!1),l?.(I)},onFocusCapture:I=>{J.current=!0,c?.(I)},onKeyDown:lt,onPointerDownCapture:I=>{J.current=!0,i?.(I)},...C,children:h==="inline"?m:K.jsx(Je.Provider,{value:it,children:K.jsxs(Ye.Provider,{value:ot,children:[m,P.map(I=>K.jsx(Ae,{slotId:`main:${I}`,value:I},I)),!T&&W.length>0?K.jsx("div",{"aria-hidden":"true",role:"presentation",className:Te("measureContainer"),children:W.map(I=>K.jsx(Ae,{slotId:`measure:${I}`,value:I},`measure-${I}`))}):null,K.jsx(An,{buttonRef:D,hiddenValues:W,open:T,order:H.length,setOpen:j,ref:E})]})})})});function Hn({commitSelection:e,menuOpen:t,selected:n,setMenuOpen:a}){const o=qe(n,[n]),m=s.useRef(null),u=s.useRef(null),l=s.useCallback((c,f,i="main")=>{const C=i==="overflow";if(m.current=C?f:null,C){c?.persist(),u.current={event:c,value:f},a(!1);return}u.current=null,i!=="removal"&&a(!1),e(c,f)},[e,a]);return q(()=>{if(t)return;const c=u.current;c&&(u.current=null,e(c.event,c.value))},[e,t]),s.useEffect(()=>{if(t)return;const c=m.current;if(c==null||u.current||n===c&&n!==o)return;const f=setTimeout(()=>{m.current===c&&(m.current=null)});return()=>clearTimeout(f)},[t,o,n]),{selectionFromOverflowValueRef:m,setSelected:l}}function qn(e){const t=e.map((a,o)=>[o,a]);let n=!1;return t.sort(([a,o],[m,u])=>{if(o.order!=null&&o.order>=0&&u.order!=null&&u.order>=0&&o.order!==u.order)return(o.order<u.order&&a>m||o.order>u.order&&a<m)&&(n=!0),o.order-u.order;const l=o.element,c=u.element;if(l===c||!l||!c)return 0;const f=l.compareDocumentPosition(c);return f&Node.DOCUMENT_POSITION_DISCONNECTED?0:f&Node.DOCUMENT_POSITION_FOLLOWING?(a>m&&(n=!0),-1):(a<m&&(n=!0),1)}),n?t.map(([a,o])=>o):e}function Gn({wrap:e,targetWindow:t}){const n=s.useRef([]),a=s.useRef(new Map),o=s.useRef(new Map),[m,u]=s.useState(0),l=s.useCallback(()=>qn(Array.from(a.current.values())),[]),c=s.useCallback(()=>l().filter(p=>p.location==="hidden"?!1:!!p.element),[l]),f=s.useCallback(()=>{n.current=l()},[l]),i=s.useCallback(()=>{const p=new Map(o.current);return o.current.clear(),p},[]),C=s.useCallback(()=>new Map(o.current),[]),w=s.useRef(null),h=s.useCallback(()=>{if(!t?.requestAnimationFrame){f();return}w.current!=null&&t.cancelAnimationFrame(w.current),w.current=t.requestAnimationFrame(()=>{w.current=null,f()})},[f,t]),S=s.useCallback(p=>(a.current.set(p.id,p),o.current.delete(p.id),h(),()=>{const g=l(),d=a.current.get(p.id)??p,r=g.findIndex(({id:b})=>b===p.id);o.current.set(p.id,{...d,staleIndex:r}),n.current=g.filter(({id:b})=>b!==p.id),a.current.delete(p.id),u(b=>b+1)}),[l,h]),_=s.useCallback((p,g)=>{const d=a.current.get(p);if(!d)return;let r=!1;const b={...d};for(const[v,M]of Object.entries(g)){const L=v;b[L]!==M&&(r=!0,b[L]=M)}r&&(a.current.set(p,b),n.current=n.current.map(v=>v.id!==p?v:b),h())},[h]);return s.useEffect(()=>()=>{w.current!=null&&t&&t.cancelAnimationFrame(w.current)},[t]),{registerItem:S,item:s.useCallback(p=>{if(!p)return null;let g=a.current.get(p);return g||(g=n.current.find(d=>d.id===p),g&&a.current.set(g.id,g)),g??null},[]),getNext:s.useCallback(p=>{const g=c();if(g.length===0)return null;const d=g.findIndex(({id:r})=>r===p);return d===-1?g[0]:g[(d+1)%g.length]??null},[c,e]),getPrevious:s.useCallback(p=>{const g=c();if(g.length===0)return null;const d=g.findIndex(({id:r})=>r===p);return d===-1?g[g.length-1]:g[(d-1+g.length)%g.length]??null},[c,e]),getFirst:s.useCallback(()=>c()[0]??null,[c]),getLast:s.useCallback(()=>{const p=c();return p[p.length-1]??null},[c]),getIndex:s.useCallback(p=>c().findIndex(({id:g})=>g===p),[c]),itemAt:s.useCallback(p=>c()[p]??null,[c]),updateItem:_,getRemovedItems:i,peekRemovedItems:C,removalVersion:m,sortItems:f}}function Kn(e){return[...e].sort((t,n)=>{if(t.marker===n.marker||!t.marker||!n.marker)return 0;const a=t.marker.compareDocumentPosition(n.marker);return a&Node.DOCUMENT_POSITION_FOLLOWING?-1:a&Node.DOCUMENT_POSITION_PRECEDING?1:0})}function Un(){const[e,t]=s.useState(()=>new Map),[n,a]=s.useState("inline"),[o,m]=s.useState(()=>new Set),[u,l]=s.useState(()=>new Set),[c,f]=s.useState(!1),i=s.useCallback(d=>(m(r=>{if(r.has(d))return r;const b=new Set(r);return b.add(d),b}),()=>{m(r=>{if(!r.has(d))return r;const b=new Set(r);return b.delete(d),b}),l(r=>{if(!r.has(d))return r;const b=new Set(r);return b.delete(d),b})}),[]),C=s.useCallback((d,r)=>{l(b=>{if(r===b.has(d))return b;const v=new Set(b);return r?v.add(d):v.delete(d),v})},[]),w=s.useCallback(d=>{f(r=>r===d?r:d)},[]);q(()=>{if(!(n==="portal"||o.size<1)&&c){for(const d of o){if(!u.has(d))return;const r=e.get(d);if(!r||ce(r.root)<=0)return}a("portal")}},[c,o,u,n,e]);const h=s.useCallback(d=>(t(r=>{if(r.get(d.value)===d)return r;const v=new Map(r);return v.set(d.value,d),v}),()=>{t(r=>{const b=r.get(d.value);if(!b||b.id!==d.id)return r;const v=new Map(r);return v.delete(d.value),v})}),[]),S=s.useCallback((d,r)=>{t(b=>{const v=b.get(d);if(!v)return b;let M=!1;const L={...v};for(const[V,T]of Object.entries(r)){const j=V;L[j]!==T&&(M=!0,L[j]=T)}if(!M)return b;const y=new Map(b);return y.set(d,L),y})},[]),_=s.useCallback(d=>e.get(d),[e]),p=s.useMemo(()=>Kn(Array.from(e.values())),[e]),g=s.useMemo(()=>new Map(p.map((d,r)=>[d.value,r])),[p]);return{renderMode:n,registerBootstrapTab:i,setBootstrapTabReady:C,setBootstrapOverflowReady:w,registerRenderedTab:h,updateRenderedTab:S,getRenderedTab:_,getRenderedTabOrder:s.useCallback(d=>g.get(d)??-1,[g]),renderedTabs:p}}var Xn=`.saltTabs {
  min-width: 0;
}
`;const Qn=me("saltTabs");function $e(e,t,n){if(e.get(t)===n)return e;const a=new Map(e);return a.set(t,n),a}function He(e,t,n){if(e.get(t)!==n)return e;const a=new Map(e);return a.delete(t),a}const hr=s.forwardRef(function(t,n){const{className:a,children:o,value:m,defaultValue:u,onChange:l,...c}=t,f=pe();he({testId:"salt-tabs",css:Xn,window:f});const[i,C]=s.useState(()=>new Map),[w,h]=s.useState(()=>new Map),{renderMode:S,registerBootstrapTab:_,setBootstrapTabReady:p,setBootstrapOverflowReady:g,registerRenderedTab:d,updateRenderedTab:r,getRenderedTab:b,getRenderedTabOrder:v,renderedTabs:M}=Un(),{registerItem:L,updateItem:y,item:V,getNext:T,getPrevious:j,getFirst:A,getLast:R,itemAt:F,getIndex:O,sortItems:H,removalVersion:$,getRemovedItems:x,peekRemovedItems:E}=Gn({targetWindow:f,wrap:!0}),k=s.useRef(void 0),[z,G]=s.useState(!1),[X,J]=Ct({controlled:m,default:u,name:"Tabs",state:"selected"}),te=s.useCallback((Y,se)=>{J(se),X!==se&&l?.(Y,se)},[l,X]),{selectionFromOverflowValueRef:Z,setSelected:N}=Hn({commitSelection:te,menuOpen:z,selected:X,setMenuOpen:G}),D=s.useCallback(Y=>{const se=L(Y);return C(le=>$e(le,Y.value,Y.id)),()=>{se(),C(le=>He(le,Y.value,Y.id))}},[L]),Q=s.useCallback((Y,se)=>(h(le=>$e(le,se,Y)),()=>{h(le=>He(le,se,Y))}),[]),ie=s.useCallback(Y=>w.get(Y),[w]),P=s.useCallback(Y=>i.get(Y),[i]),W=s.useMemo(()=>({renderMode:S,registerBootstrapTab:_,setBootstrapTabReady:p,setBootstrapOverflowReady:g,registerTab:D,updateTab:y,registerRenderedTab:d,updateRenderedTab:r,getRenderedTab:b,getRenderedTabOrder:v,renderedTabs:M,registerPanel:Q,getPanelId:ie,getTabId:P,selected:X,setSelected:N,item:V,getNext:T,getPrevious:j,getFirst:A,getLast:R,activeTab:k,selectionFromOverflowValueRef:Z,menuOpen:z,setMenuOpen:G,itemAt:F,getIndex:O,sortItems:H,removalVersion:$,getRemovedItems:x,peekRemovedItems:E}),[S,_,p,g,Q,D,y,d,r,b,v,M,ie,P,X,N,V,T,j,A,R,z,F,O,H,$,x,E,Z]);return K.jsx(Ke.Provider,{value:W,children:K.jsx("div",{className:fe(Qn(),a),ref:n,...c,children:o})})});var Yn=`.saltTabTrigger {
  all: unset;
  display: flex;
  gap: var(--salt-spacing-100);
  align-items: center;
  justify-content: center;
  flex: 1;
  overflow: hidden;
}

/* The action should be triggered by clicking anywhere on the tab. */
.saltTabTrigger::before {
  content: "";
  position: absolute;
  width: 100%;
  height: 100%;
  left: 0;
  top: 0;
}

.saltTabTrigger:focus-visible {
  outline: none;
}
`;const Jn=me("saltTabTrigger");function Zn(e){if(!(e<1))return e===1?"1 action available":`${e} actions available`}const Wn=typeof HTMLElement<"u"&&"ariaActions"in HTMLElement.prototype,gr=s.forwardRef(function(t,n){const{children:a,className:o,onClick:m,onKeyDown:u,onFocus:l,...c}=t,f=pe();he({testId:"salt-tab-trigger",css:Yn,window:f});const{setSelected:i,registerTab:C,updateTab:w,updateRenderedTab:h,getRenderedTabOrder:S,getPanelId:_,getTabId:p,selected:g,activeTab:d,menuOpen:r}=Re(),{selected:b,value:v,focused:M,disabled:L,tabId:y,actions:V}=Rt(),T=At(),j=s.useRef(null),A=T?.getLocation(v)??"main",R=A==="overflow"?"overflow":"main",F=A==="hidden",O=A==="overflow"&&r,H=S(v),$=H>=0?H:void 0,x=s.useRef(A),E=s.useRef($),k=y;q(()=>{if(k&&j.current)return C({id:k,value:v,element:j.current,location:x.current,order:E.current})},[k,C,v]),q(()=>{k&&w(k,{element:j.current,location:A,order:$})},[k,A,$,w]),q(()=>{h(v,{trigger:j.current})},[h,v]),q(()=>{var P;!O||T?.overflowActiveValue!==v||(P=j.current)===null||P===void 0||P.focus({preventScroll:!0})},[O,T?.overflowActiveValue,v]);const z=P=>{m?.(P),i(P,v,R)},G=P=>{if(u?.(P),A==="overflow"&&P.key==="Tab"&&P.shiftKey){P.preventDefault(),T?.exitOverflowMenu();return}if(A==="overflow"&&T&&(P.key==="ArrowDown"||P.key==="ArrowUp"||P.key==="Home"||P.key==="End")&&T.moveOverflowFocus(P.key,v)){P.preventDefault();return}if(L){(P.key==="Enter"||P.key===" ")&&P.preventDefault();return}(P.key==="Enter"||P.key===" ")&&(P.preventDefault(),i(P,v,R))},X=P=>{var W;l?.(P),k&&(d.current={value:v,id:k}),A==="overflow"&&T?.setOverflowActiveValue(v),(W=P.currentTarget.parentElement)===null||W===void 0||W.scrollIntoView({block:"nearest",inline:"nearest"})},J=ve(j,n),te=_(v),Z=Wn?{"aria-actions":fe(V)||void 0}:{},N=A==="overflow"&&T?.overflowActiveValue===v,D=!(g!==void 0&&p(g)!=null)&&A==="main"&&$===0,Q=!F&&(M||b||N||D),ie=A==="overflow"||!L;return K.jsx("button",{"aria-selected":b,"aria-disabled":L,"aria-controls":te,...Z,"aria-description":Zn(V.length),tabIndex:Q?0:-1,role:"tab",type:"button",onClick:L?void 0:z,onKeyDown:ie?G:void 0,onFocus:X,className:fe(Jn(),o),id:k,ref:J,"data-value":v,...c,children:a})});export{hr as T,mr as a,pr as b,vr as c,gr as d,Rt as e,Re as u};
