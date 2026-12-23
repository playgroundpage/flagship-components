import{B as c}from"./Button-Bwz4E-OF.js";import{u as h}from"./SemanticIconProvider-Co3YmJPe.js";import{T as w}from"./Text-Bs3DIqjj.js";import{m as j}from"./makePrefixer-CBS7WdFM.js";import{u as v,a as p}from"./Pagination-Cyk5dk6i.js";import{r as B,u as b,a as N,j as a,c as I}from"./index-DinP48vE.js";var k=`.saltCompactPaginator {
  flex-wrap: nowrap;
  display: flex;
  gap: var(--salt-spacing-100);
  align-items: center;
}

.saltCompactPaginator-arrowButton {
  --saltButton-width: var(--salt-size-base);
  --saltButton-height: var(--salt-size-base);
  --saltButton-padding: var(--salt-spacing-100);
}
`;const o=j("saltCompactPaginator"),W=B.forwardRef(function({children:e,className:l,...m},d){const g=b();N({testId:"salt-compact-paginator",css:k,window:g});const{NextIcon:u,PreviousIcon:x}=h(),{count:s,page:t,onPageChange:r}=v(),P=n=>{r(n,Math.max(1,t-1))},f=n=>{r(n,Math.min(t+1,s))},C=t===1,i=t===s;return a.jsxs("div",{className:I(o(),l),...m,ref:d,children:[a.jsx(c,{appearance:"transparent","aria-label":"Previous Page",onClick:P,disabled:C,className:o("arrowButton"),children:a.jsx(x,{"aria-hidden":!0})}),e||a.jsx(p,{page:t,disabled:!0}),a.jsx(w,{as:"span",variant:"secondary",children:"of"}),a.jsx(p,{page:s,disabled:i}),a.jsx(c,{appearance:"transparent","aria-label":"Next Page",onClick:f,disabled:i,className:o("arrowButton"),children:a.jsx(u,{"aria-hidden":!0})})]})});export{W as C};
