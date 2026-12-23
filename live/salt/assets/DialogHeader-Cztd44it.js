import{m as C}from"./makePrefixer-CBS7WdFM.js";import{b as k,r as n,u as H,a as I,j as a,c as h,e as A,d as R}from"./index-DinP48vE.js";import{u as T}from"./useResizeObserver-Drzp4yCl.js";import{S as W}from"./StatusIndicator-Bl2Ot79r.js";import{H as B}from"./Headings-C3wvRmNI.js";import{T as S}from"./Text-Bs3DIqjj.js";const E=k("DialogContext",{status:void 0,id:void 0,setId:()=>{},dialogId:void 0,setDialogId:()=>{}}),j=()=>n.useContext(E);var O=`.saltDialogActions {
  padding: var(--salt-spacing-300);
  padding-bottom: 0;
  display: flex;
  justify-content: flex-end;
  gap: var(--salt-spacing-100);
}
`;const P=C("saltDialogActions"),K=n.forwardRef(function(d,g){const{children:p,className:s,...f}=d,r=H();return I({testId:"salt-dialog-actions",css:O,window:r}),a.jsx("div",{className:h(P(),s),...f,ref:g,children:p})});var _=`.saltDialogContent {
  color: var(--salt-content-primary-foreground);
  min-height: var(--salt-text-lineHeight);
  background: var(--salt-container-primary-background);

  margin-left: var(--salt-spacing-200);
  margin-right: var(--salt-spacing-300);
  padding-left: var(--salt-spacing-100);
  /* auto is needed for support on Safari, due to webkit bugs with flex */
  flex: 1 1 auto;
  position: relative;
  display: flex;
  box-sizing: border-box;
}

.saltDialogContent-inner {
  overflow-y: auto;
  border-top: var(--salt-size-fixed-100) var(--salt-borderStyle-solid) transparent;
  border-bottom: var(--salt-size-fixed-100) var(--salt-borderStyle-solid) transparent;
  max-height: inherit;
  flex: 1;
  box-sizing: border-box;
}

.saltDialogContent-overflow {
  padding-right: var(--salt-spacing-100);
}

.saltDialogContent-scrollTop.saltDialogContent-inner {
  border-top-color: var(--salt-separable-tertiary-borderColor);
}

.saltDialogContent-scrollBottom.saltDialogContent-inner {
  border-bottom-color: var(--salt-separable-tertiary-borderColor);
}
`;const m=C("saltDialogContent"),M=n.forwardRef(function(d,g){const{children:p,className:s,...f}=d,[r,x]=n.useState(!1),[v,b]=n.useState(!0),[i,w]=n.useState(!1),t=n.useRef(null),D=()=>{l?.requestAnimationFrame(()=>{const u=t.current;u&&(x(u.scrollTop>0),b(u.scrollHeight-u.scrollTop-u.clientHeight>1))})},l=H();I({testId:"salt-dialog-content",css:_,window:l});const e=n.useCallback(()=>{t.current&&w(t.current.scrollWidth>t.current.offsetWidth||t.current.scrollHeight>t.current.offsetHeight)},[]);T({ref:t,onResize:e}),A(()=>{e()},[e]);const{dialogId:c,id:N}=j(),z=i?{role:"region",tabIndex:0,"aria-labelledby":N??c}:{};return a.jsx("div",{className:h(m(),s),...f,ref:g,children:a.jsx("div",{onScrollCapture:D,ref:t,className:h(m("inner"),{[m("overflow")]:i,[m("scrollTop")]:i&&r,[m("scrollBottom")]:i&&v}),...z,children:p})})});var U=`/* Styles applied to the root element */
.saltDialogHeader {
  padding-bottom: var(--salt-spacing-300);
  padding-left: var(--salt-spacing-300);
  padding-right: var(--salt-spacing-300);
  display: flex;
  flex-direction: row;
  gap: var(--salt-spacing-100);
  box-sizing: border-box;
}
.saltDialogHeader-header {
  margin: 0;
}

.saltDialogHeader-container {
  flex-grow: 1;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: var(--salt-spacing-50);
  padding-top: calc((var(--salt-size-base) - var(--salt-text-h2-lineHeight)) / 2);
  align-items: flex-start;
  min-width: 0;
  word-break: break-word;
}

.saltDialogHeader-header > .saltText {
  margin: 0;
}

.saltDialogHeader-actionsContainer {
  align-self: flex-start;
}

/* Styles applied to the status indicator icon overriding its default size */
.saltDialogHeader .saltStatusIndicator.saltIcon {
  --icon-size: var(--salt-text-h2-lineHeight);
  padding-top: calc((var(--salt-size-base) - var(--salt-text-h2-lineHeight)) / 2);
}

/* Styles applied to DialogHeader when accent={true} */
.saltDialogHeader-withAccent {
  position: relative;
}

.saltDialogHeader-withAccent::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  bottom: var(--salt-spacing-300);
  width: var(--salt-size-bar);
  background: var(--salt-sentiment-accent-background);
}
`;const o=C("saltDialogHeader"),Q=n.forwardRef(function(d,g){const{className:p,description:s,disableAccent:f,actions:r,header:x,preheader:v,status:b,...i}=d,{status:w,setId:t,id:D}=j(),l=H();I({testId:"salt-dialog-header",css:U,window:l});const e=b??w,c=R(D);return n.useEffect(()=>{c&&t?.(c)},[c,t]),a.jsxs("div",{className:h(o(),{[o("withAccent")]:!f&&!e,[o(e??"")]:!!e},p),ref:g,...i,children:[e&&a.jsx(W,{status:e}),a.jsxs("div",{className:o("container"),children:[a.jsxs(B,{id:c,className:o("header"),children:[v&&a.jsx(S,{color:"primary",children:v}),x]}),s&&a.jsx(S,{color:"secondary",className:o("description"),children:s})]}),r&&a.jsx("div",{className:o("actionsContainer"),children:r})]})});export{Q as D,M as a,K as b,E as c};
