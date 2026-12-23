import{m as P}from"./makePrefixer-CBS7WdFM.js";import{u as _}from"./useControlled-C4ZDwDBQ.js";import{b as F,r as u,d as L,u as j,a as N,j as n,c as w,e as S}from"./index-DinP48vE.js";import{u as T}from"./SemanticIconProvider-Co3YmJPe.js";import{S as q}from"./StatusIndicator-Bl2Ot79r.js";var D=`.saltAccordion {
  border-top: var(--salt-size-fixed-100) var(--salt-borderStyle-solid) var(--salt-separable-tertiary-borderColor);
}

.saltAccordion-error {
  border-top-color: var(--salt-status-error-borderColor);
}

.saltAccordion-warning {
  border-top-color: var(--salt-status-warning-borderColor);
}

.saltAccordion-success {
  border-top-color: var(--salt-status-success-borderColor);
}

.saltAccordion-disabled {
  border-top-color: var(--salt-separable-tertiary-borderColor);
}
`;const z=F("AccordionContext",{value:"",expanded:!1,toggle:()=>{},disabled:!1,indicatorSide:"left",headerId:"",setHeaderId:()=>{},panelId:"",setPanelId:()=>{}});function E(){return u.useContext(z)}const y=P("saltAccordion"),V=u.forwardRef(function(t,s){const{className:p,defaultExpanded:v,expanded:a,disabled:o,indicatorSide:g="left",id:b,onToggle:e,status:r,value:i,...d}=t,x=L(b),[I,h]=u.useState(`${x}-header`),[c,H]=u.useState(`${x}-panel`),C=j();N({testId:"salt-accordion",css:D,window:C});const[m,W]=_({controlled:a,default:!!v,name:"Accordion",state:"expanded"}),B=R=>{W($=>!$),e?.(R)};return n.jsx(z.Provider,{value:{value:i,toggle:B,expanded:m,indicatorSide:g,disabled:!!o,headerId:I,setHeaderId:h,panelId:c,setPanelId:H,status:r},children:n.jsx("div",{ref:s,className:w(y(),{[y(r??"")]:r,[y("disabled")]:o},p),...d})})});var G=`.saltAccordionHeader {
  display: flex;
  gap: var(--salt-spacing-100);
  padding: var(--salt-spacing-50) var(--salt-spacing-100);
  border: 0;
  width: 100%;
  min-height: calc(var(--salt-size-base) + var(--salt-spacing-100));
  background: transparent;
  font-size: var(--salt-text-fontSize);
  line-height: var(--salt-text-lineHeight);
  font-family: var(--salt-text-fontFamily);
  color: var(--salt-content-primary-foreground);
  font-weight: var(--salt-text-fontWeight-bolder);
  letter-spacing: var(--salt-text-letterSpacing);
  text-align: left;
  cursor: var(--salt-cursor-hover);
  box-sizing: border-box;
  -webkit-tap-highlight-color: transparent;
}

.saltAccordionHeader:focus-visible {
  outline: var(--salt-focused-outline);
  outline-offset: calc(-1 * var(--salt-focused-outlineWidth));
}

.saltAccordionHeader-content {
  padding: var(--salt-spacing-75) 0;
  width: 100%;
  box-sizing: border-box;
}

.saltAccordionHeader .saltAccordionHeader-icon {
  height: var(--salt-size-base);
}

.saltAccordionHeader-error {
  background: var(--salt-status-error-background);
}

.saltAccordionHeader-error:focus-visible {
  outline-color: var(--salt-status-error-borderColor);
}

.saltAccordionHeader-warning {
  background: var(--salt-status-warning-background);
}

.saltAccordionHeader-warning:focus-visible {
  outline-color: var(--salt-status-warning-borderColor);
}

.saltAccordionHeader-success {
  background: var(--salt-status-success-background);
}

.saltAccordionHeader-success:focus-visible {
  outline-color: var(--salt-status-success-borderColor);
}

.saltAccordionHeader .saltAccordionHeader-statusIndicator {
  height: var(--salt-size-base);
  margin-left: auto;
}

.saltAccordionHeader:disabled {
  background: transparent;
  opacity: 0.4;
  color: var(--salt-content-primary-foreground);
  cursor: var(--salt-cursor-disabled);
}
`;const l=P("saltAccordionHeader");function k({expanded:f}){const{CollapseIcon:t,ExpandIcon:s}=T();return f?n.jsx(t,{"aria-hidden":!0,className:l("icon")}):n.jsx(s,{"aria-hidden":!0,className:l("icon")})}const X=u.forwardRef(function(t,s){const{children:p,className:v,onClick:a,id:o,...g}=t,{value:b,expanded:e,toggle:r,indicatorSide:i,disabled:d,headerId:x,panelId:I,setHeaderId:h,status:c}=E(),H=j();N({testId:"salt-accordion-header",css:G,window:H});const C=m=>{r(m),a?.(m)};return S(()=>{o&&h(o)},[o,h]),n.jsxs("button",{ref:s,className:w(l(),{[l(c??"")]:c},v),disabled:d,onClick:C,"aria-expanded":e,id:x,"aria-controls":I,value:b,type:"button",...g,children:[i==="left"&&n.jsx(k,{expanded:e}),n.jsx("span",{className:l("content"),children:p}),c&&!d&&n.jsx(q,{className:l("statusIndicator"),status:c}),i==="right"&&n.jsx(k,{expanded:e})]})});var J=`.saltAccordionPanel {
  display: grid;
  transition:
    grid-template-rows var(--salt-duration-perceptible) ease-in-out,
    opacity var(--salt-duration-perceptible) ease-in-out,
    visibility var(--salt-duration-perceptible) ease-in-out;
}

.saltAccordionPanel[aria-hidden="true"] {
  grid-template-rows: 0fr;
  opacity: 0;
  visibility: hidden;
}

.saltAccordionPanel {
  grid-template-rows: 1fr;
  opacity: 1;
  visibility: visible;
}

.saltAccordionPanel-inner {
  overflow: hidden;
}

.saltAccordionPanel-content {
  padding-left: var(--salt-spacing-100);
  padding-right: var(--salt-spacing-100);
  padding-top: var(--salt-spacing-100);
  padding-bottom: var(--salt-spacing-150);
}

.saltAccordionPanel-indentedContent {
  padding-left: calc(var(--salt-spacing-200) + var(--salt-size-icon));
}

@media (prefers-reduced-motion: reduce) {
  .saltAccordionPanel {
    transition: none;
  }
}
`;const A=P("saltAccordionPanel"),Y=u.forwardRef(function(t,s){const{children:p,className:v,id:a,...o}=t,g=j();N({testId:"salt-accordion-panel",css:J,window:g});const{headerId:b,panelId:e,setPanelId:r,expanded:i,indicatorSide:d}=E();return S(()=>{a&&r(a)},[a,r]),n.jsx("div",{ref:s,className:w(A(),v),role:"region",id:e,"aria-labelledby":b,"aria-hidden":i?void 0:"true",hidden:!i,...o,children:n.jsx("div",{className:A("inner"),children:n.jsx("div",{className:w(A("content"),{[A("indentedContent")]:d==="left"}),children:p})})})});export{V as A,X as a,Y as b};
