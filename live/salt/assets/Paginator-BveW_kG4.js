import{B as m}from"./Button-Bwz4E-OF.js";import{u as I}from"./SemanticIconProvider-Co3YmJPe.js";import{m as h}from"./makePrefixer-CBS7WdFM.js";import{u as f,a as k}from"./Pagination-Cyk5dk6i.js";import{u as j,a as u,r as w,j as a,c as F}from"./index-DinP48vE.js";var z=`.saltPageRanges-ellipsis {
  display: inline-flex;
  width: var(--salt-size-base);
  height: var(--salt-size-base);
  line-height: var(--salt-size-base);
  justify-content: center;
}
`;function M(n,t,e,s){const o=2*(e+s)+3>=t,l=!o&&n-e-s>2,c=!o&&n+e+s+1<t,g=l?[1,e]:void 0,r=c?[t-e+1,t]:void 0;let i;return l?c?i=[n-s,n+s]:i=[t-e-1-2*s,t]:i=[1,c?e+2+2*s:t],[g,i,r]}const W=h("saltPageRanges"),x=()=>a.jsx("div",{className:W("ellipsis"),children:"…"}),L=(n,t)=>{const e=[];for(let s=n[0];s<=n[1];++s)e.push(t(s));return e};function O({siblingCount:n=2,boundaryCount:t=1}){const e=j();u({testId:"salt-page-ranges",css:z,window:e});const{count:s,page:o}=f(),l=w.useCallback(i=>L(i,p=>a.jsx(k,{page:p,selected:o===p},p)),[o]),[c,g,r]=M(o,s,Math.max(1,t),n);return a.jsxs(a.Fragment,{children:[c&&a.jsxs(a.Fragment,{children:[l(c),a.jsx(x,{})]}),g&&l(g),r&&a.jsxs(a.Fragment,{children:[a.jsx(x,{}),l(r)]})]})}var _=`.saltPaginator {
  display: flex;
  flex-wrap: nowrap;
}

.saltPaginator-arrowButton-previous.saltButton {
  margin: 0 var(--salt-spacing-100) 0 0;
}

.saltPaginator-arrowButton-next.saltButton {
  margin: 0 0 0 var(--salt-spacing-100);
}
`;const d=h("saltPaginator"),G=w.forwardRef(function({className:t,boundaryCount:e,siblingCount:s,...o},l){const c=j();u({testId:"salt-paginator",css:_,window:c});const{count:g,page:r,onPageChange:i}=f(),{NextIcon:p,PreviousIcon:v}=I(),B=P=>{i(P,Math.max(1,r-1))},N=P=>{i(P,Math.min(r+1,g))},R=r===1,E=r===g;return a.jsxs("div",{className:F(d(),t),...o,ref:l,children:[a.jsx(m,{appearance:"transparent","aria-label":"Previous Page",onClick:B,disabled:R,className:d("arrowButton-previous"),children:a.jsx(v,{"aria-hidden":!0})}),a.jsx(O,{siblingCount:s,boundaryCount:e}),a.jsx(m,{appearance:"transparent","aria-label":"Next Page",onClick:N,disabled:E,className:d("arrowButton-next"),children:a.jsx(p,{"aria-hidden":!0})})]})});export{G as P};
