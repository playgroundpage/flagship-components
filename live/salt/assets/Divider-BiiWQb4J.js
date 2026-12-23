import{m as d}from"./makePrefixer-CBS7WdFM.js";import{r as l,u as v,a as c,j as m,c as p}from"./index-DinP48vE.js";var u=`.saltDivider-primary {
  --divider-background: var(--salt-separable-primary-borderColor);
}

.saltDivider-secondary {
  --divider-background: var(--salt-separable-secondary-borderColor);
}

.saltDivider-tertiary {
  --divider-background: var(--salt-separable-tertiary-borderColor);
}

.saltDivider {
  background: var(--divider-background);
  align-self: stretch;
  margin: 0;
  border: none;
}

.saltDivider-horizontal {
  height: var(--salt-size-fixed-100);
}

.saltDivider-vertical {
  width: var(--salt-size-fixed-100);
  height: auto;
}
`;const r=d("saltDivider"),g=l.forwardRef(function(i,e){const{className:n,orientation:a="horizontal",variant:t="primary",...s}=i,o=v();return c({testId:"salt-divider",css:u,window:o}),m.jsx("div",{className:p(r(),r(a),r(t),n),"aria-orientation":a,role:"separator",ref:e,...s})});export{g as D};
