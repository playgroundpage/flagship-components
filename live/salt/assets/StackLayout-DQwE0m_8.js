import{r as g,u as m,a as w,i as v,j as S,c as x}from"./index-DinP48vE.js";import{F as b}from"./FlexLayout-Bt4AUeOo.js";import{m as j}from"./makePrefixer-CBS7WdFM.js";import{r as i}from"./useResponsiveProp-BkqFNZHG.js";var W=`/* Default variables applied to the root element */
.saltStackLayout {
  --stackLayout-separator-weight: var(--salt-size-fixed-100, 1);
}

.saltStackLayout-separator > * {
  position: relative;
}
.saltStackLayout-separator > *:not(:last-child)::after {
  position: absolute;
  display: block;
  content: "";
  background-color: var(--salt-separable-secondary-borderColor);
}

/*
 * Seperator offset based on seperator alignment
 * var(--stackLayout-separator-weight) is used to take into account the thickness of the seperator,so even at higher weights it will be at the start/center/end
*/
.saltStackLayout-separator-start {
  --stackLayout-seperator-offset: calc(var(--stackLayout-separator-weight) * -1);
}
.saltStackLayout-separator-center {
  --stackLayout-seperator-offset: calc((var(--stackLayout-gap) * -0.5) + (var(--stackLayout-separator-weight) * -0.5));
}
.saltStackLayout-separator-end {
  --stackLayout-seperator-offset: calc(var(--stackLayout-gap) * -1);
}

/* When alignment is 'row' and we have seperators (last child doesn't need a seperator) */
.saltStackLayout-row.saltStackLayout-separator > *:not(:last-child)::after {
  height: 100%;
  width: var(--stackLayout-separator-weight);
  right: var(--stackLayout-seperator-offset);
  top: 0;
}

/* When alignment is 'column' and we have seperators (last child doesn't need a seperator) */
.saltStackLayout-column.saltStackLayout-separator > *:not(:last-child)::after {
  width: 100%;
  height: var(--stackLayout-separator-weight);
  bottom: var(--stackLayout-seperator-offset);
  left: 0;
}
`;const e=j("saltStackLayout");function B(t){return t===void 0||typeof t=="string"?t:`calc(var(--salt-spacing-100) * ${t})`}const F=g.forwardRef(function({as:l,children:p,className:u,direction:o="column",gap:k=3,separators:s,style:y,...f},h){const d=m();w({testId:"salt-stack-layout",css:W,window:d});const{matchedBreakpoints:r}=v(),n=i(k,r),a=s===!0?"center":s,c=i(o,r),L={...y,"--stackLayout-gap":B(n)};return S.jsx(b,{as:l,className:x(e(),{[e(c??"")]:c,[e("separator")]:!!a,[a?e(`separator-${a}`):""]:a},u),ref:h,direction:o,style:L,wrap:!1,gap:n,...f,children:p})});export{F as S};
