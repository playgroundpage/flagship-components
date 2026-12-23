import{m as l}from"./makePrefixer-CBS7WdFM.js";import{a as h}from"./useFloatingUI-Vfb-ydXl.js";import{r as d,u as v,a as f,j as i,c}from"./index-DinP48vE.js";var u=`.saltOptionList {
  background: var(--salt-container-primary-background);
  border: var(--salt-size-fixed-100) var(--salt-borderStyle-solid) var(--salt-selectable-borderColor-selected);
  border-radius: var(--salt-palette-corner, 0);
  overflow: hidden;
  overflow-y: auto;
  position: relative;
  z-index: var(--salt-zIndex-flyover);
  box-shadow: var(--salt-overlayable-shadow-popout);
  box-sizing: border-box;
  max-height: var(--overlay-maxHeight);
  min-width: var(--overlay-minWidth);
}

.saltOptionList-container {
  display: flex;
  flex-direction: column;
  gap: var(--salt-spacing-fixed-100);
  max-height: inherit;
  min-height: inherit;
}

.saltOptionList-collapsed {
  display: none;
}
`;const b=l("saltOptionList"),w=d.forwardRef(function(n,t){const{children:o,className:s,...a}=n,e=v();return f({testId:"salt-option-list",css:u,window:e}),i.jsx("div",{className:c(b("container"),s),...a,ref:t,children:o})}),r=l("saltOptionList"),y=d.forwardRef(function(n,t){const{children:o,className:s,collapsed:a,open:e,...m}=n,{Component:x}=h();return i.jsx(x,{className:c(r(),{[r("collapsed")]:a},s),role:"listbox",open:e,...m,ref:t,children:i.jsx(w,{children:o})})});export{y as O};
