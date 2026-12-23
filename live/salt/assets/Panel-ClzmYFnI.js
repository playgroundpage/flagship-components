import{m as i}from"./makePrefixer-CBS7WdFM.js";import{r as d,u as c,a as p,j as v,c as P}from"./index-DinP48vE.js";var h=`/* Styles applied to the root element when variant="primary" */
.saltPanel-primary.saltPanel {
  --panel-background: var(--salt-container-primary-background);
}

/* Styles applied to the root element when variant="secondary" */
.saltPanel-secondary.saltPanel {
  --panel-background: var(--salt-container-secondary-background);
}

/* Styles applied to the root element when variant="tertiary" */
.saltPanel-tertiary.saltPanel {
  --panel-background: var(--salt-container-tertiary-background);
}

/* Styles applied to the root element */
.saltPanel {
  background: var(--saltPanel-background, var(--panel-background));
  color: var(--saltPanel-color, inherit);
  height: var(--saltPanel-height, 100%);
  overflow: auto;
  padding: var(--saltPanel-padding, var(--salt-spacing-300));
  width: var(--saltPanel-width, 100%);
  box-sizing: border-box;
}

/* Styles applied when elevation="raised" */
.saltPanel-raised {
  border-radius: var(--saltPanel-borderRadius, var(--salt-palette-corner, 0));
  box-shadow: var(--saltPanel-boxShadow, var(--salt-overlayable-shadow));
}
`;const a=i("saltPanel"),g=d.forwardRef(function({elevation:n="flat",className:e,children:t,variant:r="primary",...l},o){const s=c();return p({testId:"salt-panel",css:h,window:s}),v.jsx("div",{className:P(a(),a(r),n&&a(n),e),ref:o,...l,children:t})});export{g as P};
