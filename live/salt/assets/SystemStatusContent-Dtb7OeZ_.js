import{S as g}from"./StatusIndicator-Bl2Ot79r.js";import{m as l}from"./makePrefixer-CBS7WdFM.js";import{r as i,u as c,a as u,j as r,c as S}from"./index-DinP48vE.js";var y=`/* Styles applied to root component */
.saltSystemStatus {
  background: var(--saltSystemStatus-background, var(--systemStatus-background));
  box-sizing: border-box;
  display: flex;
  gap: var(--salt-spacing-100);
  padding: var(--saltSystemStatus-padding, var(--salt-spacing-100) var(--salt-layout-page-margin));
  width: 100%;
  font-family: var(--salt-text-fontFamily);
  font-size: var(--salt-text-fontSize);
  font-weight: var(--salt-text-fontWeight);
  line-height: var(--salt-text-lineHeight);
  letter-spacing: var(--salt-text-letterSpacing);
}

/* Styles applied to icon */
.saltSystemStatus-icon.saltIcon {
  --saltIcon-color: var(--salt-content-bold-foreground);
  --saltIcon-size: var(--salt-text-lineHeight);
  --saltIcon-margin: var(--salt-spacing-75) 0;
}

/* Styles applied when state = "info" */
.saltSystemStatus-info {
  --systemStatus-background: var(--salt-status-info-bold-background);
}

/* Styles applied when state = "error" */
.saltSystemStatus-error {
  --systemStatus-background: var(--salt-status-error-bold-background);
}

/* Styles applied when state = "warning" */
.saltSystemStatus-warning {
  --systemStatus-background: var(--salt-status-warning-bold-background);
}

/* Styles applied when state = "success" */
.saltSystemStatus-success {
  --systemStatus-background: var(--salt-status-success-bold-background);
}
`;const o=l("saltSystemStatus"),x=i.forwardRef(function({children:s,className:a,status:t="info",...n},e){const m=c();return u({testId:"salt-system-status",css:y,window:m}),r.jsxs("div",{className:S(o(),o(t),a),ref:e,...n,children:[r.jsx(g,{"aria-hidden":!0,status:t,className:o("icon")}),s]})});var p=`/* Styles applied to SystemStatusContent */
.saltSystemStatusContent {
  flex: 1 0;
  margin: var(--salt-spacing-75) 0;
  color: var(--salt-content-bold-foreground);
}
`;const f=l("saltSystemStatusContent"),h=i.forwardRef(function(s,a){const{className:t,...n}=s,e=c();return u({testId:"salt-system-status-content",css:p,window:e}),r.jsx("div",{className:S(f(),t),...n,ref:a})});export{x as S,h as a};
