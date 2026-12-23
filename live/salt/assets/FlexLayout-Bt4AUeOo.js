import{r as B,u as S,a as W,i as z,j as A,c as D}from"./index-DinP48vE.js";import{m as E}from"./makePrefixer-CBS7WdFM.js";import{r as o}from"./useResponsiveProp-BkqFNZHG.js";import{p as s}from"./parseSpacing-lx2DkCPf.js";var I=`/* Default variables applied to the root element */
.saltFlexLayout {
  --flexLayout-layout-display: flex;
  --flexLayout-direction: row;
  --flexLayout-wrap: nowrap;
  --flexLayout-justify: flex-start;
  --flexLayout-align: stretch;
  --flexLayout-separator: var(--salt-size-fixed-100);
}

/* Style applied to the root element */
.saltFlexLayout {
  gap: var(--flexLayout-gap);
  margin: var(--flexLayout-margin);
  padding: var(--flexLayout-padding);
  display: var(--flexLayout-layout-display);
  flex-direction: var(--flexLayout-direction);
  flex-wrap: var(--flexLayout-wrap);
  justify-content: var(--flexLayout-justify);
  align-items: var(--flexLayout-align);
  box-sizing: border-box;
}

.saltFlexLayout-separator {
  gap: calc(var(--flexLayout-gap) * 2);
}

.saltFlexLayout-separator > * {
  position: relative;
}
.saltFlexLayout-separator > *:not(:last-child)::after {
  position: absolute;
  display: block;
  content: "";
  background-color: var(--salt-separable-secondary-borderColor);
}

/* Row separator */

.saltFlexLayout-separator-row > *:not(:last-child)::after {
  height: 100%;
}

.saltFlexLayout-separator-row > *:not(:last-child)::after {
  width: var(--flexLayout-separator);
  top: 0;
}
.saltFlexLayout-separator-row-start > *:not(:last-child)::after {
  right: 0;
}
.saltFlexLayout-separator-row-center > *:not(:last-child)::after {
  right: calc(var(--flexLayout-gap) * -1);
}
.saltFlexLayout-separator-row-end > *:not(:last-child)::after {
  right: calc(var(--flexLayout-gap) * -2);
}

/* Column separator */
.saltFlexLayout-separator-column > *:not(:last-child)::after {
  width: 100%;
}

.saltFlexLayout-separator-column > *:not(:last-child)::after {
  height: var(--flexLayout-separator);
  left: 0;
  width: 100%;
}
.saltFlexLayout-separator-column-start > *:not(:last-child)::after {
  bottom: 0;
}
.saltFlexLayout-separator-column-center > *:not(:last-child)::after {
  bottom: calc(var(--flexLayout-gap) * -1);
}
.saltFlexLayout-separator-column-end > *:not(:last-child)::after {
  bottom: calc(var(--flexLayout-gap) * -2);
}
`;const r=E("saltFlexLayout");function u(a){return a==="start"||a==="end"?`flex-${a}`:a}const V=B.forwardRef(function({as:f,align:x,children:p,className:c,direction:y="row",gap:d=3,margin:L=0,padding:m=0,justify:g,separators:i,style:h,wrap:e=!1,...v},w){const F=S();W({testId:"salt-flex-layout",css:I,window:F});const b=f||"div",n=i===!0?"center":i,{matchedBreakpoints:t}=z(),j=o(d,t),k=o(L,t),C=o(m,t),l=o(y,t),R=o(e,t),$={...h,"--flexLayout-align":u(x),"--flexLayout-direction":l,"--flexLayout-gap":s(j),"--flexLayout-margin":s(k),"--flexLayout-padding":s(C),"--flexLayout-justify":u(g),"--flexLayout-wrap":R?"wrap":"nowrap"};return A.jsx(b,{className:D(r(),{[r("separator")]:n&&!e,[r(`separator-${l??"row"}-${n??"center"}`)]:n&&!e,[r(`separator-${l??"row"}`)]:n&&!e},c),ref:w,style:$,...v,children:p})});export{V as F};
