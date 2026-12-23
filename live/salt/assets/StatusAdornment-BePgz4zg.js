import{u as l}from"./SemanticIconProvider-Co3YmJPe.js";import{c as d}from"./capitalize-BvaVwY7B.js";import{m}from"./makePrefixer-CBS7WdFM.js";import{r as u,u as c,a as f,j as A,c as p}from"./index-DinP48vE.js";var v=`.saltStatusAdornment {
  align-self: center;
  display: inline-block;
  fill: var(--saltStatusAdornment-color, var(--statusAdornment-color));
  height: var(--salt-size-adornment);
  min-height: var(--salt-size-adornment);
  padding-left: var(--salt-spacing-100);
  position: relative;
}

.saltStatusAdornment-error {
  --statusAdornment-color: var(--salt-status-error-foreground-decorative);
}

.saltStatusAdornment-warning {
  --statusAdornment-color: var(--salt-status-warning-foreground-decorative);
}

.saltStatusAdornment-success {
  --statusAdornment-color: var(--salt-status-success-foreground-decorative);
}
`;const a=m("saltStatusAdornment"),j=u.forwardRef(function({className:s,status:t,...r},o){const n=l()[`${d(t)}StatusAdornment`],e=t,i=c();return f({testId:"salt-status-adornment",css:v,window:i}),n===void 0?null:A.jsx(n,{className:p(a(),a(t),s),"aria-label":e,...r,ref:o})});export{j as S};
