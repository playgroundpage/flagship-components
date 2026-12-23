import{u as D}from"./useFormFieldProps-BYidiYeV.js";import{g as L}from"./getRefFromChildren-Cxrm5skR.js";import{m as A}from"./makePrefixer-CBS7WdFM.js";import{m as _}from"./mergeProps-ZdUXMNRJ.js";import{u as $,a as M}from"./useFloatingUI-Vfb-ydXl.js";import{u as j}from"./useForkRef-BO3eHP28.js";import{S as O}from"./StatusIndicator-Bl2Ot79r.js";import{r as f,e as B,u as V,a as q,j as l,c as U}from"./index-DinP48vE.js";import{o as G,e as J,l as K,f as Q,y as X,u as Y,m as Z,n as tt,b as ot,q as et,a as nt,z as rt}from"./floating-ui.react-Cfuja7BZ.js";import{u as st}from"./useControlled-C4ZDwDBQ.js";import{u as at}from"./useAriaAnnouncer-CsAr6vq1.js";import{u as it}from"./useClassNameInjection-CbDKGic9.js";function lt(t){return t?.ownerDocument??document}function pt(t){return lt(t).defaultView??window}function ct(t){return t?t instanceof pt(t).Element:!1}function dt(t,n,o){return o&&o!=="mouse"?0:typeof t=="number"?t:t?.[n]}const ut=(t,{delay:n=0})=>{const{open:o,dataRef:p,refs:s}=t,e=f.useRef(void 0),c=f.useRef(void 0),u=f.useRef(!0),{announce:h}=at();B(()=>{o||(e.current=void 0)}),f.useEffect(()=>{const r=s.reference.current;function b(){var a;const g=(a=s.floating.current)===null||a===void 0?void 0:a.innerText;g&&h(g)}function T(a){clearTimeout(c.current),!o&&(u.current=!1,p.current.openEvent=a,n?c.current=window.setTimeout(()=>{b()},dt(n,"open",e.current)):b())}if(ct(r))return r.addEventListener("mouseenter",T),()=>{r.removeEventListener("mouseenter",T)}},[p,n,o,s.reference,s.floating,h]);function m(r){e.current=r.pointerType}return{reference:{onPointerDown:m,onPointerEnter:m},floating:{onMouseEnter(){clearTimeout(c.current)}}}};function ft(t){const{enterDelay:n,disabled:o,leaveDelay:p,open:s,onOpenChange:e,placement:c,disableHoverListener:u,disableFocusListener:h}=t??{},m=f.useRef(null),[r,b]=st({controlled:s,default:!1,name:"Tooltip",state:"open"}),T=d=>{b(d),e?.(d)},{floating:a,reference:g,x:P,y:C,strategy:S,placement:x,context:i,elements:w}=$({open:o?!1:r,onOpenChange:T,placement:c,middleware:[G(8),J({limiter:K()}),Q({fallbackAxisSideDirection:"end",fallbackStrategy:"initialPlacement"}),X({element:m})]}),{getReferenceProps:R,getFloatingProps:F}=Y([Z(i,{delay:{open:n,close:p},enabled:!(u||o),handleClose:tt()}),ot(i,{enabled:!(h||o)}),et(i,{role:"tooltip"}),nt(i,{enabled:!o}),ut(i,{delay:{open:n,close:p}})]);return{arrowProps:{ref:m,context:i},open:r,floating:a,reference:g,getTooltipProps:()=>{const{tabIndex:d,...v}=F({"data-placement":x,ref:a});return v},getTriggerProps:()=>R({ref:g}),getTooltipPosition:()=>{var d,v;return{top:C??0,left:P??0,position:S,width:(d=w.floating)===null||d===void 0?void 0:d.offsetWidth,height:(v=w.floating)===null||v===void 0?void 0:v.offsetHeight}}}}var mt=`/* Styles applied to root component */
.saltTooltip {
  --tooltip-background: var(--saltTooltip-background, var(--salt-container-primary-background));
  --tooltip-zIndex: var(--saltTooltip-zIndex, var(--salt-zIndex-flyover));
  /* apply icon margin based on the text line height so it's aligned on all densities */
  --tooltip-icon-marginTop: calc((var(--salt-text-lineHeight) - max(var(--salt-size-icon), 12px)) / 2);
  --tooltip-status-borderColor: var(--salt-container-bold-borderColor);
  /* Single line height should be size-base */
  --tooltip-borderWidth: var(--salt-size-fixed-100);
  --tooltip-padding: calc(var(--salt-spacing-75) - var(--tooltip-borderWidth)) var(--salt-spacing-100);
}

.saltTooltip {
  box-sizing: border-box;
  background: var(--tooltip-background);
  border-color: var(--saltTooltip-borderColor, var(--tooltip-status-borderColor));
  border-style: var(--saltTooltip-borderStyle, var(--salt-borderStyle-solid));
  border-width: var(--saltTooltip-borderWidth, var(--tooltip-borderWidth));
  border-radius: var(--saltTooltip-borderRadius, var(--salt-palette-corner-weak, 0));
  box-shadow: var(--saltTooltip-shadow, var(--salt-overlayable-shadow-popout));
  color: var(--saltTooltip-text-color, var(--salt-content-primary-foreground));
  font-family: var(--salt-text-fontFamily);
  font-size: var(--saltTooltip-fontSize, var(--salt-text-fontSize));
  font-weight: var(--saltTooltip-fontWeight, var(--salt-text-fontWeight));
  line-height: var(--saltTooltip-lineHeight, var(--salt-text-lineHeight));
  letter-spacing: var(--salt-text-letterSpacing);
  max-width: var(--saltTooltip-maxWidth, 60ch);
  padding: var(--saltTooltip-padding, var(--tooltip-padding));
  position: relative;
  text-align: var(--saltTooltip-textAlign, left);
  z-index: var(--tooltip-zIndex);
}

/* Styles applied to container */
.saltTooltip-container {
  display: flex;
  align-items: baseline;
  position: relative;
}

/* Styles applied to content */
.saltTooltip-content {
  overflow: hidden;
}

/* Styles applied to status indicator */
.saltTooltip-icon {
  --saltIcon-margin: var(--tooltip-icon-marginTop) var(--salt-spacing-75) 0 0;
  vertical-align: top;
  align-self: flex-start;
}

/* Styles applied when status = "info" */
.saltTooltip-info {
  --tooltip-status-borderColor: var(--salt-status-info-borderColor);
}

/* Styles applied when status = "error" */
.saltTooltip-error {
  --tooltip-status-borderColor: var(--salt-status-error-borderColor);
}

/* Styles applied when status = "warning" */
.saltTooltip-warning {
  --tooltip-status-borderColor: var(--salt-status-warning-borderColor);
}

/* Styles applied when status = "success" */
.saltTooltip-success {
  --tooltip-status-borderColor: var(--salt-status-success-borderColor);
}
`;const y=A("saltTooltip"),gt=t=>{const n=V();q({testId:"salt-tooltip",css:mt,window:n});const{a11yProps:o}=D(),{arrowProps:p,content:s,hideArrow:e,hideIcon:c,status:u}=t;return l.jsxs(l.Fragment,{children:[l.jsxs("div",{className:y("container"),children:[!c&&u&&l.jsx(O,{status:u,size:1,className:y("icon")}),l.jsx("span",{id:o?.["aria-describedby"],className:y("content"),children:s})]}),!e&&l.jsx(rt,{...p,className:y("arrow"),strokeWidth:1,fill:"var(--salt-container-primary-background)",stroke:"var(--tooltip-status-borderColor)",height:6,width:12})]})},W=A("saltTooltip"),It=f.forwardRef(function(n,o){const{className:p,props:s}=it("saltTooltip",n),{children:e,disabled:c=!1,hideArrow:u=!1,hideIcon:h=!1,open:m,content:r,status:b,placement:T="right",enterDelay:a=300,leaveDelay:g=0,...P}=s,{disabled:C,validationStatus:S}=D(),x=c||C,i=b??(S||void 0),{Component:w}=M(),{arrowProps:R,open:F,floating:I,reference:k,getTriggerProps:z,getTooltipProps:E,getTooltipPosition:d}=ft({open:m,disabled:x,placement:T,enterDelay:a,leaveDelay:g,...P}),v=j(L(e),k),N=j(I,o),H=r!=null&&r!=="";return l.jsxs(l.Fragment,{children:[f.isValidElement(e)&&f.cloneElement(e,{..._(z(),e.props),ref:v}),l.jsx(w,{className:U(W(),{[W(i??"")]:i},p),open:F&&!x&&H,...E(),ref:N,...d(),children:l.jsx(gt,{hideIcon:h,status:i,content:r,hideArrow:u,arrowProps:R})})]})});export{It as T};
