import{u as m}from"./useFormFieldProps-BYidiYeV.js";import{S as p}from"./StatusIndicator-Bl2Ot79r.js";import{T as c}from"./Text-Bs3DIqjj.js";import{m as x}from"./makePrefixer-CBS7WdFM.js";import{u as F,a as u,j as a,c as f}from"./index-DinP48vE.js";var T=`.saltFormFieldHelperText {
  cursor: default;
  display: flex;
  flex-direction: row;
  width: 100%;
}

.saltFormFieldHelperText .saltText {
  font-style: var(--saltFormField-helperText-fontStyle, var(--salt-typography-fontStyle-italic, italic));
}

.saltFormFieldHelperText-withValidation {
  column-gap: var(--salt-spacing-75);
}

.saltFormFieldHelperText .saltFormFieldHelperText-statusIndicator {
  margin-top: calc((var(--salt-text-label-lineHeight) - max(var(--salt-size-icon), 12px)) / 2);
}
`;const s=x("saltFormFieldHelperText"),g=({className:r,children:i,...o})=>{const n=F();u({testId:"salt-form-field-helper-text",css:T,window:n});const{a11yProps:e,disabled:l,readOnly:d,validationStatus:t}=m();return a.jsxs("div",{className:f(s(),{[s("withValidation")]:t},r),children:[!l&&!d&&t&&a.jsx(p,{className:s("statusIndicator"),status:t}),a.jsx(c,{disabled:l,id:e?.["aria-describedby"],styleAs:"label",color:t??"secondary",...o,children:i})]})};export{g as F};
