import{u as K}from"./useControlled-C4ZDwDBQ.js";import{b as W,r as g,j as x,u as E,a as L,c as y,d as z,e as _,g as $}from"./index-DinP48vE.js";import{A as J,u as Q,c as X,a as Y,o as Z,f as ee,e as ne,l as te}from"./floating-ui.react-Cfuja7BZ.js";import{m as A}from"./makePrefixer-CBS7WdFM.js";import{r as ae}from"./renderProps-JItLlL_r.js";import{a as oe,u as re}from"./useFloatingUI-Vfb-ydXl.js";import{u as N}from"./useForkRef-BO3eHP28.js";import{N as se}from"./NavigationItem-CornfrEe.js";import{g as ie}from"./getRefFromChildren-Cxrm5skR.js";import{m as le}from"./mergeProps-ZdUXMNRJ.js";import{M as ue}from"./lib-CddjOCgY.js";const G=W("MegaMenuContext",void 0),H="[data-mega-menu-column]",k="[data-mega-menu-actions]",O='a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',ce='input, textarea, select, [contenteditable], [role="combobox"], [role="listbox"], [role="slider"], [role="spinbutton"], [role="textbox"]',ge='[aria-hidden="true"], [inert], [data-floating-ui-focus-guard]';function I(n){return Array.from(n.querySelectorAll(O)).filter(a=>!a.closest(ge))}function R(n){return n?I(n)[0]??null:null}function de(n){return{columns:Array.from(n.querySelectorAll(H)).filter(a=>I(a).length>0),actions:Array.from(n.querySelectorAll(k)).filter(a=>I(a).length>0)}}function S(n){var a;const o=n.elements.reference;(a=R(o)??o)===null||a===void 0||a.focus()}function P(n){const a=n.elements.reference,o=R(a)??a,e=o?.closest("li"),t=e?.nextElementSibling instanceof HTMLElement?R(e.nextElementSibling):null;return t?(n.onOpenChange(!1),t.focus(),!0):!1}function fe(n){if(n.length<2)return!1;const a=n[0].getBoundingClientRect();return n[1].getBoundingClientRect().top>=a.bottom-1}function me(n,a,o,e){const t=I(o),r=t.indexOf(a);if(r===-1)return!1;switch(n){case"ArrowDown":case"ArrowRight":return r<t.length-1&&t[r+1].focus(),!0;case"ArrowUp":case"ArrowLeft":return r>0?t[r-1].focus():S(e),!0;case"Home":var s;return(s=t[0])===null||s===void 0||s.focus(),!0;case"End":var l;return(l=t[t.length-1])===null||l===void 0||l.focus(),!0;default:return!1}}function pe(n,a,o,e){const{columns:t,actions:r}=de(o);if(fe(t))return me(n,a,o,e);const s=a.closest(H),l=a.closest(k);if(s){const c=t.indexOf(s),p=I(s),h=p.indexOf(a);switch(n){case"ArrowDown":if(h<p.length-1)p[h+1].focus();else if(c<t.length-1){var i;(i=R(t[c+1]))===null||i===void 0||i.focus()}else if(r.length>0){var d;(d=R(r[0]))===null||d===void 0||d.focus()}else P(e);return!0;case"ArrowUp":return h>0?p[h-1].focus():S(e),!0;case"ArrowRight":if(c<t.length-1){var v;return(v=R(t[c+1]))===null||v===void 0||v.focus(),!0}return h===p.length-1&&P(e)||S(e),!0;case"ArrowLeft":if(c>0){var M;(M=R(t[c-1]))===null||M===void 0||M.focus()}else S(e);return!0;case"Home":var f;return(f=p[0])===null||f===void 0||f.focus(),!0;case"End":var w;return(w=p[p.length-1])===null||w===void 0||w.focus(),!0;default:return!1}}if(l){const c=I(l),p=c.indexOf(a);switch(n){case"ArrowRight":return p<c.length-1?c[p+1].focus():P(e)||S(e),!0;case"ArrowLeft":return p>0?c[p-1].focus():a===R(o)&&S(e),!0;case"ArrowUp":if(t.length>0){var m;const h=I(t[t.length-1]);(m=h[h.length-1])===null||m===void 0||m.focus()}else S(e);return!0;case"ArrowDown":return p===c.length-1&&P(e),!0;case"Home":var u;return(u=c[0])===null||u===void 0||u.focus(),!0;case"End":var b;return(b=c[c.length-1])===null||b===void 0||b.focus(),!0;default:return!1}}return!1}function ve(n,a){var o;const e=n.elements.reference,t=R(e)??e,r=t==null||(o=t.closest("li"))===null||o===void 0?void 0:o.nextElementSibling,s=r instanceof HTMLElement?R(r):null;if(s)return s;const l=I(a.ownerDocument.documentElement).filter(d=>!a.contains(d)),i=t?l.indexOf(t):-1;return i>=0?l[i+1]:void 0}function Me(n,a={}){const{enabled:o=!0}=a,{open:e,onOpenChange:t}=n;return g.useMemo(()=>o?{floating:{onKeyDown(r){if(!e)return;const s=r.currentTarget,l=r.target,{key:i}=r,d=i==="ArrowUp"||i==="ArrowDown"||i==="ArrowLeft"||i==="ArrowRight"||i==="Home"||i==="End";if(d&&l.closest(ce))return;const v=l.closest(O);if(i==="Tab"){const m=I(s),u=v?m.indexOf(v):-1;if(u===-1)return;if(r.preventDefault(),r.shiftKey)if(u===0)S(n);else{var M;(M=m[u-1])===null||M===void 0||M.focus()}else if(u===m.length-1){var f;(f=ve(n,s))===null||f===void 0||f.focus(),t(!1)}else{var w;(w=m[u+1])===null||w===void 0||w.focus()}return}!v||!d||pe(i,v,s,n)&&r.preventDefault()}}}:{},[o,e,n,t])}function T(n,a=0){const o=R(n);if(o){o.focus();return}const e=n.ownerDocument.defaultView;a<3&&e&&e.requestAnimationFrame(()=>T(n,a+1))}function rn({children:n,open:a,defaultOpen:o=!1,onOpenChange:e,placement:t="bottom"}){const[r,s]=K({controlled:a,default:o,name:"MegaMenu",state:"open"}),[l,i]=g.useState(null),[d,v]=g.useState(null),M=g.useRef(!1),[f,w]=g.useState(),m=g.useCallback(C=>{C||(M.current=!1),s(C),e?.(C)},[e]),u=J({open:r,onOpenChange:m,elements:{reference:l,floating:d}}),b=Me(u),{getReferenceProps:c,getFloatingProps:p}=Q([X(u),Y(u),b]),h=g.useMemo(()=>({openState:r,floatingRootContext:u,placement:t,getFloatingProps:p,getReferenceProps:c,setFloating:v,setReference:i,setOpen:m,focusFirstItemOnOpenRef:M,panelId:f,setPanelId:w}),[r,u,t,p,c,m,f]);return x.jsx(G.Provider,{value:h,children:n})}var he=`.saltMegaMenuContent {
  display: flex;
  flex-direction: column;
  gap: var(--salt-spacing-300);
  padding: var(--salt-spacing-300);
  min-width: 0;
  flex: 0 1 auto;
  max-inline-size: var(--saltMegaMenuPanel-availableWidth);
  box-sizing: border-box;
}
`;const we=A("saltMegaMenuContent"),sn=g.forwardRef(function({children:a,className:o,...e},t){const r=E();return L({testId:"salt-mega-menu-content",css:he,window:r}),x.jsx("div",{className:y(we(),o),ref:t,...e,children:a})});var xe=`.saltMegaMenuGroup {
  display: flex;
  flex-direction: column;
}
`;const B=W("MegaMenuGroupContext",{headingId:void 0,setHeadingId:()=>{}});function U(){return g.useContext(B)}const be=A("saltMegaMenuGroup"),ln=g.forwardRef(function({children:a,className:o,...e},t){const r=E();L({testId:"salt-mega-menu-group",css:xe,window:r});const[s,l]=g.useState(void 0),i=g.useMemo(()=>({headingId:s,setHeadingId:l}),[s]);return x.jsx(B.Provider,{value:i,children:x.jsx("div",{"data-mega-menu-column":"",className:y(be(),o),ref:t,...e,children:a})})});var Re=`.saltMegaMenuGroupHeading {
  display: flex;
  align-items: center;
  margin: 0 0 var(--salt-spacing-50);
  padding: var(--salt-spacing-50) var(--salt-spacing-100);
  border-bottom: var(--salt-size-fixed-100) var(--salt-borderStyle-solid) var(--salt-separable-tertiary-borderColor);
  min-height: var(--salt-size-base);
  font-family: var(--salt-text-fontFamily);
  font-size: var(--salt-text-label-fontSize);
  font-weight: var(--salt-text-fontWeight-bolder);
  line-height: var(--salt-text-label-lineHeight);
  letter-spacing: var(--salt-text-letterSpacing);
  color: var(--salt-content-secondary-foreground);
}
`;const Ie=A("saltMegaMenuGroupHeading"),un=g.forwardRef(function({children:a,className:o,id:e,as:t="h3",...r},s){const l=E();L({testId:"salt-mega-menu-group-heading",css:Re,window:l});const i=z(e),{setHeadingId:d}=U();return _(()=>(d(i),()=>d(void 0)),[i,d]),x.jsx(t,{className:y(Ie(),o),ref:s,...r,id:i,children:a})});var Se=`.saltMegaMenuGroups {
  align-self: start;
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(0, var(--saltMegaMenuGroups-columnWidth, 12rem)));
  gap: var(--salt-spacing-300);
  min-width: 0;
  max-inline-size: var(--saltMegaMenuPanel-availableWidth);
}
`;const ye=A("saltMegaMenuGroups"),cn=g.forwardRef(function({children:a,className:o,...e},t){const r=E();return L({testId:"salt-mega-menu-groups",css:Se,window:r}),x.jsx("div",{className:y(ye(),o),ref:t,...e,children:a})});var Ce=`.saltMegaMenuList {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  gap: var(--salt-spacing-fixed-100);
  flex-direction: column;
}
`;const Ee=A("saltMegaMenuList"),gn=g.forwardRef(function({as:a,children:o,className:e,"aria-labelledby":t,...r},s){const l=E();L({testId:"salt-mega-menu-list",css:Ce,window:l});const{headingId:i}=U();return x.jsx(a||"ul",{ref:s,className:y(Ee(),e),"aria-labelledby":y(i,t)||void 0,...r,children:o})});var Le=`.saltMegaMenuListItem {
  list-style: none;
  display: flex;
  flex-direction: column;
}

.saltMegaMenuListItem-wrapper {
  display: flex;
  padding: var(--salt-spacing-50) var(--salt-spacing-100);
  align-items: flex-start;
  color: var(--salt-content-primary-foreground);
  background: var(--salt-selectable-background);
  cursor: var(--salt-cursor-hover);
  min-height: calc(var(--salt-size-base) + var(--salt-spacing-100));
  box-sizing: border-box;
  gap: var(--salt-spacing-100);
  position: relative;
  border-radius: var(--salt-palette-corner-weak, 0);
  text-decoration: none;
  border: none;
  font: inherit;
  text-align: start;
}

.saltMegaMenuListItem-wrapper > .saltIcon {
  display: flex;
  height: var(--salt-size-base);
  align-items: center;
}

.saltMegaMenuListItem-content {
  flex: 1 0;
  margin: var(--salt-spacing-75) 0;
  font-family: var(--salt-text-fontFamily);
  font-size: var(--salt-text-fontSize);
  font-weight: var(--salt-text-fontWeight);
  line-height: var(--salt-text-lineHeight);
  letter-spacing: var(--salt-text-letterSpacing);
}

.saltMegaMenuListItem-wrapper:focus-visible {
  outline: var(--salt-focused-outline);
  outline-offset: calc(var(--salt-size-fixed-100) * -2);
}

.saltMegaMenuListItem-wrapper:hover:not(:focus-visible, :active) {
  outline: none;
  background: var(--salt-overlayable-background-hover);
}

.saltMegaMenuListItem-wrapper:active {
  background: var(--salt-navigable-accent-background-active);
}

.saltMegaMenuListItem-wrapper:active::before {
  content: "";
  position: absolute;
  inset: 0;
  box-sizing: border-box;
  border-radius: inherit;
  border: var(--salt-size-fixed-100) var(--salt-borderStyle-solid) var(--salt-navigable-accent-borderColor-active);
  pointer-events: none;
}
`;function D(){const n=g.useContext(G);if(n===void 0)throw new Error("useMegaMenu must be used within a MegaMenu");return n}const j=A("saltMegaMenuListItem");function Ae(n){return ae("a",n)}const dn=g.forwardRef(function({children:a,className:o,onClick:e,render:t,href:r,current:s,...l},i){const d=E(),v=D();L({testId:"salt-mega-menu-list-item",css:Le,window:d});const M=f=>{e?.(f),v.setOpen(!1)};return x.jsx("li",{ref:i,className:y(j(),o),...l,children:x.jsx(Ae,{className:j("wrapper"),href:r,onClick:M,"aria-current":s?"page":void 0,render:t,children:g.Children.map(a,f=>typeof f=="string"||typeof f=="number"?x.jsx("span",{className:j("content"),children:f}):f)})})});var Pe=`.saltMegaMenuPanel {
  /* Single horizontal row: optional side content, the center navigation area,
     optional side content. Position is derived from source order alone, so
     authors need no wrapper scaffolding. */
  --saltMegaMenuPanel-availableWidth: calc(100vw - var(--salt-spacing-600));
  display: flex;
  align-items: stretch;
  inline-size: var(--saltMegaMenuPanel-inlineSize, fit-content);
  max-inline-size: var(--saltMegaMenuPanel-maxInlineSize, var(--saltMegaMenuPanel-availableWidth));
  max-block-size: 90vh;
  overflow-x: hidden;
  overflow-y: auto;
  box-sizing: border-box;
  border-radius: var(--salt-palette-corner, 0);
  border: var(--salt-size-fixed-100) var(--salt-borderStyle-solid) var(--salt-container-bold-borderColor);
  background: var(--salt-container-primary-background);
  box-shadow: var(--salt-overlayable-shadow-modal);
}
`;function je(n){const a=$(),[o,e]=g.useState(0);return _(()=>{if(!n?.parentNode)return;const t=n.ownerDocument.createElement("div");t.style.cssText="position:absolute;visibility:hidden;pointer-events:none;width:var(--saltMegaMenuPanel-pageMargin, var(--salt-layout-page-margin));",n.insertAdjacentElement("afterend",t);const r=t.getBoundingClientRect().width;t.remove(),e(s=>s===r?s:r)},[n,a]),o}const Ne=A("saltMegaMenuPanel"),fn=g.forwardRef(function({children:a,className:o,id:e,...t},r){const s=E();L({testId:"salt-mega-menu-panel",css:Pe,window:s});const{Component:l}=oe(),{openState:i,floatingRootContext:d,placement:v,getFloatingProps:M,setFloating:f,focusFirstItemOnOpenRef:w,setPanelId:m}=D(),u=z(e);_(()=>{u&&m(u)},[u,m]);const{domReference:b}=d.elements,c=b instanceof HTMLElement?b:null,p=je(c),h=re({rootContext:d,open:i,placement:v,middleware:[Z(1),ee({padding:p}),ne({padding:p,limiter:te()})]}),C=d.elements.floating,{isPositioned:F}=h;g.useEffect(()=>{w.current&&F&&C&&(T(C),w.current=!1)},[w,F,C]);const V=M(t),q=N(f,r);return x.jsx(l,{open:i,position:h.strategy,top:h.y??0,left:h.x??0,focusManagerProps:{context:h.context,modal:!1,initialFocus:-1,returnFocus:!0,closeOnFocusOut:!1,guards:!1},className:y(Ne(),o),id:u,role:"region",...V,ref:q,children:a})});function _e(n,a){const o=n.closest("li");if(!o)return null;const e=a==="next"?o.nextElementSibling:o.previousElementSibling;return e instanceof HTMLElement?e.querySelector(O):null}const mn=g.forwardRef(function(a,o){const{children:e}=a,{getReferenceProps:t,setReference:r,setOpen:s,openState:l,focusFirstItemOnOpenRef:i,floatingRootContext:d,panelId:v}=D(),M=g.useCallback(m=>{const{key:u,shiftKey:b}=m;if(u==="ArrowRight"||u==="ArrowLeft"){m.preventDefault();const c=_e(m.currentTarget,u==="ArrowRight"?"next":"previous");c&&(l&&s(!1),i.current=!1,c.focus());return}if(l&&(u==="ArrowDown"||u==="Tab"&&!b)){m.preventDefault();const c=d.elements.floating;c&&T(c);return}if(l&&u==="Tab"&&b){i.current=!1,s(!1);return}if(!l&&u==="ArrowDown"){m.preventDefault(),i.current=!0,s(!0);return}},[l,s,d.elements.floating]),f=N(ie(e),r),w=N(f,o);return!e||!g.isValidElement(e)?x.jsx(x.Fragment,{children:e}):g.cloneElement(e,{...le(t({...e.type===se||e.props.expanded!==void 0?{expanded:l}:{"aria-expanded":l},...l?{"aria-controls":v}:null,onKeyDown:M}),e.props),ref:w})}),Oe="_navList_1pmj0_1",Te="_fullWidthPanel_1pmj0_7",De="_edgeToEdgeWrapper_1pmj0_17",Fe="_edgeToEdgePanel_1pmj0_24",We="_menuItemAdornment_1pmj0_44",ze="_menuItemFullWidth_1pmj0_51",Ge="_smallViewportContainer_1pmj0_55",He="_customRegionNoContainerPadding_1pmj0_72",ke="_customRegionRightDescription_1pmj0_76",Be="_customRegionImage_1pmj0_80",Ue="_customRegionSide_1pmj0_88",Ve="_customRegionSideContent_1pmj0_93",qe="_customRegionSideSection_1pmj0_99",Ke="_customRegionSideImage_1pmj0_103",pn={navList:Oe,fullWidthPanel:Te,edgeToEdgeWrapper:De,edgeToEdgePanel:Fe,menuItemAdornment:We,menuItemFullWidth:ze,smallViewportContainer:Ge,customRegionNoContainerPadding:He,customRegionRightDescription:ke,customRegionImage:Be,customRegionSide:Ue,customRegionSideContent:Ve,customRegionSideSection:qe,customRegionSideImage:Ke};function vn({children:n}){return x.jsx(ue,{children:n})}export{vn as M,rn as a,mn as b,fn as c,sn as d,cn as e,ln as f,un as g,gn as h,dn as i,pn as s};
