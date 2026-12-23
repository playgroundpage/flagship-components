import{S as f}from"./StatusIndicator-Bl2Ot79r.js";import{m as i}from"./makePrefixer-CBS7WdFM.js";import{r as c,u as d,a as v,j as a,c as p}from"./index-DinP48vE.js";var m=`/* Styles applied to Toast root element */
.saltToast {
  --toast-background: var(--salt-container-primary-background);
  --toast-borderColor: var(--salt-container-bold-borderColor);
  --toast-iconColor: var(--salt-content-primary-foreground);

  background: var(--saltToast-background, var(--toast-background));
  border-color: var(--saltToast-borderColor, var(--toast-borderColor));
  border-width: var(--saltToast-borderWidth, var(--salt-size-fixed-100));
  border-style: var(--saltToast-borderStyle, var(--salt-borderStyle-solid));
  border-radius: var(--saltToast-borderRadius, var(--salt-palette-corner, 0));

  box-sizing: border-box;
  box-shadow: var(--salt-overlayable-shadow-popout);
  display: flex;
  gap: var(--salt-spacing-75);
  padding: var(--saltToast-padding, var(--salt-spacing-100));
  min-height: calc(var(--salt-size-base) + var(--salt-spacing-100));
  margin: 0 var(--salt-spacing-100) var(--salt-spacing-100) var(--salt-spacing-100);

  font-family: var(--salt-text-fontFamily);
  font-size: var(--salt-text-fontSize);
  font-weight: var(--salt-text-fontWeight);
  line-height: var(--salt-text-lineHeight);
  letter-spacing: var(--salt-text-letterSpacing);
}

.saltToast:last-child {
  margin-bottom: var(--salt-spacing-200);
}

/* Styles applied to icon */
.saltToast-iconContainer > .saltIcon {
  margin-top: calc(var(--salt-spacing-75) + calc((var(--salt-text-lineHeight) - max(var(--salt-size-icon), 12px)) / 2));
  color: var(--toast-iconColor);
}

/* Styles applied when state = "info" */
.saltToast-info {
  --toast-borderColor: var(--salt-status-info-borderColor);
  --toast-iconColor: var(--salt-status-info-foreground-decorative);
}

/* Styles applied when state = "error" */
.saltToast-error {
  --toast-borderColor: var(--salt-status-error-borderColor);
  --toast-iconColor: var(--salt-status-error-foreground-decorative);
}

/* Styles applied when state = "warning" */
.saltToast-warning {
  --toast-borderColor: var(--salt-status-warning-borderColor);
  --toast-iconColor: var(--salt-status-warning-foreground-decorative);
}

/* Styles applied when state = "success" */
.saltToast-success {
  --toast-borderColor: var(--salt-status-success-borderColor);
  --toast-iconColor: var(--salt-status-success-foreground-decorative);
}
`;const e=i("saltToast"),y=c.forwardRef(function(o,s){const{children:r,className:n,status:t,icon:l,...u}=o,b=d();return v({testId:"salt-toast",css:m,window:b}),a.jsxs("div",{className:p(e(),{[e(t??"")]:t},n),role:"alert",...u,ref:s,children:[t&&a.jsx("div",{className:e("iconContainer"),children:l||a.jsx(f,{status:t})}),r]})});var C=`/* Styles applied to ToastContent */
.saltToastContent {
  flex: 1 0;
  margin: var(--salt-spacing-75) 0;
}
`;const T=i("saltToastContent"),S=c.forwardRef(function({children:o,className:s,...r},n){const t=d();return v({testId:"salt-toast-content",css:C,window:t}),a.jsx("div",{className:p(T(),s),...r,ref:n,children:o})});export{y as T,S as a};
