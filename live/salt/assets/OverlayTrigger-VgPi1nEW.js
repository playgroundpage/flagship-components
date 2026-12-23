import{u as V}from"./useControlled-C4ZDwDBQ.js";import{u as $,a as q}from"./useFloatingUI-Vfb-ydXl.js";import{b as U,r as e,j as n,u as k,a as B,c as b,d as D,e as A}from"./index-DinP48vE.js";import{o as G,f as J,e as K,l as Q,y as X,u as Y,q as Z,c as ee,a as te,z as ae}from"./floating-ui.react-Cfuja7BZ.js";import{m as W}from"./makePrefixer-CBS7WdFM.js";import{u as z}from"./useForkRef-BO3eHP28.js";import{H as ne}from"./Headings-C3wvRmNI.js";import{T as M}from"./Text-Bs3DIqjj.js";import{u as re}from"./useResizeObserver-Drzp4yCl.js";import{g as oe}from"./getRefFromChildren-Cxrm5skR.js";import{m as le}from"./mergeProps-ZdUXMNRJ.js";const _=U("OverlayContext",{openState:!1,floatingStyles:{top:0,left:0,position:""},context:{},arrowProps:{},hideArrow:!1,reference:{},floating:{},getFloatingProps(){return{}},getReferenceProps(){return{}},headerId:void 0,setHeaderId:()=>{},descriptionId:void 0,setDescriptionId:()=>{}});function E(){return e.useContext(_)}const He=({children:x,open:r,onOpenChange:o,placement:t="top",hideArrow:d=!1})=>{const i=e.useRef(null),[f,p]=e.useState(void 0),[c,O]=e.useState(void 0),[l,s]=V({controlled:r,default:!1,name:"Overlay",state:"open"}),g=m=>{s(m),o?.(m)},y=e.useMemo(()=>[G(8),J(),K({limiter:Q()}),X({element:i})],[]),{x:u,y:v,strategy:h,context:a,elements:w,floating:S,reference:I}=$({open:l,onOpenChange:g,placement:t,middleware:y}),{getReferenceProps:H,getFloatingProps:R}=Y([Z(a,{role:"dialog"}),ee(a),te(a)]),F=e.useMemo(()=>{const m=w.floating;return{top:v??0,left:u??0,position:h,width:m?.offsetWidth,height:m?.offsetHeight}},[w.floating,h,u,v]),j=e.useMemo(()=>({ref:i,context:a}),[a]),T=e.useMemo(()=>({openState:l,floatingStyles:F,context:a,arrowProps:j,hideArrow:d,floating:S,reference:I,getFloatingProps:R,getReferenceProps:H,headerId:f,setHeaderId:p,descriptionId:c,setDescriptionId:O}),[l,F,a,j,d,S,I,R,H,f,c]);return n.jsx(_.Provider,{value:T,children:x})};var se=`.saltOverlayFooter {
  padding: var(--saltOverlay-footer-padding, var(--salt-spacing-100));
  display: flex;
  align-items: center;
  justify-content: flex-end;
  gap: var(--salt-spacing-100);
  flex-shrink: 0;
  box-sizing: border-box;
}
`;const ie=W("saltOverlayFooter"),de=e.forwardRef(function(r,o){const{className:t,...d}=r,i=k();return B({testId:"salt-overlay-footer",css:se,window:i}),n.jsx("div",{ref:o,className:b(ie(),t),...d})});var ce=`.saltOverlayHeader {
  padding: var(--saltOverlay-header-padding, var(--salt-spacing-100));
  width: 100%;
  display: flex;
  flex-direction: row;
  justify-content: stretch;
  gap: var(--salt-spacing-100);
  flex-shrink: 0;
  box-sizing: border-box;
}

.saltOverlayHeader-container {
  flex-grow: 1;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: var(--salt-spacing-50);
  align-items: flex-start;
}

.saltOverlayHeader-withActions .saltOverlayHeader-container {
  padding-top: calc((var(--salt-size-base) - var(--salt-text-h4-lineHeight)) / 2);
}

.saltOverlayHeader-header {
  margin: 0;
}

.saltOverlayHeader-actionsContainer {
  align-self: flex-start;
}
`;const C=W("saltOverlayHeader"),ve=e.forwardRef(function(r,o){const t=k();B({testId:"salt-overlay-header",css:ce,window:t});const{className:d,description:i,header:f,actions:p,preheader:c,...O}=r,{setHeaderId:l,setDescriptionId:s}=E(),g=D(),y=D(),u=!!(f||c),v=!!i,h=!!p;return A(()=>(l?.(u?g:void 0),()=>{l?.(void 0)}),[u,g,l]),A(()=>(s?.(v?y:void 0),()=>{s?.(void 0)}),[v,y,s]),n.jsxs("div",{className:b(C(),{[C("withActions")]:h},d),...O,ref:o,children:[n.jsxs("div",{className:C("container"),children:[u&&n.jsxs(ne,{id:g,styleAs:"h4",className:C("header"),children:[c&&n.jsx(M,{color:"primary",children:c}),f]}),i&&n.jsx(M,{id:y,color:"secondary",className:C("description"),children:i})]}),h&&n.jsx("div",{className:C("actionsContainer"),children:p})]})});var fe=`.saltOverlayPanelContent {
  animation: var(--salt-animation-fade-in-center);
  position: relative;
  overflow: hidden;
  padding: var(--saltOverlay-content-padding, var(--salt-spacing-100));
  flex: 1 1 auto;
  min-height: 0;
  display: flex;
}

.saltOverlayHeader ~ .saltOverlayPanelContent {
  padding-top: 0;
}

.saltOverlayPanelContent:not(:last-child) {
  padding-bottom: 0;
}

.saltOverlayPanelContent-container {
  flex: 1;
  min-width: 0;
}

.saltOverlayPanelContent-overflow {
  padding-right: var(--salt-spacing-100);
  border-top: var(--salt-size-fixed-100) var(--salt-borderStyle-solid) transparent;
  border-bottom: var(--salt-size-fixed-100) var(--salt-borderStyle-solid) transparent;
  overflow-y: auto;
}
.saltOverlayPanelContent-overflow.saltOverlayPanelContent-scroll-top {
  border-top-color: var(--salt-separable-tertiary-borderColor);
}

.saltOverlayPanelContent-overflow.saltOverlayPanelContent-scroll-bottom {
  border-bottom-color: var(--salt-separable-tertiary-borderColor);
}
`;const P=W("saltOverlayPanelContent"),pe=e.forwardRef(function(r,o){const t=k();B({testId:"salt-overlay-panel-content",css:fe,window:t});const{children:d,className:i,...f}=r,[p,c]=e.useState(!1),[O,l]=e.useState(!0),[s,g]=e.useState(!1),y=e.useRef(null),u=z(y,o),v=e.useCallback(()=>{const a=y.current;if(!a)return;const w=a.scrollHeight-a.scrollTop-a.clientHeight;g(a.scrollHeight>a.offsetHeight+1),c(a.scrollTop>0),l(w>1)},[]),h=()=>{t?.requestAnimationFrame(v)};return re({ref:y,onResize:v}),A(()=>{v()},[v]),n.jsx("div",{className:b(P(),i),children:n.jsx("div",{className:b(P("container"),{[P("overflow")]:s,[P("scroll-top")]:s&&p,[P("scroll-bottom")]:s&&O}),onScrollCapture:h,...f,ref:u,children:d})})}),ye=[ve,pe,de];function L(x){return e.Children.toArray(x).some(r=>e.isValidElement(r)?r.type===e.Fragment?L(r.props.children):ye.some(o=>r.type===o):!1)}var me=`.saltOverlayPanel {
  --overlay-borderColor: var(--saltOverlay-borderColor, var(--salt-container-bold-borderColor));
  --overlay-background: var(--saltOverlay-background, var(--salt-container-primary-background));
  font-family: var(--salt-text-fontFamily);
  font-size: var(--saltOverlay-fontSize, var(--salt-text-fontSize));
  font-weight: var(--saltOverlay-fontWeight, var(--salt-text-fontWeight));
  line-height: var(--saltOverlay-lineHeight, var(--salt-text-lineHeight));
  letter-spacing: var(--salt-text-letterSpacing);

  border-color: var(--overlay-borderColor);
  border-style: var(--saltOverlay-borderStyle, var(--salt-borderStyle-solid));
  border-width: var(--saltOverlay-borderWidth, var(--salt-size-fixed-100));
  border-radius: var(--saltOverlay-borderRadius, var(--salt-palette-corner, 0));

  background: var(--overlay-background);
  box-shadow: var(--saltOverlay-boxShadow, var(--salt-overlayable-shadow-popout));

  color: var(--saltOverlay-text-color, var(--salt-content-primary-foreground));
  z-index: var(--saltOverlay-zIndex, var(--salt-zIndex-flyover));
  width: max-content;
  max-width: 100vw;
  max-height: 100vh;
  box-sizing: border-box;
}

.saltOverlayPanel-content {
  max-width: inherit;
  max-height: inherit;
  overflow-y: auto;
  box-sizing: border-box;
}

.saltOverlayPanel-content.saltOverlayPanel-sectioned {
  display: flex;
  flex-direction: column;
}

@supports selector(:has(*)) {
  .saltOverlayPanel-content:has(> .saltOverlayHeader, > .saltOverlayPanelContent, > .saltOverlayFooter) {
    display: flex;
    flex-direction: column;
  }
}
`;const N=W("saltOverlayPanel"),Re=e.forwardRef(function(r,o){const{className:t,"aria-label":d,"aria-labelledby":i,"aria-describedby":f,children:p,...c}=r,O=k();B({testId:"salt-overlay-panel",css:me,window:O});const{Component:l}=q(),{openState:s,floatingStyles:g,context:y,getFloatingProps:u,floating:v,arrowProps:h,hideArrow:a,headerId:w,descriptionId:S}=E(),I=z(v,o),H=L(p),{top:R,left:F,width:j,height:T,position:m}=g;return n.jsxs(l,{open:s,className:b(N(),t),"aria-modal":"true",...u(),ref:I,width:j,height:T,top:R,left:F,position:m,focusManagerProps:{context:y,outsideElementsInert:!0},"aria-label":d,"aria-labelledby":b(i,w)||void 0,"aria-describedby":b(f,S)||void 0,children:[n.jsx("div",{className:b(N("content"),{[N("sectioned")]:H}),...c,children:p}),!a&&n.jsx(ae,{...h,className:N("arrow"),strokeWidth:1,fill:"var(--overlay-background)",stroke:"var(--overlay-borderColor)",height:6,width:12})]})}),Fe=e.forwardRef(function(r,o){const{children:t,...d}=r,{reference:i,getReferenceProps:f}=E(),p=z(oe(t),i),c=z(p,o);return!t||!e.isValidElement(t)?n.jsx(n.Fragment,{children:t}):n.jsx(n.Fragment,{children:e.cloneElement(t,{...le(f(d),t.props),ref:c})})});export{He as O,Fe as a,Re as b,ve as c,pe as d,de as e};
