import{u as P}from"./useFormFieldProps-BYidiYeV.js";import{c as T}from"./capitalize-BvaVwY7B.js";import{m as $}from"./makePrefixer-CBS7WdFM.js";import{u as A}from"./useControlled-C4ZDwDBQ.js";import{r as O,u as C,a as H,j as n,c,d as G}from"./index-DinP48vE.js";import{u as L}from"./SemanticIconProvider-Co3YmJPe.js";var q=`.saltRating {
  display: inline-flex;
  box-sizing: border-box;
}

.saltFormField .saltRating-container {
  height: var(--salt-size-base);
  padding-top: calc(var(--salt-spacing-100) + var(--salt-spacing-fixed-100));
}

.saltFormField .saltRating-label {
  min-height: var(--salt-size-base);
  padding-top: var(--salt-spacing-100);
}

.saltRating-labelBottom {
  flex-direction: column;
  align-items: flex-start;
  gap: var(--salt-spacing-75);
}

.saltRating-labelRight {
  flex-direction: row;
  gap: var(--salt-spacing-150);
}

.saltRating-container {
  display: flex;
  flex-direction: row;
  gap: var(--salt-spacing-150);
  flex-wrap: nowrap;
  justify-content: flex-start;
  padding-top: var(--salt-spacing-fixed-100);
  padding-bottom: var(--salt-spacing-fixed-100);
  box-sizing: border-box;
}

.saltRating-label {
  color: var(--salt-content-primary-foreground);
  font-family: var(--salt-text-fontFamily);
  font-size: var(--salt-text-fontSize);
  font-weight: var(--salt-text-fontWeight);
  line-height: var(--salt-text-lineHeight);
  letter-spacing: var(--salt-text-letterSpacing);
  box-sizing: border-box;
}
`,J=`.saltRatingItem {
  height: var(--salt-size-icon);
  width: var(--salt-size-icon);
  display: flex;
  position: relative;
  align-items: center;
  justify-content: center;
  cursor: var(--salt-cursor-hover);
}

.saltRatingItem-disabled,
.saltRatingItem-readOnly {
  cursor: default;
}

.saltRatingItem-input {
  position: absolute;
  opacity: 0;
  width: 100%;
  height: 100%;
  margin: 0;
  cursor: inherit;
  z-index: 1;
}

.saltRatingItem-input::before {
  content: "";
  position: absolute;
  width: 100%;
  height: 100%;
  padding: var(--salt-spacing-fixed-600);
  transform: translate(-50%, -50%);
  top: 50%;
  left: 50%;
  box-sizing: content-box;
}

.saltRatingItem-icon {
  pointer-events: none;
  display: flex;
  align-items: center;
  justify-content: center;
  color: var(--salt-sentiment-neutral-dataviz);
}

.saltRatingItem-icon .saltIcon {
  --saltIcon-size: var(--salt-size-icon);
}

.saltRatingItem-input:focus-visible ~ .saltRatingItem-icon::after {
  content: "";
  position: absolute;
  width: 100%;
  height: 100%;
  padding: var(--salt-spacing-fixed-600);
  transform: translate(-50%, -50%);
  top: 50%;
  left: 50%;
  box-sizing: content-box;

  border-radius: var(--salt-palette-corner-strongest);
  outline: var(--salt-focused-outline);
  outline-offset: calc(-1 * var(--salt-spacing-fixed-200));
}

.saltRatingItem-disabled {
  cursor: var(--salt-cursor-disabled);
  opacity: 0.4;
}

.saltRatingItem-disabled .saltRatingItem-input {
  cursor: var(--salt-cursor-disabled);
}

.saltRatingItem-selected .saltRatingItem-icon,
.saltRatingItem-hovered .saltRatingItem-icon,
.saltRatingItem-unselecting .saltRatingItem-icon {
  color: var(--salt-sentiment-accent-dataviz);
}
`;const t=$("saltRatingItem"),K=O.forwardRef(function(h,R){const{"aria-label":I,value:e,currentRating:y,isHovered:u,isSelected:m,isUnselecting:r,onMouseEnter:l,onChange:p,readOnly:o=!1,disabled:f=!1,name:w}=h,{RatingIcon:z,RatingSelectedIcon:j,RatingUnselectingIcon:F}=L(),N=C();H({testId:"salt-rating-item",css:J,window:N});const S=u||m?n.jsx(j,{"aria-hidden":!0}):r?n.jsx(F,{"aria-hidden":!0}):n.jsx(z,{"aria-hidden":!0});return n.jsxs("div",{className:c(t(),{[t("hovered")]:u,[t("selected")]:m,[t("unselecting")]:r,[t("disabled")]:f,[t("readOnly")]:o}),children:[n.jsx("input",{ref:R,type:"radio",name:w,value:e,checked:y===e,onChange:p,onMouseEnter:l,disabled:f,readOnly:o,className:t("input"),"aria-label":I}),n.jsx("span",{className:t("icon"),"aria-hidden":!0,children:S})]})}),d=$("saltRating"),Q=g=>`${g} Star${g>1?"s":""}`,en=O.forwardRef(function({value:h,defaultValue:R=0,name:I,onChange:e,className:y,readOnly:u,disabled:m,max:r=5,getLabel:l=Q,getVisibleLabel:p,labelPlacement:o="right","aria-label":f,"aria-labelledby":w,"aria-describedby":z,...j},F){const N=C();H({testId:"salt-rating",css:q,window:N});const{disabled:S,readOnly:M,a11yProps:{"aria-describedby":W,"aria-labelledby":D}={}}=P(),B=S||m,b=M||u,[i,E]=O.useState(0),[v,U]=A({controlled:h,default:R,name:"Rating",state:"value"}),V=G(I),_=s=>{b||B||E(Number.parseInt(s.currentTarget.value,10))},k=s=>{if(b){s.preventDefault();return}const x=Number.parseInt(s.currentTarget.value,10);U(x),e?.(s,x)};return n.jsxs("div",{ref:F,className:c(d(),d(`label${T(o)}`),y),...j,children:[n.jsx("div",{role:"radiogroup",className:d("container"),"aria-readonly":b||void 0,"aria-label":f,"aria-labelledby":c(D,w)||void 0,"aria-describedby":c(W,z)||void 0,onMouseLeave:()=>E(0),children:Array.from({length:r},(s,x)=>{const a=x+1;return n.jsx(K,{currentRating:v,isHovered:i>0&&a<=i,isSelected:i===0&&a<=v,isUnselecting:i>0&&a>i&&a<=v,onMouseEnter:_,onChange:k,value:a,readOnly:b,disabled:B,name:V,"aria-label":l?.(a)},a)})}),p&&n.jsx("div",{className:c(d("label"),d(`label-${o}`)),"aria-hidden":!0,children:p(i||v,r)})]})});export{en as R};
