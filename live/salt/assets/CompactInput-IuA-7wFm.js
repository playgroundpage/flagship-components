import{I as g}from"./Input-jFypp83C.js";import{m as I}from"./makePrefixer-CBS7WdFM.js";import{u as h}from"./Pagination-Cyk5dk6i.js";import{r as o,u as C,a as w,j as x,c as $}from"./index-DinP48vE.js";var N=`.saltCompactInput {
  --saltInput-paddingLeft: 0;
  --saltInput-paddingRight: 0;
}

.saltCompactInput-defaultSize.saltInput {
  --saltInput-minWidth: var(--salt-size-base);
  width: var(--salt-size-base);
}
`;const p=I("saltCompactInput"),E=o.forwardRef(function(i,l){const r=C();w({testId:"salt-compact-input",css:N,window:r});const{count:a,page:t,onPageChange:c}=h(),[u,n]=o.useState(`${t}`);o.useEffect(()=>{n(`${t}`)},[t]);const m=e=>{n(e.target.value)},d=e=>{if(e.key==="Enter"){const s=Number(u);!Number.isNaN(s)&&s<=a&&s>0?c(e,s):n(`${t}`)}},f=()=>{n(`${t}`)};return x.jsx(g,{className:$(p(),{[p("defaultSize")]:a<100}),inputProps:{"aria-label":`Go to page, ${a} total`,style:{width:`${`${a}`.length}ch`}},onBlur:f,onChange:m,onKeyDown:d,value:u,textAlign:"center",ref:l,...i})});export{E as C};
