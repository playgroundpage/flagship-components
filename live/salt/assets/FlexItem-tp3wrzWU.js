import{r as b,u as j,a as B,i as S,j as y,c as C}from"./index-DinP48vE.js";import{p as s}from"./parseSpacing-lx2DkCPf.js";import{m as R}from"./makePrefixer-CBS7WdFM.js";import{r as t}from"./useResponsiveProp-BkqFNZHG.js";var E=`/* Default variables applied to the root element */
.saltFlexItem {
  --saltFlexItem-alignment: auto;
  --saltFlexItem-shrink: 1;
  --saltFlexItem-grow: 0;
  --saltFlexItem-basis: auto;
}

/* Style applied to the root element */
.saltFlexItem {
  position: relative;
  margin: var(--flexItem-margin);
  padding: var(--flexItem-padding);
  align-self: var(--saltFlexItem-alignment);
  flex-grow: var(--saltFlexItem-grow);
  flex-shrink: var(--saltFlexItem-shrink);
  flex-basis: var(--saltFlexItem-basis);
}

.saltFlexItem-stacked {
  flex-grow: 2;
}
`;const N=R("saltFlexItem"),V=b.forwardRef(function({as:a,align:n,children:l,className:m,margin:o=0,padding:r=0,shrink:i,grow:x,basis:I,style:f,...p},c){const F=j();B({testId:"salt-flex-item",css:E,window:F});const{matchedBreakpoints:e}=S(),d=a||"div",g=t(i,e),u=t(x,e),v=t(I,e),w=t(o,e),h=t(r,e),k={"--flexItem-margin":s(w),"--flexItem-padding":s(h),"--saltFlexItem-alignment":n,"--saltFlexItem-shrink":g,"--saltFlexItem-grow":u,"--saltFlexItem-basis":v,...f};return y.jsx(d,{className:C(N(),m),ref:c,style:k,...p,children:l})});export{V as F};
