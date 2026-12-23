import{m as p}from"./makePrefixer-CBS7WdFM.js";import{r as t,u as P,a as h,j as g,c as w}from"./index-DinP48vE.js";import{u as z}from"./useAriaAnnouncer-CsAr6vq1.js";import{u as j}from"./useControlled-C4ZDwDBQ.js";const k=t.createContext({page:0,count:0,onPageChange:()=>{}}),S=()=>t.useContext(k);var I=`.saltPageButton {
  min-width: var(--salt-size-base);
  font-weight: var(--salt-text-fontWeight);
  height: var(--salt-size-base);
  color: var(--salt-content-primary-foreground);
  background: var(--salt-selectable-background);
  appearance: none;
  box-sizing: border-box;
  padding: 0 var(--salt-spacing-100);
  border: none;
  font-size: var(--salt-text-fontSize);
  font-family: var(--salt-text-fontFamily);
  line-height: var(--salt-text-lineHeight);
  letter-spacing: var(--salt-text-letterSpacing);
  cursor: var(--salt-cursor-hover);
  border-radius: var(--salt-palette-corner-weak);
}

.saltPageButton:hover,
.saltPageButton:focus-visible {
  background: var(--salt-selectable-background-hover);
}

.saltPageButton:active {
  background: var(--salt-selectable-background-selected);
}

.saltPageButton:focus-visible {
  outline: var(--salt-focused-outline);
  position: relative;
  z-index: var(--salt-zIndex-default);
}

.saltPageButton:disabled {
  color: var(--salt-content-secondary-foreground);
  background: var(--salt-selectable-background);
  cursor: var(--salt-cursor-readonly);
}

.saltPageButton[aria-current="page"] {
  border: var(--salt-size-fixed-100) var(--salt-borderStyle-solid) var(--salt-selectable-borderColor-selected);
  background: var(--salt-selectable-background-selected);
}

.saltPageButton-fixed {
  padding: 0;
}
`;const d=p("saltPageButton"),F=t.forwardRef(function({page:n,selected:a,disabled:s},r){const l=P();h({testId:"salt-page-button",css:I,window:l});const{count:e,onPageChange:i}=S(),c=u=>{i(u,n)};return g.jsx("button",{"aria-label":`Page ${n} of ${e}`,"aria-current":a?"page":void 0,className:w(d(),{[d("selected")]:a,[d("fixed")]:n<100}),onClick:c,disabled:s,ref:r,type:"button",children:n})});var N=`.saltPagination {
  display: flex;
  flex-direction: row;
  align-items: center;
}
`;const R=p("saltPagination"),{Provider:W}=k,H=t.forwardRef(function({className:n,count:a,children:s,defaultPage:r=1,page:l,onPageChange:e,...i},c){const u=P();h({testId:"salt-pagination",css:N,window:u});const[o,B]=j({controlled:l,default:r,name:"Pagination",state:"page"}),v=t.useCallback((y,m)=>{B(m),e?.(y,m)},[e]),C=t.useMemo(()=>({page:o,count:a,onPageChange:v}),[o,a,v]),{announce:b}=z(),x=t.useRef(!1);return t.useEffect(()=>{x.current?b(`Page ${o}`):x.current=!0},[b,o]),a<2?null:g.jsx(W,{value:C,children:g.jsx("nav",{className:w(R(),n),ref:c,...i,children:s})})});export{H as P,F as a,S as u};
