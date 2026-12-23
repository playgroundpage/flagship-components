import{F as G,a as v}from"./FormField-CqEdy-Ue.js";import{I as F}from"./Input-jFypp83C.js";import{m as N}from"./makePrefixer-CBS7WdFM.js";import{u as T}from"./Pagination-Cyk5dk6i.js";import{r,u as j,a as z,j as o,c as l}from"./index-DinP48vE.js";var C=`.saltGoToInput.saltFormField {
  display: flex;
  flex-direction: row;
  gap: var(--salt-spacing-100);
  align-items: baseline;
  text-wrap: nowrap;
}

.saltGoToInput-input {
  height: var(--salt-size-base);
  --saltInput-minWidth: unset;
}

.saltGoToInput-inputDefaultSize {
  --saltInput-minWidth: var(--salt-size-base);
  max-width: var(--salt-size-base);
  width: var(--salt-size-base);
}
`;const i=N("saltGoToInput"),V=r.forwardRef(function({className:u,inputRef:p,inputVariant:m="primary",label:c="Go to",...d},f){const h=j();z({testId:"salt-go-to-input",css:C,window:h});const{count:a,onPageChange:x}=T(),[s,e]=r.useState(""),g=t=>{e(t.target.value)},w=t=>{if(t.key==="Enter"){const n=Number(s);!s.startsWith("0")&&!Number.isNaN(n)&&n>0&&n<=a&&x(t,n),e("")}},I=()=>{e("")},b=`${`${a}`.length}ch`;return o.jsxs(G,{labelPlacement:"left",className:l(i(),u),ref:f,...d,children:[o.jsx(v,{children:c}),o.jsx(F,{className:l(i("input"),{[i("inputDefaultSize")]:a<100}),ref:p,inputProps:{style:{width:b}},onBlur:I,onChange:g,onKeyDown:w,value:s,textAlign:"center",variant:m})]})});export{V as G};
