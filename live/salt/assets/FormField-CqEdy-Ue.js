import{u as C,F as H}from"./useFormFieldProps-BYidiYeV.js";import{c as u}from"./capitalize-BvaVwY7B.js";import{m as x}from"./makePrefixer-CBS7WdFM.js";import{u as S}from"./useForkRef-BO3eHP28.js";import{u as L,a as y,j as f,c as w,r as o,d as I}from"./index-DinP48vE.js";import{F as j}from"./FormFieldHelperText-BTTFv0YO.js";import{L as $}from"./Label-DLkDlFJe.js";var k=`.saltFormFieldLabel.saltText {
  font-size: var(--formFieldLabel-fontSize);
  line-height: var(--formFieldLabel-lineHeight);
  font-weight: var(--saltFormField-label-fontWeight, var(--formFieldLabel-fontWeight));
  width: 100%;
}

.saltFormField-labelLeft .saltFormFieldLabel.saltText {
  align-self: baseline;
  padding-top: var(--salt-spacing-100);
}

.saltFormField-labelTop .saltFormFieldLabel.saltText {
  width: fit-content;
}

.saltFormFieldLabel-label {
  --formFieldLabel-fontSize: var(--salt-text-label-fontSize);
  --formFieldLabel-lineHeight: var(--salt-text-label-lineHeight);
  --formFieldLabel-fontWeight: var(--salt-text-label-fontWeight-bolder);
  --formFieldLabel-necessity-fontWeight: var(--salt-text-label-fontWeight);
}

.saltFormFieldLabel-sentence {
  --formFieldLabel-fontSize: var(--salt-text-fontSize);
  --formFieldLabel-lineHeight: var(--salt-text-lineHeight);
  --formFieldLabel-fontWeight: var(--salt-text-fontWeight-bolder);
  --formFieldLabel-necessity-fontWeight: var(--salt-text-fontWeight);
}

.saltFormFieldLabel-necessityLabel {
  font-style: var(--salt-typography-fontStyle-italic, italic);
  font-weight: var(--formFieldLabel-necessity-fontWeight);
}
`;const v=x("saltFormFieldLabel"),N=({className:s,children:l,intent:d="label",onClick:t,...b})=>{const{a11yProps:a,disabled:c,necessity:i,formFieldRef:n}=C(),p=L();y({testId:"salt-form-field-label",css:k,window:p});const F=a?.["aria-labelledby"],g=h=>{if(n?.current){const e=n.current.querySelector(`[aria-labelledby*="${F}"]`);e?.focus(),e?.click()}t?.(h)},r=i?i==="asterisk"?" *":` (${u(i)})`:void 0;return f.jsxs($,{className:w(v(),v(d),s),id:F,disabled:c,color:d==="sentence"?"primary":"secondary",onClick:g,...b,children:[l,r&&f.jsx("span",{className:v("necessityLabel"),children:r})]})};var P=`.saltFormField {
  display: inline-grid;
  position: relative;
  gap: var(--salt-spacing-100);
  text-align: left;
  width: var(--saltFormField-width, 100%);

  font-family: var(--salt-text-fontFamily);
  font-size: var(--salt-text-fontSize);
  font-weight: var(--salt-text-fontWeight);
  line-height: var(--salt-text-lineHeight);
  letter-spacing: var(--salt-text-letterSpacing);
}

.saltFormField-labelTop {
  gap: var(--salt-spacing-75);
  grid-auto-rows: min-content;
  grid-template-areas:
    "label"
    "controls";
}

.saltFormField-labelTop.saltFormField-hasControls {
  align-content: start;
  grid-template-rows: min-content minmax(var(--salt-size-base), auto);
}

.saltFormField-labelTop .saltFormFieldHelperText {
  grid-area: 3 / 1;
}

.saltFormField-labelLeft {
  grid-template-columns: var(--saltFormField-label-width, var(--formField-label-width, 40%)) 1fr;
  grid-template-areas: "label controls";
}

.saltFormField-labelLeft.saltFormField-hasControls {
  grid-template-rows: minmax(var(--salt-size-base), auto);
}

.saltFormField-labelRight {
  grid-template-columns: var(--saltFormField-label-width, var(--formField-label-width, 40%)) 1fr;
  grid-template-areas: "label controls";
}

.saltFormField-labelRight.saltFormField-hasControls {
  grid-template-rows: minmax(var(--salt-size-base), auto);
}

.saltFormField-labelLeft .saltFormFieldHelperText,
.saltFormField-labelRight .saltFormFieldHelperText {
  grid-area: 2 / 2;
}

.saltFormField-labelRight .saltFormFieldLabel,
.saltFormField-labelLeft .saltFormFieldLabel {
  padding-top: var(--salt-spacing-100);
}

.saltFormField-labelRight .saltFormFieldLabel {
  text-align: right;
}

.saltFormFieldLabel {
  grid-area: label;
}

.saltFormFieldHelperText {
  grid-area: helperText;
}

.saltFormField-labelTop > :not(.saltFormFieldLabel):not(.saltFormFieldHelperText) {
  align-self: center;
}

.saltFormField-disabled {
  --saltInput-outline: none;
  --saltCheckbox-outline: none;
  --saltRadioButton-outline: none;
}

@supports selector(:has(*)) {
  .saltFormField:not(:has(.saltFormFieldLabel)) {
    grid-template-areas: "controls";
  }

  .saltFormField-hasControls:not(:has(.saltFormFieldLabel)) {
    grid-template-rows: minmax(var(--salt-size-base), auto);
  }
}
`;const m=x("saltFormField");function T(s){return o.Children.toArray(s).some(l=>o.isValidElement(l)?l.type===o.Fragment?T(l.props.children):l.type!==N&&l.type!==j:!0)}const G=o.forwardRef(function({children:l,className:d,disabled:t=!1,id:b,labelPlacement:a="top",necessity:c,readOnly:i=!1,validationStatus:n,...p},F){const g=L();y({testId:"salt-form-field",css:P,window:g});const r=o.useRef(null),h=S(F,r),e=I(b),W=T(l),z=e?`label-${e}`:void 0,R=e?`helperText-${e}`:void 0;return f.jsx("div",{ref:h,className:w(m(),{[m("disabled")]:t,[m("hasControls")]:W,[m(`label${u(a)}`)]:a},d),...p,children:f.jsx(H.Provider,{value:{a11yProps:{"aria-labelledby":z,"aria-describedby":R},disabled:t,necessity:c,readOnly:i,validationStatus:n,formFieldRef:r},children:l})})});export{G as F,N as a};
