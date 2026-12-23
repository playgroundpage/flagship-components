import{m as W}from"./makePrefixer-CBS7WdFM.js";import{u as M}from"./useEventCallback-BJzKvH_1.js";import{u as ae}from"./useForkRef-BO3eHP28.js";import{b as ie,r as d,d as _,u as Q,a as Y,e as $,j as A,c as k}from"./index-DinP48vE.js";import{u as oe}from"./usePrevious-BUZhSSkg.js";import{B as L,A as re}from"./floating-ui.react-Cfuja7BZ.js";import{B as se}from"./Button-Bwz4E-OF.js";import{u as le}from"./SemanticIconProvider-Co3YmJPe.js";import{u as de}from"./useControlled-C4ZDwDBQ.js";import{T as ce}from"./Text-Bs3DIqjj.js";const G=ie("SidePanelContext",{openState:!1,floatingRootContext:{},setFloating:()=>{},setReference:()=>{},setOpen:()=>{},panelId:void 0,setPanelId:()=>{},titleId:void 0,setTitleId:()=>{},position:void 0});function V(){return d.useContext(G)}var ue=`.saltSidePanel {
  --saltSidePanel-width: 300px;
  --sidePanel-border: var(--salt-size-fixed-100) var(--salt-borderStyle-solid) var(--sidePanel-borderColor, var(--salt-container-bold-borderColor));
  --saltSidePanel-padding: var(--salt-spacing-300);
  /* Outer wrapper. Idle: a normal flex column whose width comes from
     --saltSidePanel-width (supports any CSS length, including %).
     During enter/exit animation: animates \`width\` between 0 and the
     panel width and clips the absolutely-positioned inner via
     \`contain: paint\`. The inner uses a JS-resolved px width during
     animation (--saltSidePanel-animation-width) so percentage widths
     don't compound against the animating outer. */
  position: relative;
  display: flex;
  flex-direction: column;
  flex: none;
  width: var(--saltSidePanel-width);
  height: 100%;
  min-height: 0;
  align-self: stretch;
}

.saltSidePanel-primary {
  --sidePanel-background: var(--salt-container-primary-background);
  --sidePanel-borderColor: var(--salt-container-bold-borderColor);
}

.saltSidePanel-secondary {
  --sidePanel-background: var(--salt-container-secondary-background);
  --sidePanel-borderColor: var(--salt-container-bold-borderColor);
}

.saltSidePanel-tertiary {
  --sidePanel-background: var(--salt-container-tertiary-background);
  --sidePanel-borderColor: var(--salt-container-bold-borderColor);
}

.saltSidePanel-none {
  --sidePanel-background: none;
  --saltSidePanel-padding: var(--salt-spacing-200);
}

.saltSidePanel-inner {
  box-sizing: border-box;
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
  padding: var(--saltSidePanel-padding);
  width: 100%;
  background-color: var(--sidePanel-background, var(--salt-container-primary-background));
}

.saltSidePanel-left .saltSidePanel-inner {
  border-right: var(--sidePanel-border);
}

.saltSidePanel-right .saltSidePanel-inner {
  border-left: var(--sidePanel-border);
}

.saltSidePanel-none .saltSidePanel-inner {
  border: none;
}

/* Animation: outer becomes the gap + clip; inner is absolutely positioned
   and anchored to the gap's GROWING edge so the leading edge tracks the
   gap's expansion — content visibly pushes the sibling rather than being
   revealed in place. Left grows rightward → anchor inner right; right
   grows leftward → anchor inner left.

   During animation the outer's width is interpolating, so the inner can't
   rely on --saltSidePanel-width (which may be a percentage that would
   resolve against the animating outer). Instead the JS layer measures the
   resolved width once and exposes it as --saltSidePanel-animation-width
   (a px value) for the inner to use. */
.saltSidePanel-enterAnimation,
.saltSidePanel-exitAnimation {
  contain: paint;
}

.saltSidePanel-enterAnimation .saltSidePanel-inner,
.saltSidePanel-exitAnimation .saltSidePanel-inner {
  position: absolute;
  top: 0;
  bottom: 0;
  flex: none;
  width: var(--saltSidePanel-animation-width, var(--saltSidePanel-width));
}

.saltSidePanel-left.saltSidePanel-enterAnimation .saltSidePanel-inner,
.saltSidePanel-left.saltSidePanel-exitAnimation .saltSidePanel-inner {
  right: 0;
}

.saltSidePanel-right.saltSidePanel-enterAnimation .saltSidePanel-inner,
.saltSidePanel-right.saltSidePanel-exitAnimation .saltSidePanel-inner {
  left: 0;
}

.saltSidePanel-exitAnimation .saltSidePanel-inner {
  pointer-events: none;
}

.saltSidePanel-enterAnimation {
  animation: saltSidePanel-open var(--salt-duration-perceptible) var(--salt-animation-timing-function);
}

.saltSidePanel-exitAnimation {
  animation: saltSidePanel-close var(--salt-duration-perceptible) var(--salt-animation-timing-function) both;
}

@keyframes saltSidePanel-open {
  from {
    width: 0;
  }
}

@keyframes saltSidePanel-close {
  to {
    width: 0;
  }
}

@media (prefers-reduced-motion: reduce) {
  .saltSidePanel-enterAnimation,
  .saltSidePanel-exitAnimation {
    animation: none;
  }
}
`;const C=W("saltSidePanel"),Oe=d.forwardRef(function(n,i){const{disableAnimation:t=!1,position:c="right",initialFocus:r,variant:m="primary",children:u,id:b,className:p,"aria-labelledby":f,onAnimationEnd:g,...o}=n,l=V(),{openState:s,setFloating:P,setPanelId:x,titleId:D}=l,F=d.useMemo(()=>({...l,position:c}),[l,c]),S=_(b),[I,T]=d.useState(s),[N,R]=d.useState(!1),B=d.useRef(!s),J=d.useRef(!0),j=d.useRef(null),w=Q();Y({testId:"salt-side-panel",css:ue,window:w});const K=d.useRef(!1);d.useEffect(()=>{s||(K.current=!1)},[s]);const Z=M(a=>{var h;if(!(!a||!s||K.current)){if(J.current){var v;const y=l.floatingRootContext.elements.reference,U=y instanceof Element?(v=y.ownerDocument)===null||v===void 0?void 0:v.activeElement:null;if(!(y instanceof Element&&U instanceof Node&&y.contains(U)))return;J.current=!1}K.current=!0,(((h=a.ownerDocument.defaultView)===null||h===void 0?void 0:h.requestAnimationFrame)??w?.requestAnimationFrame??requestAnimationFrame)(()=>{if(!a.isConnected)return;const y=fe(a,r);y?.focus()})}}),ee=M(a=>{j.current=a,P(a),Z(a)}),ne=ae(ee,i);$(()=>{if(!N||t)return;const a=j.current;if(!a)return;const h=a.style.animation;a.style.animation="none";const v=a.getBoundingClientRect().width;return a.style.animation=h,a.style.setProperty("--saltSidePanel-animation-width",`${v}px`),()=>{a.style.removeProperty("--saltSidePanel-animation-width")}},[N,t]);const te=M(a=>{g?.(a),!(a.currentTarget!==a.target||t)&&(R(!1),s||T(!1))});d.useEffect(()=>(x(S),()=>{x(void 0)}),[S,x]);const O=l.floatingRootContext.elements.reference,H=oe(s,[s],!1);return d.useEffect(()=>{if(!H||s)return;const a=j.current;if(!(O instanceof HTMLElement))return;const h=O.ownerDocument,v=h?.activeElement;(a&&v instanceof Node&&a.contains(v)||v===h?.body||v==null)&&O.focus()},[s,H,O]),$(()=>{var a;if(t){T(s),R(!1),s||(B.current=!0);return}if(s||(B.current=!0),s&&!B.current){T(!0),R(!1);return}const h=w==null||(a=w.matchMedia)===null||a===void 0||(a=a.call(w,"(prefers-reduced-motion: reduce)"))===null||a===void 0?void 0:a.matches;s&&T(!0),h?(R(!1),s||T(!1)):R(!0)},[s,w,t]),I?A.jsx("div",{role:"region","aria-labelledby":k(f,D)||void 0,ref:ne,className:k(C(),{[C(c)]:c,[C(m)]:m,[C("enterAnimation")]:!t&&s&&N,[C("exitAnimation")]:!t&&!s&&N},p),onAnimationEnd:te,tabIndex:-1,...o,id:S,children:A.jsx(G.Provider,{value:F,children:A.jsx("div",{className:C("inner"),children:u})})}):null});function fe(e,n){if(n&&typeof n=="object")return n.current??null;const i=Array.from(e.querySelectorAll("[data-salt-original-tabindex]")),t=i.length?i:L(e,{displayCheck:"none"});return t[typeof n=="number"?n:0]??t[0]??e}const me=W("saltSidePanelCloseButton"),Le=d.forwardRef(function({className:n,onClick:i,id:t,...c},r){const{CollapseLeftIcon:m,CollapseRightIcon:u}=le(),{setOpen:b,titleId:p,position:f}=V(),g=_(t),o=l=>{i?.(l),b(!1)};return A.jsx(se,{ref:r,id:g,"aria-label":"Close","aria-labelledby":p?k(g,p):void 0,appearance:"transparent",className:k(me(),n),onClick:o,...c,children:f==="left"?A.jsx(m,{"aria-hidden":!0}):A.jsx(u,{"aria-hidden":!0})})}),E="data-salt-original-tabindex";function q(e){return e.key==="Tab"&&!e.altKey&&!e.ctrlKey&&!e.metaKey}function z(e){const n=e.ownerDocument.defaultView,i=Array.from(e.querySelectorAll(`[${E}]`)).filter(t=>t.hasAttribute("disabled")||t.getAttribute("aria-hidden")==="true"?!1:!(t.offsetParent===null&&n?.getComputedStyle(t).display==="none"));return i.length>0?i:L(e,{displayCheck:"none"})}function be(e){const[n]=z(e);(n??e).focus()}function he(e){const n=z(e);(n[n.length-1]??e).focus()}function pe(e,n){const i=e.ownerDocument.defaultView;return!!(i?.Node&&n instanceof i.Node&&e.contains(n))}function X(e,n){const{body:i}=e.ownerDocument;if(!i)return;const t=L(i).filter(r=>!n.contains(r)),c=t.findIndex(r=>r===e||e.contains(r));if(c!==-1)return t[c+1]}function ge(e){if(!e.hasAttribute(E)){const n=e.getAttribute("tabindex");e.setAttribute(E,n??"")}e.getAttribute("tabindex")!=="-1"&&e.setAttribute("tabindex","-1")}function Pe(e){if(!e.hasAttribute(E))return;const n=e.getAttribute(E);e.removeAttribute(E),n===null||n===""?e.removeAttribute("tabindex"):e.setAttribute("tabindex",n)}function ve(e){const n=e.ownerDocument.defaultView??window,i=()=>{for(const u of L(e,{displayCheck:"none"}))ge(u);const m=e.querySelectorAll(`[${E}]`);for(const u of Array.from(m))u.getAttribute("tabindex")!=="-1"&&u.setAttribute("tabindex","-1")};i();let t=0;const c=()=>{t||(t=n.requestAnimationFrame(()=>{t=0,i()}))},r=new MutationObserver(c);return r.observe(e,{subtree:!0,childList:!0,attributes:!0,attributeFilter:["tabindex","disabled","contenteditable","hidden"]}),()=>{t&&n.cancelAnimationFrame(t),r.disconnect();const m=e.querySelectorAll(`[${E}]`);for(const u of Array.from(m))Pe(u)}}function Se(e){const{floating:n,open:i,reference:t}=e;d.useEffect(()=>{if(!i||!t||!n)return;const{ownerDocument:c}=t;let r=!0,m=!1;const u=ve(n),b=o=>{if(m){m=!1;return}const l=o.relatedTarget;if(l&&l instanceof Node&&!(t.compareDocumentPosition(l)&Node.DOCUMENT_POSITION_PRECEDING)){r=!1;return}r=!0},p=o=>{o.defaultPrevented||!q(o)||o.shiftKey||r&&(o.preventDefault(),r=!1,be(n))},f=o=>{if(o.defaultPrevented||!q(o))return;const l=z(n),s=n.ownerDocument.activeElement,P=s?l.indexOf(s):-1;if(o.shiftKey){if(P<=0){o.preventDefault(),r=!0,m=!0,t.focus();return}o.preventDefault(),l[P-1].focus();return}if(P===l.length-1||P===-1&&l.length===0){o.preventDefault();const x=X(t,n);x?x.focus():(r=!1,m=!0,t.focus());return}if(P===-1){o.preventDefault(),l[0].focus();return}o.preventDefault(),l[P+1].focus()},g=o=>{if(o.defaultPrevented||!q(o)||!o.shiftKey)return;const l=X(t,n);!l||!pe(l,o.target)||(o.preventDefault(),he(n))};return t.addEventListener("focus",b),t.addEventListener("keydown",p),n.addEventListener("keydown",f),c.addEventListener("keydown",g),()=>{t.removeEventListener("focus",b),t.removeEventListener("keydown",p),n.removeEventListener("keydown",f),c.removeEventListener("keydown",g),u()}},[n,i,t])}function Fe(e){const{children:n,open:i,defaultOpen:t,onOpenChange:c}=e,[r,m]=de({default:!!t,controlled:i,name:"SidePanelProvider",state:"open"}),u=d.useCallback(S=>{m(S),c?.(S)},[c]),[b,p]=d.useState(null),[f,g]=d.useState(null),[o,l]=d.useState(void 0),[s,P]=d.useState(void 0),x=d.useMemo(()=>({reference:b,floating:f}),[b,f]),D=re({open:r,onOpenChange:u,elements:x});d.useEffect(()=>{if(!r||!f)return;const S=I=>{I.key==="Escape"&&(I.preventDefault(),I.stopPropagation(),u(!1))};return f.addEventListener("keydown",S),()=>{f.removeEventListener("keydown",S)}},[f,r,u]),Se({floating:f,open:r,reference:b});const F=d.useMemo(()=>({openState:r,floatingRootContext:D,setFloating:g,setReference:p,setOpen:u,panelId:o,setPanelId:l,titleId:s,setTitleId:P}),[r,D,u,o,s]);return A.jsx(G.Provider,{value:F,children:n})}var we=`.saltSidePanelTitle {
  flex: 1;
  min-width: 0;
  min-height: var(--salt-size-base);
  display: flex;
  align-items: center;
}
`;const xe=W("saltSidePanelTitle"),Be=d.forwardRef(function(n,i){const{children:t,className:c,id:r,styleAs:m="h2",...u}=n,{setTitleId:b}=V(),p=Q();Y({testId:"salt-side-panel-title",css:we,window:p});const f=_(r);return $(()=>(f&&b(f),()=>{b(void 0)}),[f,b]),A.jsx(ce,{ref:i,id:f,styleAs:m,className:k(xe(),c),...u,children:t})});export{Fe as S,Oe as a,Be as b,Le as c,V as u};
