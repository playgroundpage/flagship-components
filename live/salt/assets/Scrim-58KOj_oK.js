import{m as l}from"./makePrefixer-CBS7WdFM.js";import{r as c,u as m,a as d,j as u,c as f}from"./index-DinP48vE.js";var p=`/* Style applied to the root element */
.saltScrim {
  top: 0;
  left: 0;
  right: 0;
  width: 100%;
  bottom: 0;
  height: 100%;
  display: flex;
  z-index: calc(var(--salt-zIndex-drawer) - 1);
  position: absolute;
  align-items: center;
  justify-content: center;
  background: var(--saltScrim-background, var(--salt-overlayable-background));
  -webkit-tap-highlight-color: transparent;
}

.saltScrim:focus {
  outline: none;
}

/* Style applied to the root element when fixed={true} */
.saltScrim-fixed {
  position: fixed;
}
`;const t=l("saltScrim"),w=c.forwardRef(function({className:n,children:e,fixed:r=!1,open:a=!0,...i},s){const o=m();return d({testId:"salt-scrim",css:p,window:o}),a?u.jsx("div",{className:f(t(),{[t("fixed")]:r},n),"data-testid":"scrim",ref:s,...i,children:e}):null});export{w as S};
