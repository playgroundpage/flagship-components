import{r as S,u as E,a as I,i as N,j as P,c as V}from"./index-DinP48vE.js";import{p as o}from"./parseSpacing-lx2DkCPf.js";import{m as W}from"./makePrefixer-CBS7WdFM.js";import{r as t}from"./useResponsiveProp-BkqFNZHG.js";var M=`/* Style applied to the root element */
.saltGridLayout {
  display: grid;
  column-gap: var(--gridLayout-columnGap);
  row-gap: var(--gridLayout-rowGap);
  grid-template-columns: var(--gridLayout-columns);
  grid-template-rows: var(--gridLayout-rows);
  margin: var(--gridLayout-margin);
  padding: var(--gridLayout-padding);
  grid-auto-columns: auto;
  grid-auto-rows: auto;
}

.saltGridLayout-area {
  grid-template: var(--gridLayout-gridTemplate);
  grid-template-columns: var(--gridLayout-areaColumns, min-content 1fr min-content);
  grid-template-rows: var(--gridLayout-areaRows, min-content 1fr min-content);
}
`;const T=W("saltGridLayout");function i(a){return a===void 0||typeof a=="string"?a:`repeat(${a}, 1fr)`}const z=S.forwardRef(function({as:s,children:e,className:d,columns:u=12,rows:g=1,gap:m=3,margin:p=0,padding:c=0,columnGap:l,rowGap:y,style:L,...w},f){const G=E();I({testId:"salt-grid-layout",css:M,window:G});const v=s||"div",{matchedBreakpoints:r}=N(),x=t(u,r),C=t(g,r),n=t(m,r),R=t(l,r),j=t(y,r),h=t(p,r),k=t(c,r),B={"--gridLayout-margin":o(h),"--gridLayout-padding":o(k),...L,"--gridLayout-columns":i(x),"--gridLayout-rows":i(C),"--gridLayout-columnGap":o(R??n),"--gridLayout-rowGap":o(j??n)};return P.jsx(v,{className:V(T(),d),style:B,ref:f,...w,children:e})});export{z as G};
