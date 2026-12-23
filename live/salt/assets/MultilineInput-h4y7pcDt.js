import{u as dt}from"./useFormFieldProps-BYidiYeV.js";import{S as ut}from"./StatusAdornment-BePgz4zg.js";import{m as ct}from"./makePrefixer-CBS7WdFM.js";import{u as pt}from"./useControlled-C4ZDwDBQ.js";import{u as bt}from"./useForkRef-BO3eHP28.js";import{r as a,u as vt,a as mt,e as It,j as e,c as o}from"./index-DinP48vE.js";var ft=`/* Style applied to the root element */
.saltMultilineInput {
  display: inline-grid;
  grid-template-areas: "start-adornment textarea end-adornment";
  grid-template-columns: min-content 1fr min-content;
  grid-template-rows: 1fr;
  background: var(--multilineInput-background);
  border-radius: var(--salt-palette-corner-weak, 0);
  color: var(--salt-content-primary-foreground);
  font-family: var(--salt-text-fontFamily);
  font-size: var(--salt-text-fontSize);
  line-height: var(--salt-text-lineHeight);
  letter-spacing: var(--salt-text-letterSpacing);
  min-height: var(--salt-size-base);
  min-width: 4em;
  position: relative;
  width: 100%;
  box-sizing: border-box;
  overflow: hidden;
  padding: 0 var(--salt-spacing-100);
}

.saltMultilineInput-wrapper {
  grid-area: textarea;
  overflow: hidden;
  margin: var(--salt-spacing-75) 0;
  display: flex;
}

/* Style applied on hover */
.saltMultilineInput:hover {
  cursor: var(--salt-cursor-text);
}

/* Style applied if \`bordered={true}\` */
.saltMultilineInput-bordered.saltMultilineInput {
  border: var(--salt-size-fixed-100) var(--salt-borderStyle-solid) var(--multilineInput-borderColor);
}

.saltMultilineInput-bordered.saltMultilineInput:hover {
  border-style: var(--salt-borderStyle-solid);
  border-color: var(--multilineInput-borderColor-hover);
}

/* Style applied if focused or active when \`bordered={true}\` */
.saltMultilineInput-bordered.saltMultilineInput-focused,
.saltMultilineInput-bordered.saltMultilineInput-focused:hover {
  border-style: var(--salt-borderStyle-solid);
  border-color: var(--multilineInput-borderColor-active);
}

/* Styling when focused if \`disabled={true}\` or \`readOnly={true}\` when \`bordered={true}\` */
.saltMultilineInput-bordered.saltMultilineInput-readOnly,
.saltMultilineInput-bordered.saltMultilineInput-readOnly:hover {
  border-style: var(--salt-borderStyle-solid);
  border-color: var(--salt-editable-borderColor-readonly);
}

.saltMultilineInput-bordered.saltMultilineInput-disabled,
.saltMultilineInput-bordered.saltMultilineInput-disabled:hover {
  border-style: var(--salt-borderStyle-solid);
  border-color: var(--salt-editable-borderColor-disabled);
}

/* Style for activation indicator */
.saltMultilineInput-activationIndicator {
  left: 0;
  bottom: 0;
  width: 100%;
  position: absolute;
  border-bottom: var(--salt-size-fixed-100) var(--salt-borderStyle-solid) var(--multilineInput-borderColor);
}

.saltMultilineInput:hover .saltMultilineInput-activationIndicator {
  border-bottom-style: var(--salt-borderStyle-solid);
  border-bottom-color: var(--multilineInput-borderColor-hover);
}

.saltMultilineInput-focused .saltMultilineInput-activationIndicator,
.saltMultilineInput-focused:hover .saltMultilineInput-activationIndicator {
  border-bottom: var(--salt-size-fixed-200) var(--salt-borderStyle-solid) var(--multilineInput-borderColor-active);
}

.saltMultilineInput-readOnly .saltMultilineInput-activationIndicator,
.saltMultilineInput-readOnly:hover .saltMultilineInput-activationIndicator {
  border-bottom-style: var(--salt-borderStyle-solid);
  border-bottom-color: var(--salt-editable-borderColor-readonly);
}

.saltMultilineInput-disabled .saltMultilineInput-activationIndicator,
.saltMultilineInput-disabled:hover .saltMultilineInput-activationIndicator {
  border-bottom-style: var(--salt-borderStyle-solid);
  border-bottom-color: var(--salt-editable-borderColor-disabled);
}

.saltMultilineInput-bordered .saltMultilineInput-activationIndicator,
.saltMultilineInput-bordered.saltMultilineInput-readOnly .saltMultilineInput-activationIndicator,
.saltMultilineInput-bordered.saltMultilineInput-disabled:hover .saltMultilineInput-activationIndicator {
  border-bottom-width: 0;
}

.saltMultilineInput-bordered.saltMultilineInput-focused .saltMultilineInput-activationIndicator {
  /* Activation indicator width minus the border from the input. */
  border-bottom-width: var(--salt-size-fixed-100);
}

/* Class applied if \`variant="primary"\` */
.saltMultilineInput-primary {
  --multilineInput-background: var(--salt-editable-primary-background);
  --multilineInput-background-disabled: var(--salt-editable-primary-background-disabled);
  --multilineInput-background-readonly: var(--salt-editable-background-readonly);
  --multilineInput-borderColor: var(--salt-editable-borderColor);
  --multilineInput-borderColor-active: var(--salt-editable-borderColor-active);
  --multilineInput-borderColor-hover: var(--salt-editable-borderColor-hover);
  --multilineInput-outlineColor: var(--salt-focused-outlineColor);
}

/* Class applied if \`variant="secondary"\` */
.saltMultilineInput-secondary {
  --multilineInput-background: var(--salt-editable-secondary-background);
  --multilineInput-background-disabled: var(--salt-editable-secondary-background-disabled);
  --multilineInput-background-readonly: var(--salt-editable-background-readonly);
  --multilineInput-borderColor: var(--salt-editable-borderColor);
  --multilineInput-borderColor-active: var(--salt-editable-borderColor-active);
  --multilineInput-borderColor-hover: var(--salt-editable-borderColor-hover);
  --multilineInput-outlineColor: var(--salt-focused-outlineColor);
}

/* Class applied if \`variant="tertiary"\` */
.saltMultilineInput-tertiary {
  --multilineInput-background: var(--salt-editable-tertiary-background);
  --multilineInput-background-disabled: var(--salt-editable-tertiary-background-disabled);
  --multilineInput-background-readonly: var(--salt-editable-background-readonly);
  --multilineInput-borderColor: var(--salt-editable-borderColor);
  --multilineInput-borderColor-active: var(--salt-editable-borderColor-active);
  --multilineInput-borderColor-hover: var(--salt-editable-borderColor-hover);
  --multilineInput-outlineColor: var(--salt-focused-outlineColor);
}

/* Style applied to input if \`validationState="error"\` */
.saltMultilineInput-error {
  --multilineInput-background: var(--salt-status-error-background);
  --multilineInput-background-readonly: var(--salt-status-error-background);
  --multilineInput-borderColor: var(--salt-status-error-borderColor);
  --multilineInput-borderColor-active: var(--salt-status-error-borderColor);
  --multilineInput-borderColor-hover: var(--salt-status-error-borderColor);
  --multilineInput-outlineColor: var(--salt-status-error-borderColor);
}

/* Style applied to input if \`validationState="warning"\` */
.saltMultilineInput-warning {
  --multilineInput-background: var(--salt-status-warning-background);
  --multilineInput-background-readonly: var(--salt-status-warning-background);
  --multilineInput-borderColor: var(--salt-status-warning-borderColor);
  --multilineInput-borderColor-active: var(--salt-status-warning-borderColor);
  --multilineInput-borderColor-hover: var(--salt-status-warning-borderColor);
  --multilineInput-outlineColor: var(--salt-status-warning-borderColor);
}

/* Style applied to input if \`validationState="success"\` */
.saltMultilineInput-success {
  --multilineInput-background: var(--salt-status-success-background);
  --multilineInput-background-readonly: var(--salt-status-success-background);
  --multilineInput-borderColor: var(--salt-status-success-borderColor);
  --multilineInput-borderColor-active: var(--salt-status-success-borderColor);
  --multilineInput-borderColor-hover: var(--salt-status-success-borderColor);
  --multilineInput-outlineColor: var(--salt-status-success-borderColor);
}

/* Styling when focused */
.saltMultilineInput-focused,
.saltMultilineInput-focused:hover {
  cursor: var(--salt-cursor-text);
  outline: var(--salt-focused-outlineWidth) var(--salt-focused-outlineStyle) var(--multilineInput-outlineColor);
}

/* Style applied if \`readOnly={true}\` */
.saltMultilineInput.saltMultilineInput-readOnly {
  background: var(--multilineInput-background-readonly);
  cursor: var(--salt-cursor-readonly);
}

/* Style applied to input if \`disabled={true}\` */
.saltMultilineInput.saltMultilineInput-disabled,
.saltMultilineInput.saltMultilineInput-disabled:hover {
  background: var(--input-background-disabled);
  cursor: var(--salt-cursor-disabled);
  color: var(--salt-content-primary-foreground-disabled);
}

.saltMultilineInput-disabled .saltMultilineInput-textarea {
  cursor: var(--salt-cursor-disabled);
}

.saltMultilineInput.saltMultilineInput-withAdornmentRow {
  grid-template-areas: "start-adornment textarea" "end-adornment end-adornment";
  grid-template-columns: min-content 1fr;
  grid-template-rows: 1fr auto;
}

/* Style applied to adornment containers */
.saltMultilineInput-endAdornmentContainer,
.saltMultilineInput-startAdornmentContainer {
  align-items: center;
  display: inline-flex;
  min-height: var(--salt-size-base);
  column-gap: var(--salt-spacing-100);
}

/* Style applied to start adornment container */
.saltMultilineInput-startAdornmentContainer {
  align-self: self-start;
  padding-right: var(--salt-spacing-100);
  grid-area: start-adornment;
}

/* Style applied to suffix adornment container */
.saltMultilineInput-suffixAdornments {
  align-self: self-end;
  grid-area: end-adornment;
}

/* Style applied to suffix adornment container when end adornments are provided */
.saltMultilineInput-withAdornmentRow .saltMultilineInput-suffixAdornments {
  display: inline-flex;
  flex-basis: 100%;
  justify-content: flex-end;
}

/* Style applied to end adornment container */
.saltMultilineInput-endAdornmentContainer {
  padding-left: var(--salt-spacing-100);
}

/* Style applied to status adornment container */
.saltMultilineInput-statusAdornmentContainer {
  align-self: self-end;
  display: inline-flex;
  min-height: var(--salt-size-base);
}

/* Style applied to button start adornment if first child */
.saltMultilineInput-startAdornmentContainer .saltButton:first-child {
  margin-left: calc(var(--salt-spacing-50) * -1);
}

/* Style applied to button end adornment if last child */
.saltMultilineInput-endAdornmentContainer .saltButton:last-child {
  margin-right: calc(var(--salt-spacing-50) * -1);
}

/* Style applied to button end adornment if last child */
.saltMultilineInput-readOnly .saltMultilineInput-endAdornmentContainer .saltButton:last-child {
  margin-right: 0;
}

/* Styles for button adornment */
.saltMultilineInput-startAdornmentContainer > .saltButton,
.saltMultilineInput-endAdornmentContainer > .saltButton {
  --saltButton-padding: calc(var(--salt-spacing-50) - var(--button-borderWidth));
  --saltButton-height: calc(var(--salt-size-base) - var(--salt-spacing-100));
  --saltButton-borderRadius: var(--salt-palette-corner-weaker);
}

/* Style applied to inner textarea element */
.saltMultilineInput-textarea {
  appearance: none;
  background: none;
  border: 0;
  color: inherit;
  font: inherit;
  resize: vertical;
  width: 100%;
  padding: 0;
  box-sizing: border-box;
  min-height: 0;
  min-width: 0;
  max-height: 100%;
  overflow: auto;
}

/* Style applied to placeholder */
.saltMultilineInput-textarea::placeholder {
  font-weight: var(--salt-text-fontWeight-lighter);
}

/* Reset in the  class */
.saltMultilineInput-textarea:focus {
  outline: none;
}

/* Style applied to selected text if \`disabled={true}\` */
.saltMultilineInput-disabled .saltMultilineInput-textarea::selection {
  background: none;
}
`;const n=ct("saltMultilineInput"),St=a.forwardRef(function({"aria-activedescendant":w,"aria-expanded":S,"aria-owns":k,bordered:A=!1,className:B,disabled:O,endAdornment:s,id:R,name:F,placeholder:j,readOnly:z,role:N,rows:m=3,startAdornment:I,style:H,textAreaProps:r={},textAreaRef:q,value:f,defaultValue:E=f===void 0?"":void 0,validationStatus:W,variant:D="primary",...L},V){const[g,P]=a.useState(null),T=a.useCallback(t=>{P(t)},[]),_=bt(T,q),$=vt();mt({testId:"salt-multiline-input",css:ft,window:$});const G={"aria-activedescendant":w,"aria-expanded":S,"aria-owns":k},[J,y]=a.useState(!1),{"aria-describedby":K,"aria-labelledby":Q,onBlur:d,onChange:u,onFocus:c,required:U,...X}=r,{a11yProps:{"aria-describedby":Y,"aria-labelledby":Z}={},disabled:tt,readOnly:nt,necessity:h,validationStatus:et}=dt(),l=O||tt,M=z||nt,i=et??W,lt=h?["required","asterisk"].includes(h):U,[C,at]=pt({controlled:f,default:E,name:"MultilineInput",state:"value"}),p=a.useRef(void 0),b=a.useCallback(()=>{const t=g;if(t&&!(p.current!==void 0&&t.style.height!==p.current)){const v=t.style.overflow;t.style.overflow="hidden",t.style.height="auto";const x=`${t.scrollHeight+(t.offsetHeight-t.clientHeight)}px`;t.style.height=x,p.current=x,t.style.overflow=v}},[g]),rt=t=>{const v=t.target.value;at(v),u?.(t),b()};It(()=>{b()},[C,b]);const it=t=>{d?.(t),y(!1)},ot=t=>{c?.(t),y(!0)},st={"--saltMultilineInput-rows":m,...H};return e.jsxs("div",{className:o(n(),n(D),{[n("withAdornmentRow")]:s,[n("bordered")]:A,[n("focused")]:!l&&J,[n("disabled")]:l,[n("readOnly")]:M,[n(i??"")]:i},B),ref:V,style:st,...L,children:[I&&e.jsx("div",{className:n("startAdornmentContainer"),children:I}),e.jsx("div",{className:n("wrapper"),children:e.jsx("textarea",{"aria-describedby":o(Y,K)||void 0,"aria-labelledby":o(Z,Q)||void 0,className:o(n("textarea"),r?.className),disabled:l,id:R,name:F,readOnly:M,ref:_,required:lt,role:N,rows:m,tabIndex:l?-1:0,onBlur:it,onChange:rt,onFocus:l?void 0:ot,placeholder:j,value:C,...G,...X})}),e.jsxs("div",{className:n("suffixAdornments"),children:[!l&&i&&e.jsx("div",{className:n("statusAdornmentContainer"),children:e.jsx(ut,{status:i})}),s&&e.jsx("div",{className:n("endAdornmentContainer"),children:s})]}),e.jsx("div",{className:n("activationIndicator")})]})});export{St as M};
