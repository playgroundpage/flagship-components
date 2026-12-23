import{m as r}from"./makePrefixer-CBS7WdFM.js";import{r as s,u as d,a as i,j as u,c as l}from"./index-DinP48vE.js";var c=`.saltSegmentedButtonGroup {
  display: flex;
  flex-direction: row;
  background: var(--button-background);
  gap: var(--salt-spacing-fixed-100);
}

.saltSegmentedButtonGroup > .saltButton:not(:last-of-type)::after {
  content: "";
  width: var(--salt-spacing-fixed-100);
  position: absolute;
  background: var(--button-background);
  /* Accomodate button border */
  right: calc(var(--salt-size-fixed-100) * -2);
  top: calc(var(--salt-size-fixed-100) * -1);
  bottom: calc(var(--salt-size-fixed-100) * -1);
}

.saltSegmentedButtonGroup > .saltButton:not(:first-of-type)::before {
  content: "";
  width: var(--salt-spacing-fixed-100);
  position: absolute;
  background: var(--salt-separable-primary-borderColor);
  /* Accomodate button border */
  left: calc(var(--salt-size-fixed-100) * -2);
  top: calc(var(--salt-size-fixed-100) * -1);
  bottom: calc(var(--salt-size-fixed-100) * -1);
}

.saltSegmentedButtonGroup > .saltButton:not(:first-of-type) {
  border-bottom-left-radius: 0;
  border-top-left-radius: 0;
}

.saltSegmentedButtonGroup > .saltButton:not(:last-of-type) {
  border-bottom-right-radius: 0;
  border-top-right-radius: 0;
}
`;const p=r("saltSegmentedButtonGroup"),g=s.forwardRef(function({className:t,children:n,...o},e){const a=d();return i({testId:"salt-segmented-button-group",css:c,window:a}),u.jsx("div",{className:l(p(),t),ref:e,...o,children:n})});export{g as S};
