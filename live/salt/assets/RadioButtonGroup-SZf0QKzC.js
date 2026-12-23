import{u as _}from"./useFormFieldProps-BYidiYeV.js";import{m as E}from"./makePrefixer-CBS7WdFM.js";import{u as H}from"./useControlled-C4ZDwDBQ.js";import{b as X,r as V,u as $,a as A,j as c,c as n,d as Y}from"./index-DinP48vE.js";import{R as Z}from"./RadioButtonIcon-BT6_BQl6.js";const q=X("RadioGroupContext",void 0);function aa(){return V.useContext(q)}var oa=`/* Styles applied to RadioButton container */
.saltRadioButton {
  display: inline-flex;
  width: fit-content;
  gap: var(--salt-spacing-100);
  cursor: var(--salt-cursor-hover);
  position: relative;

  font-size: var(--salt-text-fontSize);
  line-height: var(--salt-text-lineHeight);
  font-family: var(--salt-text-fontFamily);
  font-weight: var(--salt-text-fontWeight);
  letter-spacing: var(--salt-text-letterSpacing);

  --radioButton-icon-margin: calc((var(--salt-text-lineHeight) - var(--salt-size-selectable)) / 2);
}

/* Styles applied when RadioButton is disabled */
.saltRadioButton-disabled {
  color: var(--salt-content-primary-foreground);

  cursor: var(--salt-cursor-disabled);
  opacity: 0.4;
}

/* Styles applied to root component if \`readOnly={true}\` */
.saltRadioButton-readOnly {
  color: var(--salt-content-primary-foreground);
  cursor: var(--salt-cursor-readonly);
}

/* Styles applied to input component */
.saltRadioButton-input {
  cursor: inherit;
  position: absolute;
  height: var(--salt-size-selectable);
  opacity: 0;
  padding: 0;
  width: var(--salt-size-selectable);
  z-index: var(--salt-zIndex-default);
}

.saltRadioButton-input,
.saltRadioButtonIcon {
  margin: var(--radioButton-icon-margin) 0;
  box-sizing: border-box;
}

/* Styles applied to icon when :focus-visible */
.saltRadioButton-input:focus-visible + .saltRadioButtonIcon {
  outline: var(--saltRadioButton-outline, var(--salt-focused-outline));
  outline-offset: var(--salt-spacing-fixed-100);
  border-color: var(--salt-selectable-borderColor-hover);
  color: var(--salt-selectable-foreground-hover);
  clip-path: unset;
}

.saltRadioButton-input:focus-visible + .saltRadioButtonIcon-checked {
  border-color: var(--salt-selectable-borderColor-selected);
  color: var(--salt-selectable-foreground-selected);
}

.saltRadioButton-error .saltRadioButton-input:focus-visible + .saltRadioButtonIcon {
  outline-color: var(--salt-status-error-foreground-decorative);
  border-color: var(--salt-status-error-borderColor);
  color: var(--salt-status-error-foreground-decorative);
}

.saltRadioButton-warning .saltRadioButton-input:focus-visible + .saltRadioButtonIcon {
  outline-color: var(--salt-status-warning-foreground-decorative);
  border-color: var(--salt-status-warning-borderColor);
  color: var(--salt-status-warning-foreground-decorative);
}
`;const r=E("saltRadioButton"),sa=V.forwardRef(function(f,g){const{checked:i,className:m,disabled:y,error:p,inputProps:h={},inputRef:R,label:B,name:x,onFocus:w,onBlur:l,onChange:s,readOnly:C,value:d,validationStatus:S,...G}=f,o=$();A({testId:"salt-radio-button",css:oa,window:o});const{a11yProps:t,disabled:P,readOnly:F,validationStatus:O}=_(),a=aa(),{"aria-describedby":I,"aria-labelledby":k,className:z,onChange:u,...N}=h,e=a?.disabled||P||y,v=a?.readOnly||F||C,j=e?void 0:a?.validationStatus??O??S,K=i??(a&&d?a.value===d:i),M=x??a?.name,[L,Q]=H({controlled:K,default:!!i,name:"RadioBase",state:"checked"}),T=b=>{var W;if(v)return;const U=b.target.checked;Q(U),s?.(b),u?.(b),a==null||(W=a.onChange)===null||W===void 0||W.call(a,b)};return c.jsxs("label",{className:n(r(),{[r("disabled")]:e,[r("readOnly")]:v,[r("error")]:p,[r(j||"")]:j},m),ref:g,...G,children:[c.jsx("input",{"aria-describedby":n(a===void 0?t?.["aria-describedby"]:void 0,I)||void 0,"aria-labelledby":n(a===void 0?t?.["aria-labelledby"]:void 0,k)||void 0,className:n(r("input"),z),checked:L,disabled:e,readOnly:v,name:M,value:d,onBlur:l,onChange:T,onFocus:w,type:"radio",ref:R,...N}),c.jsx(Z,{checked:L,readOnly:v,validationStatus:j,error:p}),B]})});var ta=`/* Styles applied to root element */
.saltRadioButtonGroup {
  border: none;
  margin: 0;
  padding: 0;
}

/* Styles applied when direction is vertical */
.saltRadioButtonGroup-vertical {
  display: flex;
  gap: var(--salt-spacing-100);
  flex-direction: column;
}

/* Styles applied when direction is horizontal */
.saltRadioButtonGroup-horizontal {
  display: flex;
  gap: var(--salt-spacing-200);
  flex-direction: row;
  flex-wrap: wrap;
}

.saltRadioButtonGroup-noWrap {
  flex-wrap: nowrap;
}
.saltRadioButtonGroup-noWrap .saltRadioButton {
  white-space: break-spaces;
}

/* Styles applied when radio button group is inside a form field with label left or right */
.saltFormField-labelLeft .saltRadioButtonGroup,
.saltFormField-labelRight .saltRadioButtonGroup {
  padding-top: var(--salt-spacing-100);
}
`;const D=E("saltRadioButtonGroup"),da=V.forwardRef(function(f,g){const{"aria-labelledby":i,"aria-describedby":m,children:y,className:p,defaultValue:h,direction:R="vertical",disabled:B,wrap:x=!0,name:w,onChange:l,readOnly:s,value:C,validationStatus:d,...S}=f,G=$();A({testId:"salt-radio-button-group",css:ta,window:G});const{a11yProps:o,disabled:t,readOnly:P,validationStatus:F}=_(),O=t||B,a=P||s,I=F??d,[k,z]=H({controlled:C,default:h,state:"value",name:"RadioButtonGroup"}),u=e=>{z(e.target.value),l?.(e)},N=Y(w);return c.jsx("fieldset",{role:"radiogroup","aria-readonly":a,"aria-labelledby":n(o?.["aria-labelledby"],i)||void 0,"aria-describedby":n(o?.["aria-describedby"],m)||void 0,className:n(D(),D(R),{[D("noWrap")]:!x},p),"data-testid":"radio-button-group",ref:g,...S,children:c.jsx(q.Provider,{value:{disabled:O,name:N,onChange:u,readOnly:a,validationStatus:I,value:k},children:y})})});export{da as R,sa as a};
