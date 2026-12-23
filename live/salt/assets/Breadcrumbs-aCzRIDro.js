import{u as $}from"./SemanticIconProvider-Co3YmJPe.js";import{m as k}from"./makePrefixer-CBS7WdFM.js";import{r as u,j as c,c as N,u as z,a as L,d as Q}from"./index-DinP48vE.js";import{r as X}from"./renderProps-JItLlL_r.js";import{u as O}from"./useForkRef-BO3eHP28.js";import{B as Y}from"./Button-Bwz4E-OF.js";import{a as Z,u as ee}from"./useFloatingUI-Vfb-ydXl.js";import{o as re,s as te,f as ne,e as ae,u as se,c as oe,a as le}from"./floating-ui.react-Cfuja7BZ.js";import{O as ie}from"./OverflowMenu-BdfNg7Tp.js";const ce=k("saltBreadcrumb"),de=u.forwardRef(function({className:a,...l},m){return c.jsx("span",{ref:m,className:N(ce("label"),a),...l})}),R=u.createContext(void 0);function _(){return u.useContext(R)}const F=k("saltBreadcrumb"),ue=k("saltBreadcrumbs"),me=u.forwardRef(function(a,l){const{children:m,className:p,onClick:d,...g}=a,i=_();if(!i)throw new Error("BreadcrumbTrigger must be rendered inside Breadcrumb");const{current:h,href:x,onNavigate:r,placement:C,render:I,triggerRef:f}=i,b=O(l,f),v=C==="disclosure",B=N(v?ue("disclosureItem"):F("trigger"),p),o=x!==void 0,y=w=>{d?.(w),(v||!w.defaultPrevented)&&r?.()};return X("a",{"aria-current":h?"page":void 0,children:m,className:N(B,{[F("link")]:!v&&o,[F("current")]:h}),href:x,onClick:o?y:d,ref:b,render:o?I:void 0,...g})});var fe=`.saltBreadcrumb {
  align-items: center;
  display: inline-flex;
  flex: 0 1 auto;
  gap: var(--salt-spacing-100);
  list-style: none;
  min-width: 0;
}

.saltBreadcrumb-current,
.saltBreadcrumb-label,
.saltBreadcrumb-link,
.saltBreadcrumb-trigger {
  min-width: 0;
}

.saltBreadcrumb-trigger {
  align-items: center;
  color: var(--salt-content-primary-foreground);
  display: inline-flex;
  font-family: var(--salt-text-fontFamily);
  font-size: var(--salt-text-label-fontSize);
  font-weight: var(--salt-text-fontWeight);
  gap: var(--salt-spacing-50);
  letter-spacing: var(--salt-text-letterSpacing);
  line-height: var(--salt-text-label-lineHeight);
  max-width: 100%;
  text-decoration: var(--salt-typography-textDecoration-none);
}

.saltBreadcrumb-link:not(.saltBreadcrumb-current) {
  text-decoration: var(--salt-typography-textDecoration-underline);
}

.saltBreadcrumb-link:not(.saltBreadcrumb-current):hover {
  text-decoration: var(--salt-typography-textDecoration-none);
}

.saltBreadcrumb-link:not(.saltBreadcrumb-current):active {
  text-decoration: var(--salt-typography-textDecoration-underline);
}

.saltBreadcrumb-trigger:focus {
  outline: var(--salt-focused-outline);
  text-decoration: var(--salt-typography-textDecoration-none);
}

.saltBreadcrumb-current {
  cursor: var(--salt-cursor-text);
}

.saltBreadcrumb-separator {
  --saltIcon-color: var(--salt-content-secondary-foreground);
  --saltIcon-size: var(--salt-size-icon);

  flex: 0 0 auto;
}
`;const T=k("saltBreadcrumb"),be=k("saltBreadcrumbs");function ge(n){return typeof n=="string"&&n.trim()!==""||typeof n=="number"}function pe(n){const a=u.Children.toArray(n);return a.length===0||a.every(l=>typeof l=="string"&&l.trim()==="")}const ve=u.forwardRef(function(a,l){const{children:m,className:p,current:d,href:g,render:i,...h}=a,x=z();L({testId:"salt-breadcrumb",css:fe,window:x});const r=_(),C=r?.current??!!d,I=r?.onNavigate,f=r?.placement??"trail",b=r?.showSeparator??!1,v=r?.triggerRef,B=i??r?.render,{LevelSeparatorIcon:o}=$(),y=pe(m),w=ge(m)?m:void 0,j=y?null:w!==void 0?c.jsx(me,{children:c.jsx(de,{children:w})}):m,A={current:C,href:g,onNavigate:I,placement:f,render:B,showSeparator:b,triggerRef:v};return c.jsx("li",{ref:l,className:N(f==="disclosure"?be("disclosureListItem"):T(),p),...h,children:c.jsxs(R.Provider,{value:A,children:[j,f==="trail"&&b?c.jsx(o,{"aria-hidden":!0,className:T("separator")}):null]})})});var he=`.saltBreadcrumbs {
  display: block;
  margin-block: var(--salt-spacing-25);
}

.saltBreadcrumbs-ol {
  display: flex;
  align-items: center;
  flex-wrap: nowrap;
  gap: var(--salt-spacing-100);
  justify-content: flex-start;
  list-style: none;
  margin: 0;
  padding: 0;
}

.saltBreadcrumbs-ol-wrap {
  flex-wrap: wrap;
}

.saltBreadcrumbs-collapseItem {
  align-items: center;
  display: inline-flex;
  flex: 0 1 auto;
  gap: var(--salt-spacing-100);
  list-style: none;
  min-width: 0;
}

.saltBreadcrumbs-collapseButton[aria-expanded="true"] {
  --saltButton-background: var(--salt-actionable-subtle-background-active);
  --saltButton-background-hover: var(--salt-actionable-subtle-background-active);
  --saltButton-text-color: var(--salt-actionable-subtle-foreground-active);
  --saltButton-text-color-hover: var(--salt-actionable-subtle-foreground-active);
  --saltButton-borderColor: var(--salt-actionable-subtle-borderColor-active);
  --saltButton-borderColor-hover: var(--salt-actionable-subtle-borderColor-active);
  cursor: var(--salt-cursor-active);
}

.saltBreadcrumbs-disclosure {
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

.saltBreadcrumbs-disclosureList {
  list-style: none;
  margin: 0;
  padding: 0;
}

.saltBreadcrumbs-disclosureListItem {
  list-style: none;
  margin: 0;
  padding: 0;
}

.saltBreadcrumbs-disclosureItem {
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
  text-decoration: none;
  width: 100%;
}

.saltBreadcrumbs-disclosureItem:focus-visible {
  outline: var(--salt-focused-outline);
  outline-offset: calc(var(--salt-size-fixed-100) * -2);
}

.saltBreadcrumbs-disclosureItem:hover {
  outline: none;
}

.saltBreadcrumbs-disclosureItem:hover,
.saltBreadcrumbs-disclosureItem:focus-visible {
  background: var(--salt-selectable-background-hover);
}

.saltBreadcrumbs-disclosureItem:active {
  background: var(--salt-selectable-background-selected);
  box-shadow:
    0 calc(var(--salt-size-fixed-100) * -1) 0 0 var(--salt-selectable-borderColor-selected),
    0 var(--salt-size-fixed-100) 0 0 var(--salt-selectable-borderColor-selected);
}

.saltBreadcrumbs-disclosureItem[aria-disabled="true"],
.saltBreadcrumbs-disclosureItem[aria-disabled="true"]:active {
  opacity: 0.4;
  background: var(--salt-selectable-background);
  color: var(--salt-content-primary-foreground);
  cursor: var(--salt-cursor-disabled);
  box-shadow: none;
}
`;const S=k("saltBreadcrumbs");function xe({currentIndex:n,items:a,render:l}){var m,p;const[d,g]=u.useState(!1),i=z(),h=u.useRef(new Map),x=u.useRef(null),r=Q(),{Component:C}=Z(),I=u.useCallback(()=>{i?.requestAnimationFrame(()=>{var e;(e=x.current)===null||e===void 0||e.focus({preventScroll:!0})})},[i]),f=u.useCallback(()=>a.map((e,s)=>h.current.get(s)).filter(e=>e!==void 0),[a]),b=u.useCallback(e=>{const s=f(),t=e==="first"?s[0]:s[s.length-1];return t?.focus({preventScroll:!0}),t!==void 0},[f]),v=u.useCallback(e=>{var s;const t=f(),E=t.indexOf(i?.document.activeElement);if(E===-1)return b(e>0?"first":"last");const P=Math.min(Math.max(E+e,0),t.length-1);return(s=t[P])===null||s===void 0||s.focus({preventScroll:!0}),t[P]!==void 0},[b,f,i]),{context:B,elements:o,refs:y,strategy:w,x:j,y:A}=ee({open:d,onOpenChange(e,s,t){g(e),!e&&t==="escape-key"&&I()},placement:"bottom-start",middleware:[re(1),te({apply({availableHeight:e,elements:s}){Object.assign(s.floating.style,{maxHeight:`${e}px`})}}),ne(),ae({padding:8})]}),{getFloatingProps:H,getReferenceProps:K}=se([oe(B),le(B)]),U=O(x,y.setReference),V=e=>{if(d&&(e.key==="ArrowDown"||e.key==="ArrowRight")){e.preventDefault(),b("first");return}if(d&&(e.key==="ArrowUp"||e.key==="ArrowLeft")){e.preventDefault(),b("last");return}if(e.key==="Tab"&&d&&!e.shiftKey){b("first")&&e.preventDefault();return}},q=e=>{var s;const t=e.relatedTarget;t&&(!((s=o.floating)===null||s===void 0)&&s.contains(t))||g(!1)},G=e=>{if(e.key==="Tab"){const s=f(),t=s.indexOf(i?.document.activeElement);(e.shiftKey?t===0:t===s.length-1)&&(e.preventDefault(),g(!1),I());return}if(e.key==="ArrowDown"||e.key==="ArrowRight"){e.preventDefault(),v(1);return}if(e.key==="ArrowUp"||e.key==="ArrowLeft"){e.preventDefault(),v(-1);return}if(e.key==="Home"){e.preventDefault(),b("first");return}e.key==="End"&&(e.preventDefault(),b("last"))},J=e=>{var s;const t=e.relatedTarget;t&&(e.currentTarget.contains(t)||!((s=x.current)===null||s===void 0)&&s.contains(t))||g(!1)};return c.jsxs(c.Fragment,{children:[c.jsx(Y,{"aria-controls":r,"aria-expanded":d,"aria-label":"Additional breadcrumbs",appearance:"transparent",className:S("collapseButton"),ref:U,...K({onBlur:q,onKeyDown:V}),children:c.jsx(ie,{"aria-hidden":!0})}),c.jsx(C,{className:S("disclosure"),focusManagerProps:B?{closeOnFocusOut:!0,context:B,initialFocus:-1,modal:!1,returnFocus:!1}:void 0,height:(m=o.floating)===null||m===void 0?void 0:m.offsetHeight,left:j??0,open:d,position:w,ref:y.setFloating,top:A??0,width:(p=o.floating)===null||p===void 0?void 0:p.offsetWidth,...H({id:r,onBlur:J,onKeyDown:G}),children:c.jsx("ol",{"aria-label":"Hidden breadcrumb levels",className:S("disclosureList"),children:a.map((e,s)=>c.jsx(R.Provider,{value:{current:e.index===n,onNavigate:()=>g(!1),placement:"disclosure",render:l,showSeparator:!1,triggerRef:t=>{t?.tagName==="A"&&t.hasAttribute("href")?h.current.set(s,t):h.current.delete(s)}},children:e.element},e.key))})})]})}function Be(n){return u.isValidElement(n)&&n.type===u.Fragment}function M(n){const a=[];return u.Children.forEach(n,l=>{Be(l)?a.push(...M(l.props.children)):l!=null&&typeof l!="boolean"&&a.push(l)}),a}const D=k("saltBreadcrumbs"),W=k("saltBreadcrumb");function ye(n){return u.isValidElement(n)&&n.type===ve}function we(n){const a=n.findIndex(({props:l})=>l.current);return a===-1?Math.max(n.length-1,0):a}function Ie({currentIndex:n,items:a,itemsAfterCollapse:l,itemsBeforeCollapse:m}){const p=a.length,d=Math.max(l,p-n);if(m+d>=p)return;const g=m,i=p-d;return{hiddenItems:a.slice(g,i),visibleAfter:a.slice(i),visibleBefore:a.slice(0,g)}}function ke(n){return c.jsx(n,{"aria-hidden":!0,className:W("separator")})}const Ee=u.forwardRef(function(a,l){const{children:m,className:p,itemsAfterCollapse:d=1,itemsBeforeCollapse:g=1,maxItems:i,render:h,wrap:x=!1,...r}=a,C=z(),{LevelSeparatorIcon:I}=$();L({testId:"salt-breadcrumbs",css:he,window:C});const f=M(m).filter(ye).map((o,y)=>({element:o,index:y,key:o.key??y,props:o.props})),b=we(f),v=!x&&i!==void 0&&f.length>i?Ie({currentIndex:b,items:f,itemsAfterCollapse:d,itemsBeforeCollapse:g}):void 0,B=v?[...v.visibleBefore.map(o=>({item:o,type:"breadcrumb"})),{hiddenItems:v.hiddenItems,type:"collapse"},...v.visibleAfter.map(o=>({item:o,type:"breadcrumb"}))]:f.map(o=>({item:o,type:"breadcrumb"}));return c.jsx("nav",{ref:l,className:N(D(),p),...r,children:c.jsx("ol",{className:N(D("ol"),{[D("ol-wrap")]:x}),children:B.map((o,y)=>{const w=y<B.length-1;return o.type==="collapse"?c.jsxs("li",{className:N(W(),D("collapseItem")),children:[c.jsx(xe,{currentIndex:b,items:o.hiddenItems,render:h}),w?ke(I):null]},"breadcrumbs-collapse"):c.jsx(R.Provider,{value:{current:o.item.index===b,placement:"trail",render:h,showSeparator:w},children:o.item.element},o.item.key)})})})});export{Ee as B,ve as a,me as b,de as c};
