import{u as me}from"./useControlled-C4ZDwDBQ.js";import{u as ge,a as ve}from"./useFloatingUI-Vfb-ydXl.js";import{r as e,b as j,e as O,j as s,u as Q,a as Y,c as Z}from"./index-DinP48vE.js";import{i as ee,j as Ie,k as ne,o as xe,f as pe,e as he,l as be,s as Me,u as Ce,m as Pe,n as Se,c as ke,q as we,a as ye,r as Fe,t as Ne,v as Re,w as je,x as ze}from"./floating-ui.react-Cfuja7BZ.js";import{C as Ee}from"./CheckboxIcon-X27JsQIf.js";import{R as Ae}from"./RadioButtonIcon-BT6_BQl6.js";import{u as Te}from"./SemanticIconProvider-Co3YmJPe.js";import{m as te}from"./makePrefixer-CBS7WdFM.js";import{u as q}from"./useForkRef-BO3eHP28.js";const se=j("MenuContext",{openState:!1,getReferenceProps:()=>({}),getFloatingProps:()=>({}),getPanelPosition:()=>({}),getItemProps:()=>({}),activeIndex:null,elementsRef:{current:[]},focusInside:!1,setFocusInside:()=>{},isNested:!1,triggerDisabled:!1,setTriggerDisabled:()=>{}});function oe(){return e.useContext(se)}const ae={isSelected:()=>!1,select:()=>{}},le=j("MenuGroupContext",ae);function De(){return e.useContext(le)}function J(l){const{children:o,defaultOpen:n,open:a,onOpenChange:r,placement:d,getVirtualElement:c}=l,M=ee(),p=Ie(),f=ne(),I=e.useRef([]),[m,k]=me({controlled:a,default:!!n,name:"ListControl",state:"open"}),h=e.useCallback(t=>{k(t),r?.(t)},[r]),[w,F]=e.useState(null),[C,N]=e.useState(!1),[P,y]=e.useState(!1),u=M!=null,z=t=>{t&&P||h(t)},{x:E,y:A,strategy:L,elements:T,refs:b,context:x}=ge({nodeId:p,open:m,onOpenChange:z,strategy:c?"fixed":"absolute",placement:d??(u||c?"right-start":"bottom-start"),middleware:[xe(u?{crossAxis:-1,mainAxis:2}:c?0:1),pe({}),he({limiter:be()}),Me({apply({elements:t,availableHeight:S}){Object.assign(t.floating.style,{maxHeight:`${S}px`})}})]});O(()=>{c&&b.setPositionReference(c())},[c,b]);const{getReferenceProps:R,getFloatingProps:B,getItemProps:G}=Ce([Pe(x,{enabled:u&&!C&&!P,handleClose:Se({blockPointerEvents:!0})}),ke(x,{event:"mousedown",toggle:!u,ignoreMouse:u}),we(x,{role:"menu"}),ye(x,{bubbles:!0}),Fe(x,{listRef:I,activeIndex:w,nested:u,onNavigate:F,disabledIndices:t=>I.current[t]==null})]),D=()=>{var t,S;return{top:A??0,left:E??0,position:L,width:(t=T.floating)===null||t===void 0?void 0:t.offsetWidth,height:(S=T.floating)===null||S===void 0?void 0:S.offsetHeight}};return e.useEffect(()=>{if(!f)return;function t(){h(!1)}return f.events.on("click",t),()=>{f.events.off("click",t)}},[f,h]),s.jsx(Ne,{id:p,children:s.jsx(se.Provider,{value:{openState:m,getReferenceProps:R,getFloatingProps:B,refs:b,getPanelPosition:D,getItemProps:G,activeIndex:w,context:x,elementsRef:I,focusInside:C,setFocusInside:N,isNested:u,triggerDisabled:P,setTriggerDisabled:y},children:s.jsx(le.Provider,{value:ae,children:o})})})}function on(l){return ee()===null?s.jsx(Re,{children:s.jsx(J,{...l})}):s.jsx(J,{...l})}const ie=j("MenuAlignmentContext",{reserveIconSpace:!1,reserveSelectionIconSpace:!1,registerIcon:()=>()=>{},registerSelectionIcon:()=>()=>{}});function $(){const[l,o]=e.useState(0),n=e.useCallback(()=>(o(a=>a+1),()=>o(a=>a-1)),[]);return[l>0,n]}function We(){const[l,o]=$(),[n,a]=$();return e.useMemo(()=>({reserveIconSpace:l,reserveSelectionIconSpace:n,registerIcon:o,registerSelectionIcon:a}),[l,n,o,a])}function Oe(){return e.useContext(ie)}var Le=`.saltMenuItem {
  color: var(--salt-content-primary-foreground);
  background: var(--salt-selectable-background);
  font-size: var(--salt-text-fontSize);
  font-weight: var(--salt-text-fontWeight);
  font-family: var(--salt-text-fontFamily);
  line-height: var(--salt-text-lineHeight);
  letter-spacing: var(--salt-text-letterSpacing);
  min-height: calc(var(--salt-size-base) + var(--salt-spacing-100));
  padding: calc(var(--salt-spacing-100) + var(--salt-spacing-25)) var(--salt-spacing-100);
  display: flex;
  gap: var(--salt-spacing-100);
  position: relative;
  cursor: var(--salt-cursor-hover);
  box-sizing: border-box;
  flex-shrink: 0;
  --saltMenuItem-iconColumnWidth: max(var(--salt-size-icon), 12px);
}

.saltMenuItem:focus-visible {
  outline: var(--salt-focused-outline);
  outline-offset: calc(var(--salt-size-fixed-100) * -2);
}

.saltMenuItem:hover {
  outline: none;
}

.saltMenuItem:hover,
.saltMenuItem:focus-visible {
  background: var(--salt-selectable-background-hover);
}

.saltMenuItem[role="menuitem"]:active {
  background: var(--salt-selectable-background-selected);
  box-shadow:
    0 calc(var(--salt-size-fixed-100) * -1) 0 0 var(--salt-selectable-borderColor-selected),
    0 var(--salt-size-fixed-100) 0 0 var(--salt-selectable-borderColor-selected);
}

.saltMenuItem[aria-disabled="true"],
.saltMenuItem[aria-disabled="true"]:active {
  opacity: 0.4;
  background: var(--salt-selectable-background);
  color: var(--salt-content-primary-foreground);
  cursor: var(--salt-cursor-disabled);
  box-shadow: none;
}

.saltMenuItem-blurActive {
  z-index: var(--salt-zIndex-default);
  background: var(--salt-selectable-background-selected);
  box-shadow:
    0 calc(var(--salt-size-fixed-100) * -1) 0 0 var(--salt-selectable-borderColor-selected),
    0 var(--salt-size-fixed-100) 0 0 var(--salt-selectable-borderColor-selected);
}

/* TODO: Find a better way of doing this */
.saltMenuItem .saltIcon:not(.saltCheckboxIcon-icon) {
  min-height: var(--salt-text-lineHeight);
}

.saltMenuItem .saltMenuItem-selectionIcon {
  margin: calc((var(--salt-text-lineHeight) - var(--salt-size-selectable)) / 2) 0;
}

.saltMenuItem-selectionIconPlaceholder {
  flex-shrink: 0;
  width: var(--salt-size-selectable);
}

.saltMenuItem-iconPlaceholder {
  flex-shrink: 0;
  width: var(--saltMenuItem-iconColumnWidth);
}

/* Account for selectable and icon token size differences, so labels after an icon line up with labels after a radio or checkbox */
.saltMenuItem-selectionAlignedIcon {
  --saltMenuItem-iconColumnWidth: max(var(--salt-size-selectable), var(--salt-size-icon), 12px);
}

.saltMenuItem-selectionAlignedIcon > .saltIcon:first-child {
  margin-inline: max(0px, calc((var(--saltMenuItem-iconColumnWidth) - var(--icon-size)) / 2));
}

.saltMenuItem-expandIcon.saltIcon {
  margin-left: auto;
}
`;const re=j("MenuPanelContext",{activeIndex:null,getItemProps:()=>({}),setFocusInside:()=>{},hasSelectionIcon:!1,registerPanelSelectionIcon:()=>()=>{}});function Be(){return e.useContext(re)}const Ge=j("MenuTriggerContext",{triggersSubmenu:!1,blurActive:!1});function He(){return e.useContext(Ge)}const v=te("saltMenuItem"),_e=[v("selectionIcon"),v("selectionIconPlaceholder"),v("iconPlaceholder")];function Ke(l){for(const n of Array.from(l?.childNodes??[]))if(n.nodeType===n.TEXT_NODE){var o;if(!((o=n.textContent)===null||o===void 0)&&o.trim())return!1}else if(n.nodeType===n.ELEMENT_NODE){const{classList:a}=n;if(!_e.some(r=>a.contains(r)))return a.contains("saltIcon")}return!1}const an=e.forwardRef(function(o,n){const{children:a,className:r,disabled:d,onClick:c,onFocus:M,onKeyDown:p,value:f,...I}=o,{triggersSubmenu:m,blurActive:k}=He(),{setTriggerDisabled:h}=oe(),{ExpandGroupIcon:w}=Te(),{activeIndex:F,getItemProps:C,setFocusInside:N,hasSelectionIcon:P,registerPanelSelectionIcon:y}=Be(),{reserveIconSpace:u,reserveSelectionIconSpace:z,registerIcon:E,registerSelectionIcon:A}=Oe(),{isSelected:L,select:T,selectionVariant:b}=De(),x=je(),R=ne(),B=x.index===F,G=Q();Y({testId:"salt-menu-item",css:Le,window:G});const D=e.useRef(null),t=q(x.ref,D),S=q(n,t),H=e.useRef(null),[W,ce]=e.useState(!1),U=b!==void 0&&!m,g=U&&f!==void 0,_=g&&L(f),ue=P&&!g&&!z&&(W||u);O(()=>{ce(Ke(D.current))}),O(()=>W?E():void 0,[W,E]),O(()=>{if(!g)return;const i=A(),K=y();return()=>{i(),K()}},[g,A,y]),e.useEffect(()=>{m&&h(!!d)},[d,h,m]),e.useEffect(()=>{},[U,f]);const de=()=>!g||H.current==="Enter";let X="menuitem";return g&&(X=b==="single"?"menuitemradio":"menuitemcheckbox"),s.jsxs("div",{className:Z(v(),{[v("blurActive")]:k,[v("selectionAlignedIcon")]:ue},r),role:X,"aria-checked":g?_:void 0,"aria-disabled":d||void 0,...C({tabIndex:B?0:-1,onKeyDown(i){const K=i.currentTarget,{key:V}=i;if(p?.(i),(V===" "||V==="Enter")&&!m){if(i.preventDefault(),d||i.repeat)return;const{view:Ue,...fe}=i;queueMicrotask(()=>{H.current=V,K.dispatchEvent(new window.MouseEvent("click",fe)),H.current=null})}},onClick(i){d||(c?.(i),g&&T(i,f),!m&&de()&&R?.events.emit("click"))},onFocus(i){M?.(i),N(!0)},...I}),ref:S,children:[g&&b==="single"&&s.jsx(Ae,{checked:_,className:v("selectionIcon")}),g&&b==="multiple"&&s.jsx(Ee,{checked:_,className:v("selectionIcon")}),z&&!g&&s.jsx("span",{"aria-hidden":!0,className:v("selectionIconPlaceholder")}),u&&!W&&s.jsx("span",{"aria-hidden":!0,className:v("iconPlaceholder")}),a,m&&s.jsx(w,{className:v("expandIcon"),"aria-hidden":!0})]})});var Ve=`.saltMenuPanel {
  background: var(--salt-container-primary-background);
  border: var(--salt-size-fixed-100) var(--salt-borderStyle-solid) var(--salt-selectable-borderColor-selected);
  overflow: hidden;
  overflow-y: auto;
  min-width: 10em;
  position: relative;
  z-index: var(--salt-zIndex-flyover);
  box-shadow: var(--salt-overlayable-shadow-popout);
  box-sizing: border-box;
  border-radius: var(--salt-palette-corner, 0);
}

.saltMenuPanel-container {
  display: flex;
  flex-direction: column;
  gap: var(--salt-spacing-fixed-100);
  max-height: inherit;
  min-height: inherit;
}

.saltMenuPanel:focus-visible {
  outline: none;
}
`;const qe=e.forwardRef(function(o,n){const{children:a,...r}=o,d=Q();return Y({testId:"salt-menu-panel",css:Ve,window:d}),s.jsx("div",{ref:n,...r,children:a})}),$e=te("saltMenuPanel"),ln=e.forwardRef(function(o,n){const{children:a,className:r,...d}=o,{Component:c}=ve(),{getItemProps:M,openState:p,getFloatingProps:f,refs:I,getPanelPosition:m,context:k,elementsRef:h,activeIndex:w,setFocusInside:F,isNested:C}=oe(),N=q(n,I?.setFloating),[P,y]=$(),u=We();return s.jsx(re.Provider,{value:{activeIndex:w,getItemProps:M,setFocusInside:F,hasSelectionIcon:P,registerPanelSelectionIcon:y},children:s.jsx(ie.Provider,{value:u,children:s.jsx(ze,{elementsRef:h,children:s.jsx(c,{open:p,role:"menu",...f(),...m(),className:Z($e(),r),focusManagerProps:k?{context:k,initialFocus:C?-1:0,returnFocus:!C,modal:!1}:void 0,tabIndex:-1,ref:N,...d,children:s.jsx(qe,{children:a})})})})})});export{on as M,ln as a,an as b,Be as c,Ge as d,We as e,le as f,ie as g,oe as u};
