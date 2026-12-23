import{u as K}from"./useFormFieldProps-BYidiYeV.js";import{m as M}from"./makePrefixer-CBS7WdFM.js";import{u as Q}from"./useControlled-C4ZDwDBQ.js";import{u as T}from"./useForkRef-BO3eHP28.js";import{b as U,r as h,u as X,a as Y,e as Z,j as p,c as l}from"./index-DinP48vE.js";import{C as ee}from"./CheckboxIcon-X27JsQIf.js";var oe=`/* Styles applied to root component */
.saltCheckbox {
  display: inline-flex;
  width: fit-content;
  gap: var(--salt-spacing-100);
  position: relative;
  cursor: var(--salt-cursor-hover);

  font-size: var(--salt-text-fontSize);
  line-height: var(--salt-text-lineHeight);
  font-family: var(--salt-text-fontFamily);
  font-weight: var(--salt-text-fontWeight);
  letter-spacing: var(--salt-text-letterSpacing);
}

/* Styles applied to root component if \`disabled={true}\` */
.saltCheckbox-disabled {
  color: var(--salt-content-primary-foreground);

  cursor: var(--salt-cursor-disabled);
  opacity: 0.4;
}

/* Styles applied to root component if \`readOnly={true}\` */
.saltCheckbox-readOnly {
  color: var(--salt-content-primary-foreground);
  cursor: var(--salt-cursor-readonly);
}

.saltCheckbox-input,
.saltCheckboxIcon {
  margin: calc((var(--salt-text-lineHeight) - var(--salt-size-selectable)) / 2) 0;
  box-sizing: border-box;
}

/* Styles applied to the icon component if focused */
.saltCheckbox-input:focus-visible + .saltCheckboxIcon {
  outline-offset: var(--salt-spacing-fixed-100);
  outline: var(--saltCheckbox-outline, var(--salt-focused-outline));
  border-color: var(--salt-selectable-borderColor-hover);
  color: var(--salt-selectable-foreground-hover);
  clip-path: unset;
}

.saltCheckbox-input:focus-visible + .saltCheckboxIcon-checked {
  border-color: var(--salt-selectable-borderColor-selected);
  color: var(--salt-selectable-foreground-selected);
}

.saltCheckbox-error .saltCheckbox-input:focus-visible + .saltCheckboxIcon {
  outline-color: var(--salt-status-error-foreground-decorative);
  border-color: var(--salt-status-error-borderColor);
  color: var(--salt-status-error-foreground-decorative);
}

.saltCheckbox-warning .saltCheckbox-input:focus-visible + .saltCheckboxIcon {
  outline-color: var(--salt-status-warning-foreground-decorative);
  border-color: var(--salt-status-warning-borderColor);
  color: var(--salt-status-warning-foreground-decorative);
}

/* Styles applied to input element */
.saltCheckbox-input {
  cursor: inherit;
  opacity: 0;
  padding: 0;
  position: absolute;
  z-index: var(--salt-zIndex-default);
}
`;const ne=U("CheckboxGroupContext",void 0);function te(){return h.useContext(ne)}const n=M("saltCheckbox"),ue=h.forwardRef(function({checked:f,className:m,defaultChecked:x,disabled:y,error:C,indeterminate:r,inputProps:g={},inputRef:w,label:I,name:S,onBlur:O,onChange:s,onFocus:F,value:i,validationStatus:R,readOnly:j,...z},G){const N=X();Y({testId:"salt-checkbox",css:oe,window:N});const e=te(),P=S??e?.name,{"aria-describedby":B,"aria-labelledby":E,className:V,onChange:c,...W}=g,D=f??(e?.checkedValues&&i?e.checkedValues.includes(i):f),[k,H]=Q({controlled:D,default:!!x,name:"Checkbox",state:"checked"}),{a11yProps:o,disabled:L,readOnly:_,validationStatus:A}=K(),d=e?.disabled||L||y,t=e?.readOnly||_||j,u=d?void 0:e?.validationStatus??A??R,b=h.useRef(null),$=T(w,b),q=a=>{var v;if(a.nativeEvent.defaultPrevented||t)return;const J=a.target.checked;H(J),s?.(a),c?.(a),e==null||(v=e.onChange)===null||v===void 0||v.call(e,a)};return Z(()=>{b.current!=null&&(b.current.indeterminate=r??!1)},[r]),p.jsxs("label",{className:l(n(),{[n("disabled")]:d,[n("readOnly")]:t,[n("error")]:C,[n(u??"")]:u},m),ref:G,...z,children:[p.jsx("input",{"aria-readonly":t||void 0,"aria-describedby":l(e===void 0?o?.["aria-describedby"]:void 0,B)||void 0,"aria-labelledby":l(e===void 0?o?.["aria-labelledby"]:void 0,E)||void 0,name:P,value:i,checked:k,className:l(n("input"),V),"data-indeterminate":r,defaultChecked:x,disabled:d,readOnly:t,onBlur:O,onChange:q,onFocus:F,type:"checkbox",ref:$,...W}),p.jsx(ee,{checked:k,readOnly:t,indeterminate:r,validationStatus:u,error:C}),I]})});export{ue as C,ne as a};
