import{r as v,u as I,a as u,j as o,c as z}from"./index-DinP48vE.js";var x=`/* Style applied to the root element */
.saltIcon {
  --icon-color: currentColor;
  --icon-size-multiplier: var(--saltIcon-size-multiplier, 1);
  --icon-base-size: var(--salt-size-icon, 12px);
  /**
   * Icon size will be the multiplier (an integer from the size prop) * the base size (set by the theme per density)
   * Icons should never be smaller than 12px for readability so we've added a max() to enforce this
   * Consumers can use --saltIcon-size variable to override this rule as an escape hatch
   */
  --icon-size: var(--saltIcon-size, max(calc(var(--icon-base-size) * var(--icon-size-multiplier)), 12px));
}

.saltIcon {
  fill: var(--saltIcon-color, var(--icon-color));
  display: inline-block;
  margin: var(--saltIcon-margin, 0);
  position: relative;
  width: var(--icon-size);
  height: var(--icon-size);
  min-width: var(--icon-size);
  min-height: var(--icon-size);
}

.saltIcon-primary {
  --icon-color: var(--salt-content-primary-foreground);
}

.saltIcon-secondary {
  --icon-color: var(--salt-content-secondary-foreground);
}
`;const f=e=>(...n)=>[e,...n].join("-"),a=f("saltIcon"),b=1,y=v.forwardRef(function({"aria-hidden":n,"aria-label":s,children:t,className:r,color:i="inherit",size:c=b,style:l,...d},m){const h=I();u({testId:"salt-icon",css:x,window:h});const p={...l,"--saltIcon-size-multiplier":`${c}`};return o.jsx("svg",{className:z(a(),{[a(i)]:i!=="inherit"},r),style:p,role:n?void 0:"img","aria-label":n?void 0:s,"aria-hidden":n,...d,ref:m,children:o.jsx("g",{"aria-hidden":!0,children:t})})});export{b as D,y as I};
