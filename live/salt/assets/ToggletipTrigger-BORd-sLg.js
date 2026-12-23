import{u as _}from"./useControlled-C4ZDwDBQ.js";import{b as E,r as n,j as h,u as S,a as I,c as y,d as H}from"./index-DinP48vE.js";import{A as $,u as B,q as O,c as q,a as L,o as M,e as U,l as G,f as J,y as Q,z as V}from"./floating-ui.react-Cfuja7BZ.js";import{m as z}from"./makePrefixer-CBS7WdFM.js";import{a as X,u as Y}from"./useFloatingUI-Vfb-ydXl.js";import{u as T}from"./useForkRef-BO3eHP28.js";const j=E("ToggletipContext",{openState:!1,floatingRootContext:{},placement:"top",floatingContent:null,getFloatingProps(){return{}},getReferenceProps(){return{}},setFloating:()=>{},setFloatingContent:()=>{},setReference:()=>{},setTriggerId:()=>{},triggerId:void 0});function K(){return n.useContext(j)}const st=({children:w,open:g,onOpenChange:i,placement:r="top"})=>{const[o,c]=_({controlled:g,default:!1,name:"Toggletip",state:"open"}),l=b=>{c(b),i?.(b)},[f,d]=n.useState(null),[s,p]=n.useState(null),[u,m]=n.useState(null),[a,x]=n.useState(void 0),t=$({open:o,onOpenChange:l,elements:{reference:f,floating:s}}),{getReferenceProps:v,getFloatingProps:e}=B([O(t,{role:"dialog"}),q(t),L(t)]);return h.jsx(j.Provider,{value:{openState:o,floatingRootContext:t,placement:r,floatingContent:u,getFloatingProps:e,getReferenceProps:v,setFloating:p,setFloatingContent:m,setReference:d,setTriggerId:x,triggerId:a},children:w})};var Z=`.saltToggletipPanel {
  --toggletip-background: var(--salt-container-primary-background);
  --toggletip-borderColor: var(--salt-container-bold-borderColor);

  box-sizing: border-box;
  padding: var(--salt-spacing-100);

  font-family: var(--salt-text-fontFamily);
  font-size: var(--salt-text-fontSize);
  font-weight: var(--salt-text-fontWeight);
  line-height: var(--salt-text-lineHeight);
  letter-spacing: var(--salt-text-letterSpacing);

  border: var(--salt-size-fixed-100) var(--salt-borderStyle-solid) var(--toggletip-borderColor);
  border-radius: var(--salt-palette-corner-weak);

  background: var(--toggletip-background);
  box-shadow: var(--salt-overlayable-shadow-popout);

  color: var(--salt-content-primary-foreground);
  z-index: var(--salt-zIndex-flyover);

  max-width: 45ch;
  max-height: 100vh;
}

.saltToggletipPanel-content {
  max-height: 100%;
  overflow-y: auto;
}

.saltToggletipPanel-content:focus-visible {
  outline-offset: var(--salt-spacing-fixed-100);
}
`;const k=z("saltToggletipPanel"),gt=n.forwardRef(function(g,i){var r,o;const{className:c,"aria-labelledby":l,children:f,...d}=g,s=S();I({testId:"salt-toggletip-panel",css:Z,window:s});const{Component:p}=X(),{openState:u,floatingRootContext:m,setFloatingContent:a,getFloatingProps:x,setFloating:t,placement:v,triggerId:e}=K(),b=T(t,i),C=n.useRef(null),R=n.useRef(null),N=T(R,a),{y:W,x:D,elements:F,strategy:A,context:P}=Y({rootContext:m,placement:v,middleware:[M(8),U({limiter:G()}),J({fallbackAxisSideDirection:"end",fallbackStrategy:"initialPlacement"}),Q({element:C})]});return h.jsxs(p,{open:u,className:y(k(),c),ref:b,width:(r=F.floating)===null||r===void 0?void 0:r.offsetWidth,height:(o=F.floating)===null||o===void 0?void 0:o.offsetHeight,top:W??0,left:D??0,position:A,focusManagerProps:{context:P,modal:!1,initialFocus:R,closeOnFocusOut:!0,order:["floating","content"]},children:[h.jsx("div",{ref:N,className:k("content"),tabIndex:0,...x({"aria-labelledby":y(l,e)||void 0,...d}),children:f}),h.jsx(V,{ref:C,context:P,strokeWidth:1,fill:"var(--toggletip-background)",stroke:"var(--toggletip-borderColor)",height:6,width:12})]})});var tt=`.saltToggletipTrigger {
  box-sizing: border-box;
  align-items: center;
  appearance: none;
  display: inline-flex;
  gap: var(--salt-spacing-50);
  justify-content: center;
  font-size: var(--salt-text-fontSize);
  font-family: var(--salt-text-fontFamily);
  font-weight: var(--salt-text-fontWeight);
  line-height: var(--salt-text-lineHeight);
  letter-spacing: var(--salt-text-letterSpacing);
  padding: 0;
  margin: 0;
  min-height: var(--salt-size-icon);
  min-width: var(--salt-size-icon);
  position: relative;
  text-align: var(--salt-text-action-textAlign);
  text-decoration: none;
  transition: none;
  width: auto;
  -webkit-appearance: none;
  -webkit-tap-highlight-color: transparent;

  color: var(--salt-content-primary-foreground);
  background: transparent;
  border: none;

  cursor: var(--salt-cursor-hover);
  flex: 0;
}

.saltToggletipTrigger:focus-visible {
  outline: var(--salt-focused-outline);
  outline-offset: var(--salt-size-fixed-100);
}
`;const et=z("saltToggletipTrigger"),ct=n.forwardRef(function(g,i){const{children:r,className:o,id:c,onKeyDown:l,...f}=g,d=S();I({testId:"salt-toggletip-trigger",css:tt,window:d});const{floatingContent:s,openState:p,setReference:u,getReferenceProps:m,setTriggerId:a}=K(),x=T(u,i),t=H(c);n.useEffect(()=>{t&&a?.(t)},[t,a]);const v=e=>{l?.(e),!(!p||e.key!=="Tab"||e.shiftKey||e.altKey||e.ctrlKey||e.metaKey)&&s&&(e.preventDefault(),s.focus())};return h.jsx("button",{type:"button",...m({ref:x,className:y(et(),o),id:t,onKeyDown:v,...f}),children:r})});export{st as T,ct as a,gt as b};
