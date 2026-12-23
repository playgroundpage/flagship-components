import{m as p}from"./makePrefixer-CBS7WdFM.js";import{r as h,u as m,a as f,j as s,c as i}from"./index-DinP48vE.js";var x=`/* Style applied to the root element */
.saltBadge {
  display: inline-flex;
  position: relative;
  flex-shrink: 0;
  vertical-align: middle;
  --badge-size: var(--salt-text-notation-lineHeight);
}

.saltBadge-badge {
  /* Should this vary according to touch size */
  padding-left: var(--salt-spacing-50);
  padding-right: var(--salt-spacing-50);
  height: var(--badge-size);
  min-width: var(--badge-size);
  border-radius: var(--salt-palette-corner-strongest, 9999px);

  white-space: nowrap;
  z-index: var(--salt-zIndex-default);
  box-sizing: border-box;

  align-items: center;
  justify-content: center;
  display: inline-flex;
  margin: auto;

  font-size: var(--salt-text-notation-fontSize);
  font-weight: var(--salt-text-notation-fontWeight);
  font-family: var(--salt-text-fontFamily);
  line-height: var(--salt-text-notation-lineHeight);
  letter-spacing: var(--salt-text-letterSpacing);
  background: var(--salt-sentiment-accent-background);
  color: var(--salt-content-bold-foreground);

  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.saltBadge-topRight {
  position: absolute;
  right: var(--salt-spacing-100);
  transform: translateX(100%) translateY(calc(-1 * (var(--badge-size) / 2)));
}

.saltBadge-dotBadge {
  height: var(--salt-size-adornment);
  min-width: var(--salt-size-adornment);
  padding: 0;
  --badge-size: var(--salt-size-adornment);
}

.saltBadge-dotBadge.saltBadge-topRight {
  right: calc((var(--salt-size-adornment) / 2));
}
`;const t=p("saltBadge"),z=h.forwardRef(function({value:n,max:a=999,className:o,children:e,...r},d){const l=m();f({testId:"salt-badge",css:x,window:l});const g=typeof n=="number"&&n>a?`${a}+`:n,c=typeof n>"u";return s.jsxs("span",{className:i(t(),o),ref:d,...r,children:[e,s.jsx("span",{className:i(t("badge"),{[t("topRight")]:e,[t("dotBadge")]:c}),children:g})]})});export{z as B};
