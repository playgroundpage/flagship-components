import{u as E}from"./useFormFieldProps-BYidiYeV.js";import{m as W}from"./makePrefixer-CBS7WdFM.js";import{u as D}from"./useControlled-C4ZDwDBQ.js";import{r as L,u as A,a as H,j as t,c as s}from"./index-DinP48vE.js";import{C as X,a as _}from"./CheckmarkSolid-60mY7N5Q.js";var q=`.saltSwitch {
  display: flex;
  width: fit-content;
  gap: var(--salt-spacing-100);
  position: relative;
  cursor: var(--salt-cursor-hover);
  color: var(--salt-content-primary-foreground);

  font-family: var(--salt-text-fontFamily);
  font-size: var(--salt-text-fontSize);
  font-weight: var(--salt-text-fontWeight);
  line-height: var(--salt-text-lineHeight);
  letter-spacing: var(--salt-text-letterSpacing);
}

.saltSwitch-disabled {
  color: var(--salt-content-primary-foreground);

  cursor: var(--salt-cursor-disabled);
  opacity: 0.4;
}

.saltSwitch-track {
  border: var(--salt-size-fixed-100) var(--salt-borderStyle-solid) var(--salt-selectable-borderColor);
  --saltIcon-size: 100%;
  border-radius: var(--salt-palette-corner-weak, 0);
  display: flex;
  flex-shrink: 0;
  height: calc(var(--salt-size-base) - var(--salt-spacing-100));
  width: calc((var(--salt-size-selectable) + var(--salt-spacing-25) + var(--salt-size-fixed-100)) * 2);
  align-items: center;
  color: var(--salt-selectable-foreground);
  background: var(--salt-container-primary-background);
  box-sizing: border-box;
}

.saltSwitch-label {
  padding-top: var(--salt-spacing-25);
}

/* Styles applied to the icon component if focused */
.saltSwitch-input:focus-visible + .saltSwitch-track {
  outline-offset: var(--salt-focused-outlineOffset);
  outline: var(--salt-focused-outline);
  border-color: var(--salt-selectable-borderColor-hover);
  color: var(--salt-selectable-foreground-hover);
}

.saltSwitch:hover .saltSwitch-track {
  border-color: var(--salt-selectable-borderColor-hover);
  color: var(--salt-selectable-foreground-hover);
}

.saltSwitch-checked .saltSwitch-track,
.saltSwitch-checked:hover .saltSwitch-track {
  border-color: var(--salt-selectable-borderColor-selected);
  color: var(--salt-selectable-foreground-selected);
}

.saltSwitch-disabled .saltSwitch-track,
.saltSwitch-disabled:hover .saltSwitch-track {
  border-color: var(--salt-selectable-borderColor);
  color: var(--salt-selectable-foreground);
  background: var(--salt-container-primary-background);
}

.saltSwitch-checked.saltSwitch-disabled .saltSwitch-track,
.saltSwitch-checked.saltSwitch-disabled:hover .saltSwitch-track {
  border-color: var(--salt-selectable-borderColor-selected);
  color: var(--salt-selectable-foreground-selected);
}

.saltSwitch-thumb {
  display: flex;
  aspect-ratio: 1;
  height: var(--salt-size-selectable);
  background: currentColor;
  margin: var(--salt-spacing-25);
  border: var(--salt-size-fixed-100) var(--salt-borderStyle-solid) var(--salt-selectable-borderColor);
  box-sizing: border-box;
  border-radius: var(--salt-palette-corner-weaker, 0);
}

.saltSwitch-input:focus-visible + .saltSwitch-track .saltSwitch-thumb,
.saltSwitch:hover .saltSwitch-thumb {
  border-color: var(--salt-selectable-borderColor-hover);
  transition: transform var(--salt-duration-perceptible) ease-in-out;
}

.saltSwitch-checked .saltSwitch-thumb,
.saltSwitch-checked:hover .saltSwitch-thumb {
  background: transparent;
  border-color: var(--salt-selectable-borderColor-selected);
  transform: translateX(100%);
}

.saltSwitch-disabled .saltSwitch-thumb,
.saltSwitch-disabled:hover .saltSwitch-thumb {
  border: 0;
}

/* Styles applied to input element */
.saltSwitch-input {
  cursor: inherit;
  left: 0;
  margin: 0;
  opacity: 0;
  padding: 0;
  position: absolute;
  top: 0;
  z-index: var(--salt-zIndex-default);
  height: calc(var(--salt-size-base) - var(--salt-spacing-100));
  width: calc((var(--salt-size-selectable) + var(--salt-spacing-25) + var(--salt-size-fixed-100)) * 2);
}

.saltSwitch-readOnly {
  cursor: var(--salt-cursor-text);
}

.saltSwitch-readOnly .saltSwitch-track,
.saltSwitch-readOnly:hover .saltSwitch-track {
  border-color: var(--salt-selectable-borderColor-readonly);
  color: var(--salt-content-primary-foreground);
}

.saltSwitch-readOnly:hover .saltSwitch-thumb {
  border-color: var(--salt-selectable-borderColor-readonly);
}

.saltSwitch-readOnly .saltSwitch-thumb,
.saltSwitch-readOnly.saltSwitch-checked .saltSwitch-thumb {
  background: var(--salt-container-primary-background);
  border: var(--salt-size-fixed-100) var(--salt-borderStyle-dashed) var(--salt-selectable-borderColor-readonly);
}

.saltSwitch-readOnly .saltSwitch-input:focus-visible + .saltSwitch-track,
.saltSwitch-readOnly .saltSwitch-input:focus-visible + .saltSwitch-track .saltSwitch-thumb {
  border-color: var(--salt-selectable-borderColor-readonly);
  color: var(--salt-content-primary-foreground);
}

@media (prefers-reduced-motion) {
  .saltSwitch-input:focus-visible + .saltSwitch-track .saltSwitch-thumb,
  .saltSwitch:hover .saltSwitch-thumb {
    transition: none;
  }
}

.salt-density-high .saltSwitch-thumb {
  border: 0;
}

.salt-density-high .saltSwitch-readOnly .saltSwitch-thumb {
  border: var(--salt-size-fixed-100) var(--salt-borderStyle-dashed) var(--salt-selectable-borderColor-readonly);
}

/* Styles applied when switch is inside a form field with label left or right, ensuring alignment with base / input height */
.saltFormField-labelRight .saltSwitch,
.saltFormField-labelLeft .saltSwitch {
  padding-top: var(--salt-spacing-50);
  padding-bottom: var(--salt-spacing-50);
}
`;const a=W("saltSwitch"),U=L.forwardRef(function(b,u){const{checked:v,className:w,defaultChecked:c,disabled:p,inputProps:S={},label:d,name:m,onBlur:f,onChange:o,onFocus:g,value:y,readOnly:k,...x}=b,C=A();H({testId:"salt-switch",css:q,window:C});const{"aria-describedby":z,"aria-labelledby":O,className:F,onChange:i,...N}=S,[l,j]=D({controlled:v,default:!!c,name:"Switch",state:"checked"}),{a11yProps:e,disabled:P,readOnly:I}=E(),h=P||p,r=I||k,B=n=>{if(n.nativeEvent.defaultPrevented||r)return;const R=n.target.checked;j(R),o?.(n),i?.(n)};return t.jsxs("label",{className:s(a(),{[a("disabled")]:h,[a("checked")]:l,[a("readOnly")]:r},w),ref:u,...x,children:[t.jsx("input",{"aria-readonly":r||void 0,"aria-describedby":s(e?.["aria-describedby"],z)||void 0,"aria-labelledby":s(e?.["aria-labelledby"],O)||void 0,name:m,value:y,checked:l,className:s(a("input"),F),defaultChecked:c,disabled:h,onBlur:f,onChange:B,onFocus:g,type:"checkbox",role:"switch",...N}),t.jsx("span",{className:a("track"),children:t.jsxs("span",{className:a("thumb"),children:[l&&!r&&t.jsx(X,{"aria-hidden":!0,className:a("icon")}),l&&r&&t.jsx(_,{"aria-hidden":!0,className:a("icon")})]})}),d&&t.jsx("span",{className:a("label"),children:d})]})});export{U as S};
