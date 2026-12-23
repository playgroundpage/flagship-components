import{S as Ce}from"./Scrim-58KOj_oK.js";import{m as Y}from"./makePrefixer-CBS7WdFM.js";import{a as Pe,u as ke}from"./useFloatingUI-Vfb-ydXl.js";import{u as Ee}from"./useForkRef-BO3eHP28.js";import{b as Ie,r as o,u as N,a as X,e as ee,j as p,c as L,d as fe,f as Fe,S as Ae,h as Ge}from"./index-DinP48vE.js";import{u as Te}from"./useResizeObserver-Drzp4yCl.js";import{H as Le}from"./Headings-C3wvRmNI.js";import{T as he}from"./Text-Bs3DIqjj.js";import{F as Be,u as Ne,c as je,a as Me}from"./floating-ui.react-Cfuja7BZ.js";import{u as I}from"./useEventCallback-BJzKvH_1.js";var Oe=`.saltDrawerContent {
  color: var(--salt-content-primary-foreground);
  padding: 0 var(--salt-spacing-300);
  flex: 1 1 auto;
  min-height: var(--salt-text-lineHeight);
  display: flex;
  box-sizing: border-box;
}

.saltDrawerContent:first-child {
  padding-top: var(--salt-spacing-300);
}

.saltDrawerContent:last-child {
  padding-bottom: var(--salt-spacing-300);
}

.saltDrawerContent-inner {
  flex: 1;
  min-width: 0;
  overflow-y: auto;
  border-top: var(--salt-size-fixed-100) var(--salt-borderStyle-solid) transparent;
  border-bottom: var(--salt-size-fixed-100) var(--salt-borderStyle-solid) transparent;
  box-sizing: border-box;
}

.saltDrawerContent-inner:focus-visible {
  outline: var(--salt-focused-outline);
  outline-offset: calc(-1 * var(--salt-focused-outlineWidth));
}

.saltDrawerContent-inner.saltDrawerContent-scrollTop {
  border-top-color: var(--salt-separable-tertiary-borderColor);
}

.saltDrawerContent-inner.saltDrawerContent-scrollBottom {
  border-bottom-color: var(--salt-separable-tertiary-borderColor);
}
`;const He=Ie("DrawerContext",{drawerId:void 0,position:void 0,resizable:!1,headerId:void 0,setHeaderId:()=>{},descriptionId:void 0,setDescriptionId:()=>{}}),ye=()=>o.useContext(He),ie=Y("saltDrawerContent"),We=o.forwardRef(function(s,t){const{children:a,className:d,onScroll:v,onScrollCapture:z,...g}=s,u=N();X({testId:"salt-drawer-content",css:Oe,window:u});const{drawerId:b,headerId:C}=ye(),R=o.useRef(null),[P,h]=o.useState(!1),[c,m]=o.useState(!1),[x,A]=o.useState(!1),H=o.useCallback(()=>{const f=R.current;if(!f)return;const F=f.scrollHeight>f.clientHeight;h(F||f.scrollWidth>f.clientWidth),m(F&&f.scrollTop>0),A(F&&f.scrollHeight-f.scrollTop-f.clientHeight>1)},[]),k=f=>{u?.requestAnimationFrame(H),z?.(f)};return Te({ref:R,onResize:H}),ee(()=>{H()},[H]),p.jsx("div",{ref:t,className:L(ie(),d),...g,children:p.jsx("div",{ref:R,className:L(ie("inner"),{[ie("scrollTop")]:c,[ie("scrollBottom")]:x}),onScroll:v,onScrollCapture:k,...P&&{tabIndex:0,role:"region","aria-labelledby":C??b},children:a})})});var Ve=`.saltDrawerFooter {
  padding: var(--salt-spacing-300);
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: var(--salt-spacing-100);
  flex-shrink: 0;
  box-sizing: border-box;
  flex-wrap: wrap;
}
`;const _e=Y("saltDrawerFooter"),$e=o.forwardRef(function(s,t){const{className:a,...d}=s,v=N();return X({testId:"salt-drawer-footer",css:Ve,window:v}),p.jsx("div",{className:L(_e(),a),ref:t,...d})});var Ye=`.saltDrawerHeader {
  padding: var(--salt-spacing-300);
  display: flex;
  gap: var(--salt-spacing-100);
  flex-shrink: 0;
  box-sizing: border-box;
}

.saltDrawerHeader-header {
  margin: 0;
}

.saltDrawerHeader-container {
  flex-grow: 1;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: var(--salt-spacing-50);
  align-items: flex-start;
  min-width: 0;
  word-break: break-word;
}

/* Centres the title's first line on the actions */
.saltDrawerHeader-withCenteredTitle .saltDrawerHeader-container {
  padding-top: calc((var(--salt-size-base) - var(--salt-text-h2-lineHeight)) / 2);
}

.saltDrawerHeader-header > .saltText {
  display: block;
  margin: 0;
}

.saltDrawerHeader-actionsContainer {
  align-self: flex-start;
  display: flex;
}

.saltDrawerHeader-withAccent {
  position: relative;
}

.saltDrawerHeader-withAccent::before {
  content: "";
  position: absolute;
  top: var(--salt-spacing-300);
  bottom: var(--salt-spacing-300);
  left: 0;
  width: var(--salt-size-bar);
  background: var(--salt-sentiment-accent-background);
}
`;const B=Y("saltDrawerHeader"),Xe=o.forwardRef(function(s,t){const{actions:a,className:d,description:v,disableAccent:z,header:g,preheader:u,...b}=s,C=N();X({testId:"salt-drawer-header",css:Ye,window:C});const{position:R,resizable:P,setHeaderId:h,setDescriptionId:c}=ye(),m=z??(!!P&&R==="right"),x=fe(),A=fe(),H=!!(g||u),k=!!v,f=!!a&&!u;return ee(()=>(h?.(H?x:void 0),()=>{h?.(void 0)}),[H,x,h]),ee(()=>(c?.(k?A:void 0),()=>{c?.(void 0)}),[k,A,c]),p.jsxs("div",{className:L(B(),{[B("withAccent")]:!m,[B("withCenteredTitle")]:f},d),ref:t,...b,children:[p.jsxs("div",{className:B("container"),children:[H&&p.jsxs(Le,{id:x,className:B("header"),children:[u&&p.jsx(he,{as:"span",color:"primary",children:u}),g]}),v&&p.jsx(he,{id:A,color:"secondary",className:B("description"),children:v})]}),a&&p.jsx("div",{className:B("actionsContainer"),children:a})]})});var Ze=`/* Styles applied to Drawer component */
.saltDrawer {
  --drawer-padding: var(--salt-spacing-300);

  background: var(--drawer-background);
  display: flex;
  flex-direction: column;
  max-height: 100%;
  max-width: 100%;
  overflow: auto;
  /* Legacy padding for unsectioned drawers only. */
  padding: var(--drawer-padding);
  box-shadow: var(--salt-overlayable-shadow-modal);
  z-index: var(--salt-zIndex-drawer);
  position: fixed;
  top: 0;
  box-sizing: border-box;
}

.saltDrawer.saltDrawer-sectioned {
  --drawer-padding: 0px;
}

.saltDrawer-resizing {
  user-select: none;
}

@supports selector(:has(*)) {
  .saltDrawer:has(> .saltDrawerHeader, > .saltDrawerContent, > .saltDrawerFooter),
  .saltDrawer-inner:has(> .saltDrawerHeader, > .saltDrawerContent, > .saltDrawerFooter) {
    --drawer-padding: 0px;
  }
}

.saltDrawer-resizable {
  --drawer-resizeHandleSize: var(--salt-size-fixed-600);
  --drawer-resizeHandleOutset: var(--salt-spacing-150);
  --drawer-resizeHandleGutter: calc(var(--drawer-resizeHandleSize) + var(--drawer-resizeHandleOutset));
  /* With the gutter, approximates spacing-300 beside the handle */
  --drawer-resizeHandlePadding: var(--salt-spacing-100);
  overflow: visible;
  padding: 0;
}

/* Styles applied to the scrolling inner element of a resizable drawer */
.saltDrawer-inner {
  /* min() keeps sectioned drawers at 0, as their sections own the padding */
  --drawer-innerResizeHandlePadding: min(var(--drawer-padding), var(--drawer-resizeHandlePadding));

  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  min-height: 0;
  min-width: 0;
  overflow: auto;
  padding: var(--drawer-padding);
  box-sizing: border-box;
}

/* Reserve the handle's inner hit target */
.saltDrawer-resizable.saltDrawer-left {
  padding-right: var(--drawer-resizeHandleGutter);
}

.saltDrawer-resizable.saltDrawer-right {
  padding-left: var(--drawer-resizeHandleGutter);
}

.saltDrawer-resizable.saltDrawer-top {
  padding-bottom: var(--drawer-resizeHandleGutter);
}

.saltDrawer-resizable.saltDrawer-bottom {
  padding-top: var(--drawer-resizeHandleGutter);
}

/* Reduce the padding beside the handle */
.saltDrawer-resizable.saltDrawer-left > .saltDrawer-inner {
  padding-right: var(--drawer-innerResizeHandlePadding);
}

.saltDrawer-resizable.saltDrawer-right > .saltDrawer-inner {
  padding-left: var(--drawer-innerResizeHandlePadding);
}

.saltDrawer-resizable.saltDrawer-top > .saltDrawer-inner {
  padding-bottom: var(--drawer-innerResizeHandlePadding);
}

.saltDrawer-resizable.saltDrawer-bottom > .saltDrawer-inner {
  padding-top: var(--drawer-innerResizeHandlePadding);
}

.saltDrawer-resizable.saltDrawer-left > .saltDrawer-inner > :is(.saltDrawerHeader, .saltDrawerContent, .saltDrawerFooter) {
  padding-right: var(--drawer-resizeHandlePadding);
}

.saltDrawer-resizable.saltDrawer-right > .saltDrawer-inner > :is(.saltDrawerHeader, .saltDrawerContent, .saltDrawerFooter) {
  padding-left: var(--drawer-resizeHandlePadding);
}

.saltDrawer-resizable.saltDrawer-top > .saltDrawer-inner > :is(.saltDrawerHeader, .saltDrawerContent, .saltDrawerFooter):last-child {
  padding-bottom: var(--drawer-resizeHandlePadding);
}

.saltDrawer-resizable.saltDrawer-bottom > .saltDrawer-inner > :is(.saltDrawerHeader, .saltDrawerContent, .saltDrawerFooter):first-child {
  padding-top: var(--drawer-resizeHandlePadding);
}

/* Keeps the header accent bar level with the header's content */
.saltDrawer-resizable.saltDrawer-top > .saltDrawer-inner > .saltDrawerHeader-withAccent:last-child::before {
  bottom: var(--drawer-resizeHandlePadding);
}

.saltDrawer-resizable.saltDrawer-bottom > .saltDrawer-inner > .saltDrawerHeader-withAccent:first-child::before {
  top: var(--drawer-resizeHandlePadding);
}

/* Keeps the deprecated close button in the corner, clear of the handle */
.saltDrawer-resizable.saltDrawer-left .saltButton-secondary.saltDrawerCloseButton {
  margin-right: calc(-1 * var(--drawer-innerResizeHandlePadding));
}

.saltDrawer-resizable.saltDrawer-bottom .saltButton-secondary.saltDrawerCloseButton {
  margin-top: calc(-1 * var(--drawer-innerResizeHandlePadding));
}

/* Resize limits stay at least --salt-size-base and leave room on screen for the handle's outside target */
.saltDrawer-resizable {
  --drawer-resizeLimit: calc(100% - var(--drawer-resizeHandleOutset));
  --drawer-minResize: min(max(var(--saltDrawer-minResize, 0px), var(--salt-size-base)), var(--drawer-resizeLimit));
  --drawer-maxResize: min(var(--saltDrawer-maxResize, 100%), var(--drawer-resizeLimit));
}

.saltDrawer-resizable.saltDrawer-left,
.saltDrawer-resizable.saltDrawer-right {
  min-width: var(--drawer-minResize);
  max-width: var(--drawer-maxResize);
}

.saltDrawer-resizable.saltDrawer-top,
.saltDrawer-resizable.saltDrawer-bottom {
  min-height: var(--drawer-minResize);
  max-height: var(--drawer-maxResize);
}

/* Styles applied when variant = "primary" */
.saltDrawer-primary {
  --drawer-background: var(--salt-container-primary-background);
}

/* Styles applied when variant = "secondary" */
.saltDrawer-secondary {
  --drawer-background: var(--salt-container-secondary-background);
}

/* Styles applied when variant = "tertiary" */
.saltDrawer-tertiary {
  --drawer-background: var(--salt-container-tertiary-background);
}

/* Styles applied when position = "top" */
.saltDrawer-top {
  left: 0;
  right: 0;
  bottom: auto;
}

/* Styles applied when position = "top" and the component mounts */
.saltDrawer-top.saltDrawer-enterAnimation {
  animation: var(--salt-animation-slide-in-bottom);
}

/* Styles applied when position = "top" and the component unmounts */
.saltDrawer-top.saltDrawer-exitAnimation {
  animation: var(--salt-animation-slide-out-bottom);
}

/* Styles applied when position = "right" */
.saltDrawer-right {
  left: auto;
  right: 0;
  height: 100%;
}

/* Styles applied when position = "right" and the component mounts */
.saltDrawer-right.saltDrawer-enterAnimation {
  animation: var(--salt-animation-slide-in-right);
}

/* Styles applied when position = "right" and the component unmounts */
.saltDrawer-right.saltDrawer-exitAnimation {
  animation: var(--salt-animation-slide-out-right);
}

/* Styles applied when position = "left" */
.saltDrawer-left {
  left: 0;
  right: auto;
  height: 100%;
}

/* Styles applied when position = "left" and the component mounts */
.saltDrawer-left.saltDrawer-enterAnimation {
  animation: var(--salt-animation-slide-in-left);
}

/* Styles applied when position = "left" and the component unmounts */
.saltDrawer-left.saltDrawer-exitAnimation {
  animation: var(--salt-animation-slide-out-left);
}

/* Styles applied when position = "bottom" */
.saltDrawer-bottom {
  left: 0;
  right: 0;
  bottom: 0;
  top: auto;
}

/* Styles applied when position = "bottom" and the component mounts */
.saltDrawer-bottom.saltDrawer-enterAnimation {
  animation: var(--salt-animation-slide-in-top);
}

/* Styles applied when position = "bottom" and the component unmounts */
.saltDrawer-bottom.saltDrawer-exitAnimation {
  animation: var(--salt-animation-slide-out-top);
}
`;const Ke=[Xe,We,$e];function Se(n){return o.Children.toArray(n).some(s=>o.isValidElement(s)?s.type===o.Fragment?Se(s.props.children):Ke.some(t=>s.type===t):!1)}var Ue=`/* Styles applied to root element */
.saltDrawerResizeGuide {
  --drawerResizeGuide-borderColor: var(--salt-target-borderColor);
  --drawerResizeGuide-borderWidth: var(--salt-size-fixed-200);

  position: fixed;
  inset: 0;
  z-index: calc(var(--salt-zIndex-drawer) + 1);
  touch-action: none;
  user-select: none;
}

/* Styles applied to the guide line */
.saltDrawerResizeGuide::before {
  content: "";
  position: absolute;
  box-sizing: border-box;
  pointer-events: none;
}

/* Styles applied for left and right drawers */
.saltDrawerResizeGuide-vertical {
  cursor: var(--salt-cursor-drag-ew);
}

.saltDrawerResizeGuide-vertical::before {
  top: 0;
  bottom: 0;
  left: var(--drawerResizeGuide-offset, 0px);
  width: 0;
  border-left: var(--drawerResizeGuide-borderWidth) var(--salt-borderStyle-dashed) var(--drawerResizeGuide-borderColor);
  transform: translateX(-50%);
}

/* Styles applied for top and bottom drawers */
.saltDrawerResizeGuide-horizontal {
  cursor: var(--salt-cursor-drag-ns);
}

.saltDrawerResizeGuide-horizontal::before {
  left: 0;
  right: 0;
  top: var(--drawerResizeGuide-offset, 0px);
  height: 0;
  border-top: var(--drawerResizeGuide-borderWidth) var(--salt-borderStyle-dashed) var(--drawerResizeGuide-borderColor);
  transform: translateY(-50%);
}
`;const me=Y("saltDrawerResizeGuide"),qe=o.forwardRef(function(s,t){const{position:a,className:d,...v}=s,z=N();X({testId:"salt-drawer-resize-guide",css:Ue,window:z});const{themeNext:g}=Fe(),u=g?Ae:Ge,b=a==="left"||a==="right";return p.jsx(Be,{children:p.jsx(u,{applyClassesTo:"scope",children:p.jsx("div",{ref:t,"aria-hidden":!0,className:L(me(),me(b?"vertical":"horizontal"),d),...v})})})});var Je=`/* Styles applied to root element */
.saltDrawerResizeHandle {
  --drawerResizeHandle-thumbSize: max(var(--salt-size-icon, 12px), 12px);
  --drawerResizeHandle-thumbImage: url("data:image/svg+xml,%3Csvg%20width%3D%2212%22%20height%3D%2212%22%20viewBox%3D%220%200%2012%2012%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20%3E%3Cpath%20d%3D%22M5%2011V9H7V11H5Z%22%20%2F%3E%3Cpath%20d%3D%22M5%207L5%205H7L7%207H5Z%22%20%2F%3E%3Cpath%20d%3D%22M5%201V3H7V1L5%201Z%22%20%2F%3E%3C%2Fsvg%3E");
  --drawerResizeHandle-background: transparent;
  --drawerResizeHandle-background-hover: var(--salt-separable-background-hover);
  --drawerResizeHandle-background-active: var(--salt-separable-background-active);
  --drawerResizeHandle-dot-background: var(--salt-separable-foreground);
  --drawerResizeHandle-dot-background-hover: var(--salt-separable-foreground-hover);
  --drawerResizeHandle-dot-background-active: var(--salt-separable-foreground-active);
  /* The outset is equal on both sides, strip sits centred in the hit target. */
  --drawerResizeHandle-targetSize: calc(var(--drawer-resizeHandleSize) + 2 * var(--drawer-resizeHandleOutset));

  position: absolute;
  z-index: 1;
  touch-action: none;
}

/* Styles applied to the visible strip (::before) and its thumb (::after) */
.saltDrawerResizeHandle::before,
.saltDrawerResizeHandle::after {
  content: "";
  position: absolute;
  inset: var(--drawerResizeHandle-stripInset);
}

.saltDrawerResizeHandle::before {
  background: var(--drawerResizeHandle-background);
}

.saltDrawerResizeHandle::after {
  background: var(--drawerResizeHandle-dot-background);
  mask-image: var(--drawerResizeHandle-thumbImage);
  mask-position: center;
  mask-repeat: no-repeat;
  mask-size: var(--drawerResizeHandle-thumbSize);
  -webkit-mask-image: var(--drawerResizeHandle-thumbImage);
  -webkit-mask-position: center;
  -webkit-mask-repeat: no-repeat;
  -webkit-mask-size: var(--drawerResizeHandle-thumbSize);
}

.saltDrawerResizeHandle-left,
.saltDrawerResizeHandle-right {
  --drawerResizeHandle-stripInset: 0 var(--drawer-resizeHandleOutset);
  top: 0;
  bottom: 0;
  width: var(--drawerResizeHandle-targetSize);
}

.saltDrawerResizeHandle-left {
  right: calc(-1 * var(--drawer-resizeHandleOutset));
}

.saltDrawerResizeHandle-right {
  left: calc(-1 * var(--drawer-resizeHandleOutset));
}

.saltDrawerResizeHandle-top,
.saltDrawerResizeHandle-bottom {
  --drawerResizeHandle-thumbImage: url("data:image/svg+xml,%3Csvg%20width%3D%2212%22%20height%3D%2212%22%20viewBox%3D%220%200%2012%2012%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20%3E%3Cpath%20d%3D%22M1%205H3V7H1Z%22%20%2F%3E%3Cpath%20d%3D%22M5%205H7V7H5Z%22%20%2F%3E%3Cpath%20d%3D%22M9%205H11V7H9Z%22%20%2F%3E%3C%2Fsvg%3E");
  --drawerResizeHandle-stripInset: var(--drawer-resizeHandleOutset) 0;
  left: 0;
  right: 0;
  height: var(--drawerResizeHandle-targetSize);
}

.saltDrawerResizeHandle-top {
  bottom: calc(-1 * var(--drawer-resizeHandleOutset));
}

.saltDrawerResizeHandle-bottom {
  top: calc(-1 * var(--drawer-resizeHandleOutset));
}

.saltDrawerResizeHandle-hovered {
  --drawerResizeHandle-background: var(--drawerResizeHandle-background-hover);
  --drawerResizeHandle-dot-background: var(--drawerResizeHandle-dot-background-hover);
}

.saltDrawerResizeHandle.saltDrawerResizeHandle-resizing {
  --drawerResizeHandle-background: var(--drawerResizeHandle-background-active);
  --drawerResizeHandle-dot-background: var(--drawerResizeHandle-dot-background-active);
}

.saltDrawerResizeHandle:focus-visible {
  outline: none;
}

.saltDrawerResizeHandle:focus-visible::before {
  outline-style: var(--salt-focused-outlineStyle);
  outline-width: var(--salt-focused-outlineWidth);
  outline-color: var(--salt-focused-outlineColor);
}
`;const se=Y("saltDrawerResizeHandle"),Qe=o.forwardRef(function(s,t){const{position:a,resizing:d,hovered:v,className:z,...g}=s,u=N();return X({testId:"salt-drawer-resize-handle",css:Je,window:u}),p.jsx("div",{ref:t,className:L(se(),se(a),{[se("resizing")]:d,[se("hovered")]:v},z),...g})}),er=8,rr=1e6,nr=4,ze=n=>n!==null&&n.nodeType===1,De=n=>n?.focus({preventScroll:!0,focusVisible:!1}),tr=(n,s)=>{const t=n.defaultView;if(!t||!n.adoptedStyleSheets)return;const a=new t.CSSStyleSheet;return a.replaceSync(`*, *:hover { cursor: ${s} !important; }`),n.adoptedStyleSheets=[...n.adoptedStyleSheets,a],()=>{n.adoptedStyleSheets=n.adoptedStyleSheets.filter(d=>d!==a)}},ar=n=>n==="left"||n==="right",be=n=>n==="left"||n==="top",$=(n,s)=>{const{width:t,height:a}=n.getBoundingClientRect();return s?t:a},xe=(n,s,t,a)=>{t?n.setProperty(s,t,a):n.removeProperty(s)},ir=(n,s)=>{const t=s?"width":"height",{style:a}=n,d=a.getPropertyValue(t),v=a.getPropertyPriority(t),z=a.getPropertyValue("transition-property"),g=a.getPropertyPriority("transition-property");a.setProperty("transition-property","none","important"),a.setProperty(t,"0px","important");const u=$(n,s);a.setProperty(t,`${rr}px`,"important");const b=$(n,s);return xe(a,t,d,v),$(n,s),xe(a,"transition-property",z,g),{min:u,max:Math.max(u,b)}},Q=(n,{min:s,max:t})=>Math.min(Math.max(n,s),t),sr=(n,s,{clientX:t,clientY:a})=>{switch(s){case"left":return t-n.left;case"right":return n.right-t;case"top":return a-n.top;case"bottom":return n.bottom-a}},Re=(n,s,t)=>{switch(s){case"left":return n.left+t;case"right":return n.right-t;case"top":return n.top+t;case"bottom":return n.bottom-t}};function or({enabled:n,position:s,element:t}){const a=ar(s),d=N(),[v,z]=o.useState(void 0),[g,u]=o.useState(a),b=n&&g===a?v:void 0,[C,R]=o.useState("inactive"),[P,h]=o.useState(null),c=o.useRef(null),m=o.useRef(null),x=o.useRef(null),A=o.useRef(null),H=o.useRef(null),k=o.useRef(null),f=o.useRef(null),F=o.useRef(a),Z=o.useRef(null),D=I((e=!1)=>{if(!t)return null;const r=e&&Z.current?Z.current:ir(t,a);Z.current=r;const i=Q($(t,a),r),w={...r,current:i};return h(w),w}),j=e=>{z(e),u(a)},K=({clientX:e,clientY:r})=>{var i;const w=(i=x.current)===null||i===void 0?void 0:i.getBoundingClientRect();return w!==void 0&&e>=w.left&&e<=w.right&&r>=w.top&&r<=w.bottom},M=I(e=>{var r;return n&&ze(e)&&((r=x.current)===null||r===void 0?void 0:r.contains(e))===!0}),O=I(e=>{const r=D();r&&(e.preventDefault(),c.current={pointerId:e.pointerId,startX:e.clientX,startY:e.clientY,originSize:r.current,previousSize:r.current,cancelSize:b,min:r.min,max:r.max,moved:!1},De(x.current),R("active"))}),re=I((e,r)=>{if(!r.moved){if(Math.hypot(e.clientX-r.startX,e.clientY-r.startY)<nr)return;r.moved=!0;try{var i;(i=x.current)===null||i===void 0||i.setPointerCapture(e.pointerId)}catch{}}const w=a?e.clientX:e.clientY,y=a?r.startX:r.startY,V=be(s)?1:-1,_=Q(r.originSize+(w-y)*V,r);_!==r.previousSize&&(r.previousSize=_,j(_))}),oe=e=>{var r;const i=m.current;i&&(i.guideOffset=e,(r=A.current)===null||r===void 0||r.style.setProperty("--drawerResizeGuide-offset",`${e}px`))},U=o.useCallback(e=>{A.current=e;const r=m.current;e&&r&&e.style.setProperty("--drawerResizeGuide-offset",`${r.guideOffset}px`)},[]),ne=I(e=>{t&&(m.current={min:e.min,max:e.max,guideOffset:Re(t.getBoundingClientRect(),s,e.originSize),pressed:!1},R("placing"))}),E=I(()=>{m.current&&(m.current=null,R("inactive"))}),G=I(e=>{var r;if(!c.current)return;c.current=null;const i=e,w="pointerType"in e&&i.pointerType!=="touch"&&M(((r=x.current)===null||r===void 0?void 0:r.ownerDocument.elementFromPoint(i.clientX,i.clientY))??null);R(w?"hover":"inactive")}),q=I(e=>{const r=c.current;if(!r)return;const i=x.current;i?.hasPointerCapture(r.pointerId)&&i.releasePointerCapture(r.pointerId),z(r.cancelSize),G(e)}),te=(e,r,i,w)=>Q(K(i)?$(e,a):sr(r,s,i),w),J=e=>{const r=m.current;if(!r||!t)return;const i=t.getBoundingClientRect();oe(Re(i,s,te(t,i,e,r)))},le=I(e=>{const r=m.current;if(r){if(e.pointerType==="mouse"&&e.button>0){E();return}e.preventDefault(),e.stopPropagation(),r.pressed=!0,J(e)}}),de=I(e=>{J(e)}),ce=I(e=>{const r=m.current;if(!r?.pressed||!t)return;e.stopPropagation(),E();const i=t.getBoundingClientRect(),w=te(t,i,e,r);w!==Q($(t,a),r)&&j(w),De(x.current)});o.useEffect(()=>{if(!n||!t||!d)return;const e=d.document,r=l=>{l.defaultPrevented||!l.isPrimary||l.pointerType==="mouse"&&l.button>0||m.current||c.current||!M(l.target)||O(l)},i=l=>{if(l.defaultPrevented||m.current)return;const S=c.current;if(!S){l.pointerType!=="touch"&&R(M(l.target)?"hover":"inactive");return}if(l.pointerId===S.pointerId){if(l.buttons===0){G(l);return}re(l,S)}},w=l=>{if(l.defaultPrevented||l.pointerType==="mouse"&&l.button>0)return;const S=c.current;if(S?.pointerId===l.pointerId){if(l.preventDefault(),!S.moved){c.current=null,ne(S);return}G(l)}},y=l=>{var S;((S=c.current)===null||S===void 0?void 0:S.pointerId)===l.pointerId&&G(l)},V=l=>{l.defaultPrevented||G(l)},_=l=>{l.key!=="Escape"||!c.current||(l.preventDefault(),H.current=l,q(l))},ve=l=>{G(l),E()},ge=l=>{!c.current&&ze(l.relatedTarget)&&l.relatedTarget.tagName==="IFRAME"&&R("inactive")};return e.addEventListener("pointerdown",r,!0),e.addEventListener("pointermove",i),e.addEventListener("pointerup",w,!0),e.addEventListener("pointercancel",y),e.addEventListener("contextmenu",V,!0),e.addEventListener("keydown",_,!0),e.addEventListener("pointerout",ge),d.addEventListener("blur",ve),()=>{e.removeEventListener("pointerdown",r,!0),e.removeEventListener("pointermove",i),e.removeEventListener("pointerup",w,!0),e.removeEventListener("pointercancel",y),e.removeEventListener("contextmenu",V,!0),e.removeEventListener("keydown",_,!0),e.removeEventListener("pointerout",ge),d.removeEventListener("blur",ve),c.current=null,m.current=null,R("inactive")}},[n,t,d,M,O,re,G,q,ne,E]);const ae=C!=="inactive";o.useEffect(()=>{if(!(!ae||!d))return tr(d.document,a?"var(--salt-cursor-drag-ew, ew-resize)":"var(--salt-cursor-drag-ns, ns-resize)")},[ae,d,a]);const ue=I(e=>{const{key:r}=e;if(m.current&&(E(),r==="Escape")){e.preventDefault(),H.current=e.nativeEvent;return}if(!(a?["ArrowLeft","ArrowRight"]:["ArrowUp","ArrowDown"]).includes(r)&&r!=="Home"&&r!=="End"&&r!=="Enter")return;const i=D(!0);if(!i)return;e.preventDefault();const w=i.current<=i.min+1;let y;if(r==="Home")w||(k.current=i.current),y=i.min;else if(r==="End")y=i.max;else if(r==="Enter")w?y=k.current??f.current??i.max:(k.current=i.current,y=i.min);else{const V=(r==="ArrowRight"||r==="ArrowDown")===be(s)?1:-1;y=i.current+er*V}y=Q(y,i),y!==i.current&&j(y)}),we=o.useCallback(e=>e!==void 0&&e===H.current,[]),W=o.useCallback(()=>{c.current||D()},[D]),pe=o.useCallback(e=>{x.current=e},[]);return o.useEffect(()=>{n||(z(void 0),h(null),k.current=null,f.current=null)},[n]),ee(()=>{if(!n||!t)return;F.current!==a&&(F.current=a,k.current=null,f.current=null);const e=D();e&&f.current===null&&(f.current=e.current)},[n,t,a,D]),ee(()=>{!n||!t||D(!0)},[n,t,b,D]),o.useEffect(()=>{if(!n||!t||!d)return;const e=()=>{E(),D()};return d.addEventListener("resize",e),()=>d.removeEventListener("resize",e)},[n,t,d,D,E]),{sizeStyle:b!==void 0?{[a?"width":"height"]:b}:void 0,isResizing:C==="active"||C==="placing",isHovered:C==="hover",isPlacing:C==="placing",isCancelResizeEvent:we,separatorProps:{role:"separator",tabIndex:0,ref:pe,"aria-orientation":a?"vertical":"horizontal","aria-valuenow":P?Math.round(P.current):void 0,"aria-valuemin":P?Math.round(P.min):void 0,"aria-valuemax":P?Math.round(P.max):void 0,onKeyDown:ue,onFocus:W},guideProps:{ref:U,onPointerDown:le,onPointerMove:de,onClick:ce,onContextMenu:E}}}const lr=({condition:n,children:s})=>n?p.jsxs(Ce,{fixed:!0,children:[" ",s," "]}):p.jsxs(p.Fragment,{children:[s," "]}),T=Y("saltDrawer"),zr=o.forwardRef(function(s,t){var a,d;const{children:v,className:z,position:g="left",open:u=!1,onOpenChange:b,variant:C="primary",disableDismiss:R,disableScrim:P,resizable:h=!1,initialFocus:c,id:m,style:x,"aria-labelledby":A,"aria-describedby":H,...k}=s,f=N();X({testId:"salt-drawer",css:Ze,window:f});const F=fe(m),Z=Se(v),[D,j]=o.useState(!1),[K,M]=o.useState(void 0),[O,re]=o.useState(void 0),{Component:oe}=Pe(),{context:U,floating:ne,elements:E}=ke({open:D,onOpenChange:(W,pe)=>{!W&&le(pe)||b?.(W)}}),{sizeStyle:G,isResizing:q,isHovered:te,isPlacing:J,isCancelResizeEvent:le,separatorProps:de,guideProps:ce}=or({enabled:h,position:g,element:E.floating}),{getFloatingProps:ae}=Ne([je(U),Me(U,{outsidePress:R?!1:()=>!J})]),ue=Ee(ne,t);o.useEffect(()=>{if(u&&!D&&j(!0),!u&&D){const W=setTimeout(()=>{j(!1)},300);return()=>clearTimeout(W)}},[u,D]);const we=o.useMemo(()=>({drawerId:F,position:g,resizable:h,headerId:K,setHeaderId:M,descriptionId:O,setDescriptionId:re}),[F,g,h,K,O]);return p.jsx(He.Provider,{value:we,children:p.jsx(lr,{condition:D&&!P,children:p.jsxs(oe,{id:F,open:D,ref:ue,role:"dialog",width:(a=E.floating)===null||a===void 0?void 0:a.offsetWidth,height:(d=E.floating)===null||d===void 0?void 0:d.offsetHeight,"aria-modal":"true","aria-labelledby":L(A,K)||void 0,"aria-describedby":L(H,O)||void 0,focusManagerProps:{context:U,initialFocus:c,outsideElementsInert:!0},className:L(T(),T(g),{[T("enterAnimation")]:u,[T("exitAnimation")]:!u,[T(C)]:C,[T("sectioned")]:Z,[T("resizable")]:h,[T("resizing")]:q},z),...ae(),...k,style:{...x,...G},children:[h?p.jsx("div",{className:T("inner"),children:v}):v,h&&p.jsx(Qe,{position:g,resizing:q,hovered:te,"aria-label":"Resize drawer","aria-controls":F,...de}),J&&p.jsx(qe,{position:g,...ce})]})})})});export{zr as D,Xe as a,We as b,$e as c};
