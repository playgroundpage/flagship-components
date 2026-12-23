import{S as _}from"./Scrim-58KOj_oK.js";import{m as H}from"./makePrefixer-CBS7WdFM.js";import{a as M}from"./useResponsiveProp-BkqFNZHG.js";import{u as T,a as $}from"./useFloatingUI-Vfb-ydXl.js";import{u as L}from"./useForkRef-BO3eHP28.js";import{r as o,u as O,a as U,d as V,j as t,c as p}from"./index-DinP48vE.js";import{c as q}from"./DialogHeader-Cztd44it.js";import{u as G,c as J,a as K}from"./floating-ui.react-Cfuja7BZ.js";var Q=`/* Styles applied to Dialog component */
.saltDialog {
  position: fixed;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
  margin: auto;
  display: flex;
  flex-direction: column;
  padding-top: var(--salt-spacing-300);
  padding-bottom: var(--salt-spacing-300);
  background: var(--salt-container-primary-background);
  box-shadow: var(--salt-overlayable-shadow-modal);
  overflow-y: auto;
  z-index: var(--salt-zIndex-modal);
  height: min-content;
  border: var(--salt-size-fixed-100) var(--salt-borderStyle-solid) var(--salt-container-borderColor);
  box-sizing: border-box;
  border-radius: var(--salt-palette-corner, 0);
}

/* Styles applied to Dialog when a status="info" */
.saltDialog-info {
  border-color: var(--salt-status-info-borderColor);
}

/* Styles applied to Dialog when a status="error" */
.saltDialog-error {
  border-color: var(--salt-status-error-borderColor);
}

/* Styles applied to Dialog when a status="warning" */
.saltDialog-warning {
  border-color: var(--salt-status-warning-borderColor);
}

/* Styles applied to Dialog when a status="success" */
.saltDialog-success {
  border-color: var(--salt-status-success-borderColor);
}

/* Styles applied when the component mounts */
.saltDialog.saltDialog-enterAnimation {
  animation: var(--salt-animation-fade-in-center);
}

/* Styles applied when the component unmounts */
.saltDialog.saltDialog-exitAnimation {
  animation: var(--salt-animation-fade-out-back);
}

/* Pending design decision on heights and widths  */
.saltDialog-small-xs {
  width: 100%;
  max-height: 48%;
}

.saltDialog-small-sm {
  width: 56%;
  max-height: 48%;
}

.saltDialog-small-md {
  width: 36%;
  max-height: 48%;
}

.saltDialog-small-lg {
  width: 24%;
  max-height: 48%;
}

.saltDialog-small-xl {
  width: 24%;
  max-height: 48%;
}

.saltDialog-medium-xs {
  width: 100%;
  max-height: 72%;
}

.saltDialog-medium-sm {
  width: 84%;
  max-height: 72%;
}

.saltDialog-medium-md {
  width: 68%;
  max-height: 72%;
}

.saltDialog-medium-lg {
  width: 48%;
  max-height: 72%;
}

.saltDialog-medium-xl {
  width: 48%;
  max-height: 72%;
}

.saltDialog-large-xs {
  width: 100%;
  max-height: 84%;
}

.saltDialog-large-sm {
  width: 96%;
  max-height: 84%;
}

.saltDialog-large-md {
  width: 84%;
  max-height: 84%;
}

.saltDialog-large-lg {
  width: 72%;
  max-height: 84%;
}

.saltDialog-large-xl {
  width: 72%;
  max-height: 84%;
}
`;const X=({condition:c,children:i})=>c?t.jsx(_,{fixed:!0,children:i}):t.jsxs(t.Fragment,{children:[i," "]}),e=H("saltDialog"),ln=o.forwardRef(function(i,f){var l,r;const{children:x,className:w,open:a=!1,onOpenChange:D,status:s,disableDismiss:b,size:v="medium",disableScrim:C,idProp:S,initialFocus:y,id:I,"aria-labelledby":k,...j}=i,F=O();U({testId:"salt-dialog",css:Q,window:F});const d=V(I),P=M(),[n,m]=o.useState(!1),[g,z]=o.useState(S),{context:h,floating:A,elements:u}=T({open:n,onOpenChange:D}),{getFloatingProps:E}=G([J(h),K(h,{outsidePress:!b})]),{Component:B}=$(),R=L(A,f);o.useEffect(()=>{if(a&&!n&&m(!0),!a&&n){const N=setTimeout(()=>{m(!1)},300);return()=>clearTimeout(N)}},[a,n]);const W=o.useMemo(()=>({status:s,id:g,setId:z,dialogId:d}),[s,g,d]);return t.jsx(q.Provider,{value:W,children:t.jsx(X,{condition:n&&!C,children:t.jsx(B,{id:d,open:n,role:"dialog","aria-modal":"true","aria-labelledby":p(k,g)||void 0,ref:R,width:(l=u.floating)===null||l===void 0?void 0:l.offsetWidth,height:(r=u.floating)===null||r===void 0?void 0:r.offsetHeight,lockScroll:!0,focusManagerProps:{context:h,initialFocus:y,outsideElementsInert:!0},className:p(e(),e(v,P),{[e("enterAnimation")]:a,[e("exitAnimation")]:!a,[e(s)]:s},w),onAnimationEnd:()=>{!a&&n&&m(!1)},...E(),...j,children:x})})})});export{ln as D};
