import{r as y,u as h,a as $,i as k,j as B,c as N}from"./index-DinP48vE.js";import{p as a}from"./parseSpacing-lx2DkCPf.js";import{m as P}from"./makePrefixer-CBS7WdFM.js";import{r as i}from"./useResponsiveProp-BkqFNZHG.js";var W=`/* Style applied to the root element */
.saltGridItem {
  justify-self: var(--gridItem-justifySelf);
  align-self: var(--gridItem-alignSelf);
  grid-row-start: var(--gridItem-gridRowStart);
  grid-column-start: var(--gridItem-gridColumnStart);
  grid-row-end: var(--gridItem-gridRowEnd);
  grid-column-end: var(--gridItem-gridColumnEnd);
  margin: var(--gridItem-margin);
  padding: var(--gridItem-padding);
}

.saltGridItem-area {
  grid-area: var(--gridItem-gridArea);
}
`;const A=P("saltGridItem"),M="auto",V="auto",_="auto",b="auto",J=y.forwardRef(function({as:e,children:d,className:o,margin:s=0,padding:m=0,colSpan:g="auto",rowSpan:l="auto",horizontalAlignment:c="stretch",verticalAlignment:I="stretch",style:p,...u},f){const w=h();$({testId:"salt-grid-item",css:W,window:w});const{matchedBreakpoints:t}=k(),S=e||"div",r=i(g,t),n=i(l,t),v=i(s,t),C=i(m,t),E=r?`span ${r}`:M,R=r?`span ${r}`:V,j=n?`span ${n}`:_,x=n?`span ${n}`:b,G={"--gridItem-margin":a(v),"--gridItem-padding":a(C),...p,"--gridItem-justifySelf":c,"--gridItem-alignSelf":I,"--gridItem-gridRowStart":j,"--gridItem-gridColumnStart":E,"--gridItem-gridRowEnd":x,"--gridItem-gridColumnEnd":R};return B.jsx(S,{className:N(A(),o),style:G,ref:f,...u,children:d})});export{J as G};
