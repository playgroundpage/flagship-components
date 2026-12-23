import{m as C}from"./makePrefixer-CBS7WdFM.js";import{r as s,u as G,a as j,d as w,j as r,c as S}from"./index-DinP48vE.js";import{e as k,f as z,g as I}from"./MenuPanel-BA10jU1L.js";var N=`.saltMenuGroup-label {
  background: var(--salt-container-primary-background);
  color: var(--salt-content-secondary-foreground);
  font-size: var(--salt-text-label-fontSize);
  font-weight: var(--salt-text-label-fontWeight-bolder);
  font-family: var(--salt-text-fontFamily);
  line-height: var(--salt-text-label-lineHeight);
  letter-spacing: var(--salt-text-letterSpacing);
  height: calc(var(--salt-size-base) + var(--salt-spacing-100));
  padding: calc(var(--salt-spacing-100) + var(--salt-spacing-25)) var(--salt-spacing-100);
  display: flex;
  box-sizing: border-box;
}

.saltMenuGroup {
  border-top: var(--salt-size-fixed-100) var(--salt-borderStyle-solid) var(--salt-separable-tertiary-borderColor);
}

.saltMenuGroup:first-of-type {
  border-top: 0;
}
`;const p=C("saltMenuGroup"),P=[],V=s.forwardRef(function(g,f){const{className:m,children:b,label:o,onSelectionChange:e,selected:i=P,selectionVariant:n,...x}=g,v=G();j({testId:"salt-menu-group",css:N,window:v});const c=w(),t=s.useMemo(()=>n==="single"?i.slice(0,1):i,[i,n]),d=s.useCallback(l=>t.includes(l),[t]),u=s.useCallback((l,a)=>{n==="single"?t.includes(a)||e?.(l,[a]):n==="multiple"&&e?.(l,t.includes(a)?t.filter(y=>y!==a):t.concat(a))},[e,t,n]),h=s.useMemo(()=>({isSelected:d,select:u,selectionVariant:n}),[d,u,n]),M=k();return r.jsx(z.Provider,{value:h,children:r.jsx(I.Provider,{value:M,children:r.jsxs("div",{"aria-labelledby":o?c:void 0,className:S(p(),m),role:"group",ref:f,...x,children:[o&&r.jsx("div",{"aria-hidden":!0,className:p("label"),id:c,children:o}),b]})})})});export{V as M};
