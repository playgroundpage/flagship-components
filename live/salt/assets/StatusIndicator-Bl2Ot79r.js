import{u as e}from"./SemanticIconProvider-Co3YmJPe.js";import{c as d}from"./capitalize-BvaVwY7B.js";import{m as l}from"./makePrefixer-CBS7WdFM.js";import{r as I,u as f,a as m,j as v,c as S}from"./index-DinP48vE.js";import{D as p}from"./Icon-Cxu4VBdx.js";var w=`.saltStatusIndicator {
  --statusIndicator-warning-color: var(--salt-status-warning-foreground-decorative);
  --statusIndicator-info-color: var(--salt-status-info-foreground-decorative);
  --statusIndicator-success-color: var(--salt-status-success-foreground-decorative);
  --statusIndicator-error-color: var(--salt-status-error-foreground-decorative);
  color: var(--saltStatusIndicator-color, var(--statusIndicator-Color));
}

.saltStatusIndicator-error {
  --statusIndicator-Color: var(--statusIndicator-error-color);
}

.saltStatusIndicator-warning {
  --statusIndicator-Color: var(--statusIndicator-warning-color);
}

.saltStatusIndicator-success {
  --statusIndicator-Color: var(--statusIndicator-success-color);
}

.saltStatusIndicator-info {
  --statusIndicator-Color: var(--statusIndicator-info-color);
}
`;const o=l("saltStatusIndicator"),_=I.forwardRef(function({className:r,status:t,size:s=p,...n},c){const i=f();m({testId:"salt-status-indicator",css:w,window:i});const a=e()[`${d(t)}Icon`],u=t;return a===void 0?null:v.jsx(a,{className:S(o(),o(t),r),size:s,"aria-label":u,...n,ref:c})});export{_ as S};
