import{m as c}from"./makePrefixer-CBS7WdFM.js";import{u,a as v,j as r,c as b}from"./index-DinP48vE.js";var B=`/* Styles applied to radio button icon */
.saltRadioButtonIcon {
  --radioButton-size: var(--salt-size-selectable);
  width: var(--radioButton-size);
  height: var(--radioButton-size);
  min-width: var(--radioButton-size);
  min-height: var(--radioButton-size);
  border-radius: 50%;
  position: relative;
  border: var(--salt-size-fixed-100) var(--salt-borderStyle-solid) var(--salt-selectable-borderColor);
  color: var(--salt-selectable-foreground);
  background: var(--salt-container-primary-background);
  --saltIcon-size: 100%;
  display: flex;
  /* Using overflow:hidden here causes a thin white line */
  clip-path: border-box;
  box-sizing: border-box;
}

.saltRadioButton:hover .saltRadioButtonIcon {
  border-color: var(--salt-selectable-borderColor-hover);
  color: var(--salt-selectable-foreground-hover);
}

.saltRadioButton-disabled:hover .saltRadioButtonIcon {
  border-color: var(--salt-selectable-borderColor);
  color: var(--salt-selectable-foreground);
}

.saltRadioButtonIcon-checked,
.saltRadioButton:hover .saltRadioButtonIcon-checked {
  border-color: var(--salt-selectable-borderColor-selected);
  color: var(--salt-selectable-foreground-selected);
}

.saltRadioButtonIcon-disabled,
.saltRadioButton:hover .saltRadioButtonIcon-disabled {
  opacity: 0.4;

  border-color: var(--salt-selectable-borderColor);
  background: var(--salt-container-primary-background);
  color: var(--salt-selectable-foreground);
}

.saltRadioButtonIcon-checked.saltRadioButtonIcon-disabled,
.saltRadioButton:hover .saltRadioButtonIcon-checked.saltRadioButtonIcon-disabled {
  border-color: var(--salt-selectable-borderColor-selected);
  color: var(--salt-selectable-foreground-selected);
}

.saltRadioButtonIcon-error,
.saltRadioButton:hover .saltRadioButtonIcon-error {
  color: var(--salt-status-error-foreground-decorative);
  border-color: var(--salt-status-error-borderColor);
  outline-color: var(--salt-status-error-foreground-decorative);
}

.saltRadioButtonIcon-warning,
.saltRadioButton:hover .saltRadioButtonIcon-warning {
  color: var(--salt-status-warning-foreground-decorative);
  border-color: var(--salt-status-warning-borderColor);
  outline-color: var(--salt-status-warning-foreground-decorative);
}

.saltRadioButtonIcon-readOnly,
.saltRadioButton:hover .saltRadioButtonIcon-readOnly,
.saltRadioButton-input:focus-visible + .saltRadioButtonIcon-readOnly {
  border-color: var(--salt-selectable-borderColor-readonly);
  border-style: var(--salt-borderStyle-dashed);
  color: var(--salt-content-primary-foreground);
}

.saltRadioButtonIcon > svg {
  position: absolute;
  /* Ensure a gap doesn't appear when device scaling is used */
  transform: scale(1.01);
}
`;const o=c("saltRadioButtonIcon"),g=({checked:t,className:e,error:l,disabled:s,validationStatus:a,readOnly:n,...d})=>{const i=u();return v({testId:"salt-radio-button-icon",css:B,window:i}),r.jsxs("div",{"aria-hidden":"true",className:b(o(),{[o("checked")]:t,[o("error")]:l,[o("disabled")]:s,[o(a||"")]:a,[o("readOnly")]:n},e),...d,children:[t&&!n&&r.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 12 12",fill:"currentColor",children:r.jsx("path",{fillRule:"evenodd",d:"M0 6a6 6 0 1 1 12 0A6 6 0 0 1 0 6Zm6 3a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z",clipRule:"evenodd"})}),t&&n&&r.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",fill:"currentColor",viewBox:"0 0 12 12",children:r.jsx("path",{d:"M9.5 6a3.5 3.5 0 1 1-7 0 3.5 3.5 0 0 1 7 0Z"})})]})};export{g as R};
