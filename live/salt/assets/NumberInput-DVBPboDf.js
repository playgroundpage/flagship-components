import{B as en}from"./Button-Bwz4E-OF.js";import{u as Hn}from"./useFormFieldProps-BYidiYeV.js";import{u as Yn}from"./SemanticIconProvider-Co3YmJPe.js";import{S as Jn}from"./StatusAdornment-BePgz4zg.js";import{c as Qn}from"./capitalize-BvaVwY7B.js";import{m as Zn}from"./makePrefixer-CBS7WdFM.js";import{u as $n}from"./useControlled-C4ZDwDBQ.js";import{u as ne}from"./useForkRef-BO3eHP28.js";import{r as s,u as an,a as ee,d as te,j as I,c as F}from"./index-DinP48vE.js";import{u as re}from"./useClassNameInjection-CbDKGic9.js";function ae(e,r){const t=s.useRef(null);s.useEffect(()=>{t.current=e}),s.useEffect(()=>{function o(){t.current!==null&&t.current()}if(r!==null){const i=setInterval(o,r);return()=>clearInterval(i)}},[r])}const G=500,oe=100;function tn(e,r){const[t,o]=s.useState(!1),[i,h]=s.useState(G),b=s.useCallback(()=>{o(!1),h(G)},[]);s.useEffect(()=>{r&&b()},[r,b]);const d=an();s.useEffect(()=>(d&&(d.addEventListener("pointerup",b),d.addEventListener("pointercancel",b),d.addEventListener("blur",b),d.addEventListener("contextmenu",b)),()=>{d&&(d.removeEventListener("pointerup",b),d.removeEventListener("pointercancel",b),d.removeEventListener("blur",b),d.removeEventListener("contextmenu",b))}),[b,d]);const C=s.useCallback(y=>{(y.pointerType==="mouse"&&y.button===0||y.pointerType==="touch"||y.pointerType==="pen")&&(e(y),o(!0))},[e]);return ae(()=>{t&&(e(),i===G&&h(oe))},t?i:null),C}var ue=`/* Styles applied to number container */
.saltNumberInput {
  --numberInput-border: var(--salt-size-fixed-100) var(--salt-borderStyle-solid) var(--numberInput-borderColor);
  --numberInput-borderColor: var(--salt-editable-borderColor);
  --numberInput-borderStyle: var(--salt-borderStyle-solid);
  --numberInput-outlineColor: var(--salt-focused-outlineColor);
  --numberInput-borderWidth: var(--salt-size-fixed-100);
  --numberInput-outline: none;

  align-items: center;
  background: var(--numberInput-background);
  border-radius: var(--salt-palette-corner-weak, 0);
  box-sizing: border-box;
  color: var(--salt-content-primary-foreground);
  display: inline-flex;
  font-family: var(--salt-text-fontFamily);
  font-size: var(--salt-text-fontSize);
  gap: var(--salt-spacing-50);
  height: var(--salt-size-base);
  min-height: var(--salt-size-base);
  min-width: 4em;
  overflow: hidden;
  outline: var(--numberInput-outline);
  padding-left: var(--salt-spacing-100);
  padding-right: var(--salt-spacing-50);
  padding-top: var(--salt-spacing-50);
  padding-bottom: var(--salt-spacing-50);
  position: relative;
  width: 100%;
}

.saltNumberInput:hover {
  --numberInput-borderStyle: var(--salt-borderStyle-solid);
  --numberInput-borderColor: var(--salt-editable-borderColor-hover);

  cursor: var(--salt-cursor-text);
}

.saltNumberInput:active {
  --numberInput-borderColor: var(--salt-editable-borderColor-active);
  --numberInput-borderStyle: var(--salt-borderStyle-solid);
  --numberInput-borderWidth: var(--salt-size-fixed-200);

  background: var(--numberInput-background-active);
}

/* Class applied if \`variant="primary"\` */
.saltNumberInput-primary {
  --numberInput-background: var(--salt-editable-primary-background);
  --numberInput-background-disabled: var(--salt-editable-primary-background-disabled);
  --numberInput-background-readonly: var(--salt-editable-background-readonly);
}

/* Class applied if \`variant="secondary"\` */
.saltNumberInput-secondary {
  --numberInput-background: var(--salt-editable-secondary-background);
  --numberInput-background-disabled: var(--salt-editable-secondary-background-disabled);
  --numberInput-background-readonly: var(--salt-editable-background-readonly);
}

/* Class applied if \`variant="tertiary"\` */
.saltNumberInput-tertiary {
  --numberInput-background: var(--salt-editable-tertiary-background);
  --numberInput-background-disabled: var(--salt-editable-tertiary-background-disabled);
  --numberInput-background-readonly: var(--salt-editable-background-readonly);
}

/* Style applied to input if \`validationState="error"\` */
.saltNumberInput-error,
.saltNumberInput-error:hover {
  --numberInput-background: var(--salt-status-error-background);
  --numberInput-borderColor: var(--salt-status-error-borderColor);
  --numberInput-outlineColor: var(--salt-status-error-borderColor);
  --numberInput-background-readonly: var(--salt-status-error-background);
}

/* Style applied to input if \`validationState="warning"\` */
.saltNumberInput-warning,
.saltNumberInput-warning:hover {
  --numberInput-background: var(--salt-status-warning-background);
  --numberInput-borderColor: var(--salt-status-warning-borderColor);
  --numberInput-outlineColor: var(--salt-status-warning-borderColor);
  --numberInput-background-readonly: var(--salt-status-warning-background);
}

/* Style applied to input if \`validationState="success"\` */
.saltNumberInput-success,
.saltNumberInput-success:hover {
  --numberInput-background: var(--salt-status-success-background);
  --numberInput-borderColor: var(--salt-status-success-borderColor);
  --numberInput-outlineColor: var(--salt-status-success-borderColor);
  --numberInput-background-readonly: var(--salt-status-success-background);
}

/* Style applied to inner input component */
.saltNumberInput-input {
  background: none;
  border: none;
  box-sizing: content-box;
  color: inherit;
  cursor: inherit;
  display: block;
  flex: 1;
  font: inherit;
  letter-spacing: var(--salt-text-letterSpacing);
  line-height: var(--salt-text-lineHeight);
  margin: 0;
  min-width: 0;
  padding: 0;
  text-align: var(--numberInput-textAlign);
  width: 100%;
}

.saltNumberInput-input:focus {
  outline: none;
}

/* Style applied to placeholder text */
.saltNumberInput-input::placeholder {
  color: var(--salt-content-secondary-foreground);
  font-weight: var(--salt-text-fontWeight-lighter);
}

/* Styling when focused */
.saltNumberInput-focused {
  --numberInput-borderColor: var(--numberInput-outlineColor);
  --numberInput-borderWidth: var(--salt-size-fixed-200);

  outline: var(--saltNumberInput-outline, var(--salt-focused-outlineWidth) var(--salt-focused-outlineStyle) var(--numberInput-outlineColor));
}

/* Style applied if \`bordered={true}\` */
.saltNumberInput-bordered {
  --numberInput-border: var(--salt-size-fixed-100) var(--salt-borderStyle-solid) var(--numberInput-borderColor);
  --numberInput-borderWidth: 0;

  border: var(--numberInput-border);
}

/* Style applied if focused or active when \`bordered={true}\` */
.saltNumberInput-bordered.saltNumberInput-focused,
.saltNumberInput-bordered:active {
  --numberInput-borderWidth: var(--salt-size-fixed-200);
}

/* Styling when focused if \`disabled={true}\` or \`readOnly={true}\` when \`bordered={true}\` */
.saltNumberInput-bordered.saltNumberInput-readOnly,
.saltNumberInput-bordered.saltNumberInput-disabled:hover {
  --numberInput-borderWidth: 0;
}

/* Styling when focused and hovered when \`bordered={true}\` */
.saltNumberInput-bordered.saltNumberInput-focused:hover {
  --numberInput-borderColor: var(--salt-editable-borderColor-active);
}

/* Style applied if \`readOnly={true}\` */
.saltNumberInput-readOnly,
.saltNumberInput-bordered.saltNumberInput-readOnly {
  --numberInput-borderColor: var(--salt-editable-borderColor-readonly);
  --numberInput-borderStyle: var(--salt-borderStyle-solid);
  --numberInput-borderWidth: var(--salt-size-fixed-100);

  background: var(--numberInput-background-readonly);
  cursor: var(--salt-cursor-readonly);
}

/* Styling when focused if \`disabled={true}\` */
.saltNumberInput-focused.saltNumberInput-disabled {
  --numberInput-borderWidth: var(--salt-size-fixed-100);
  outline: none;
}

/* Styling when focused if \`readOnly={true}\` */
.saltNumberInput-focused.saltNumberInput-readOnly {
  --numberInput-borderWidth: var(--salt-size-fixed-100);
}

.saltNumberInput:hover.saltNumberInput-readOnly {
  --numberInput-borderColor: var(--salt-editable-borderColor-readonly);
}

/* Style applied to selected input if \`disabled={true}\` */
.saltNumberInput-disabled .saltNumberInput-input::selection {
  background: none;
}

/* Style applied to input if \`disabled={true}\` */
.saltNumberInput-disabled,
.saltNumberInput-disabled:hover,
.saltNumberInput-disabled:active {
  --numberInput-borderColor: var(--salt-editable-borderColor-disabled);
  --numberInput-borderStyle: var(--salt-borderStyle-solid);
  --numberInput-borderWidth: var(--salt-size-fixed-100);

  background: var(--numberInput-background-disabled);
  cursor: var(--salt-cursor-disabled);
  color: var(--saltNumberInput-color-disabled, var(--salt-content-primary-foreground-disabled));
}

/* Style applied to start adornments */
.saltNumberInput-startAdornmentContainer {
  align-items: center;
  display: inline-flex;
  padding-right: var(--salt-spacing-100);
  column-gap: var(--salt-spacing-100);
}

/* Style applied to end adornments */
.saltNumberInput-endAdornmentContainer {
  align-items: center;
  display: inline-flex;
  padding-left: var(--salt-spacing-100);
  column-gap: var(--salt-spacing-100);
}

.saltNumberInput-startAdornmentContainer {
  margin-left: calc(var(--salt-spacing-50) * -1);
}

.saltNumberInput-startAdornmentContainer > .saltButton,
.saltNumberInput-endAdornmentContainer > .saltButton {
  --saltButton-padding: calc(var(--salt-spacing-50) - var(--button-borderWidth));
  --saltButton-height: calc(var(--salt-size-base) - var(--salt-spacing-100));
  --saltButton-borderRadius: var(--salt-palette-corner-weaker);
}

.saltNumberInput-inputTextAlignLeft {
  --numberInput-textAlign: left;
}

.saltNumberInput-inputTextAlignCenter {
  --numberInput-textAlign: center;
}

.saltNumberInput-inputTextAlignRight {
  --numberInput-textAlign: right;
}

/* --- Buttons --- */

/* Styles applied to number buttons container */
.saltNumberInput-buttonContainer {
  --numberInput-buttonGap: var(--salt-spacing-fixed-200);
  display: flex;
  flex-direction: column;
  gap: var(--numberInput-buttonGap);
  justify-content: center;
}

.saltNumberInput-hiddenButtons .saltNumberInput-buttonContainer {
  display: none;
}

.saltNumberInput-activationIndicator {
  left: 0;
  bottom: 0;
  width: 100%;
  position: absolute;
  border-bottom: var(--salt-size-fixed-100) var(--salt-borderStyle-solid) var(--numberInput-borderColor);
}

.saltNumberInput-focused .saltNumberInput-activationIndicator {
  border-bottom: var(--salt-size-fixed-200) var(--salt-borderStyle-solid) var(--salt-editable-borderColor-active);
}

.saltNumberInput-bordered.saltNumberInput-focused .saltNumberInput-activationIndicator {
  /* Activation indicator width minus the border from the number input. */
  border-bottom-width: var(--salt-size-fixed-100);
}

.saltNumberInput-bordered .saltNumberInput-activationIndicator,
.saltNumberInput-readOnly.saltNumberInput-focused .saltNumberInput-activationIndicator {
  border-bottom-width: 0;
}

.saltNumberInput-increment {
  --saltButton-borderRadius: var(--salt-palette-corner-weaker, 0) var(--salt-palette-corner-weaker, 0) 0 0;
}

.saltNumberInput-decrement {
  --saltButton-borderRadius: 0 0 var(--salt-palette-corner-weaker, 0) var(--salt-palette-corner-weaker, 0);
}

/* Styles applied to number buttons */
.saltNumberInput-increment,
.saltNumberInput-decrement {
  --saltButton-height: calc((var(--salt-size-base) - (var(--salt-spacing-50) * 2) - var(--salt-size-fixed-200)) / 2);
  --saltButton-padding: calc(var(--salt-spacing-50) - var(--button-borderWidth));
}
`;const l=Zn("saltNumberInput"),le=(e,r,t)=>{if(typeof e=="string"&&!e.length)return!0;const o=typeof e=="string"?Number.parseFloat(e):e;return Number.isNaN(o)||o>t||o<r};function rn(e){const r=String(e);if(r.includes("e")||r.includes("E")){const[t,o]=r.split(/[eE]/),i=(t.split(".")[1]||"").length-Number.parseInt(o,10);return Math.max(0,i)}return r.includes(".")?r.split(".")[1].length:0}const se=e=>/^[+-]?(\d+(\.\d*)?|\.\d*)?$/.test(e),ie=(e,r,t,o)=>{const i=o(e)??0,h=r*t;return String(i-h)},de=(e,r,t,o)=>{const i=o(e)??0,h=r*t;return String(i+h)},be=(e,r)=>{const t=e.trim();if(!t.length)return"";const o=Number.parseFloat(t),i=Number.isNaN(o)?t:o.toFixed(r);return String(i)},ce=(e,r)=>{const t=e.trim();if(!t.length)return null;if(t==="."||t==="+"||t==="-")return 0;const o=Number.parseFloat(e).toFixed(r);return Number.parseFloat(o)},Se=s.forwardRef(function(r,t){const{className:o,props:i}=re("saltNumberInput",r),{"aria-valuetext":h,bordered:b,clamp:d,step:C=1,stepMultiplier:y=2,value:R,defaultValue:q,decimalScale:K=Math.max(rn(R??q??0),rn(C)),disabled:on,emptyReadOnlyMarker:un="—",endAdornment:U,format:X=n=>be(n,K),hideButtons:ln,id:sn,pattern:H=se,inputProps:dn={},inputRef:bn,max:x=Number.MAX_SAFE_INTEGER,min:S=Number.MIN_SAFE_INTEGER,name:cn,onBlur:z,onChange:g,onMouseUp:V,onNumberChange:P,parse:k=n=>ce(n,K),placeholder:pn,readOnly:mn,startAdornment:Y,decrement:vn=(n,a,v)=>ie(n,a,v,k),increment:In=(n,a,v)=>de(n,a,v,k),textAlign:fn="left",validationStatus:gn,variant:Nn="primary",...hn}=i,yn=an();ee({testId:"salt-number-input",css:ue,window:yn});const{a11yProps:{"aria-describedby":xn,"aria-labelledby":Sn}={},disabled:kn,readOnly:Cn,necessity:J,validationStatus:wn}=Hn(),w=on||kn,c=mn||Cn,A=wn??gn,En=te(sn),E=s.useRef(null),An=ne(bn,E),{"aria-describedby":Dn,"aria-labelledby":Bn,className:Fn,onBlur:M,onFocus:O,required:Rn,onKeyDown:T,...zn}=dn,Vn=J?["required","asterisk"].includes(J):Rn,[W,Q]=s.useState(!1),[Pn,D]=s.useState(!1),{DecreaseIcon:Mn,IncreaseIcon:On}=Yn(),[p,j]=$n({controlled:R!==void 0?String(R):void 0,default:String(q??""),name:"NumberInput",state:"value"}),Z=s.useRef(p),B=(n,a,v)=>{let u=a;u!==null&&!Number.isNaN(u)?(u=Math.max(Number.MIN_SAFE_INTEGER,Math.min(Number.MAX_SAFE_INTEGER,u)),d&&(u=Math.max(S,Math.min(x,u)))):u=null;const N=u!==null?X(String(u)):v;N!==p&&(j(N),g?.(n,N)),Z.current!==N&&(P?.(n,u),Z.current=N)},Tn=n=>{Q(!1),z?.(n)},Wn=n=>{D(!1),M?.(n);const a=k(p);B(n,a,p)},jn=n=>{D(!1),O?.(n)},Ln=n=>{const a=n.currentTarget.value;if(!a.length){j(""),g?.(n,"");return}!H||H(a)?(D(!0),g?.(n,n.target.value),j(a)):n.preventDefault()};let m=k(p)??0;m=Math.max(Number.MIN_SAFE_INTEGER,Math.min(Number.MAX_SAFE_INTEGER,m)),d&&(m=Math.max(S,Math.min(x,m)));const L=(n,a)=>{const v=k(p)??0;if(Number.isNaN(v))return;const u=vn(String(v),C,a?y:1),N=k(u);B(n??null,N,u)},_n=tn(L,m<=S),_=(n,a)=>{const v=k(p)??0;if(Number.isNaN(v))return;const u=In(String(v),C,a?y:1),N=k(u);B(n??null,N,u)},Gn=tn(_,m>=x);s.useEffect(()=>{if(W){var n;(n=E.current)===null||n===void 0||n.focus()}},[W]);const qn=n=>{switch(n.key){case"ArrowUp":{n.preventDefault();const a=n.shiftKey;_(n,a);break}case"ArrowDown":{n.preventDefault();const a=n.shiftKey;L(n,a);break}case"Home":n.preventDefault(),B(n,S,String(S));break;case"End":n.preventDefault(),B(n,x,String(x));break;case"PageUp":n.preventDefault(),_(n,!0);break;case"PageDown":n.preventDefault(),L(n,!0)}T?.(n)},Kn=(n,a)=>{n.preventDefault(),a?E.current&&E.current.select():(D(!1),Gn(n))},Un=(n,a)=>{n.preventDefault(),a?E.current&&E.current.select():(D(!1),_n(n))},Xn=n=>{Q(!0),V?.(n)};let f;Pn?f=p:p?.length?f=X(Number.isNaN(m)?p:String(m)):f="";const $=w||m-C<S,nn=w||m+C>x;return I.jsxs("div",{className:F(l(),l(Nn),{[l("focused")]:W,[l("disabled")]:w,[l("readOnly")]:c,[l("hiddenButtons")]:ln,[l(A||"")]:A,[l("bordered")]:b},o),onBlur:Tn,onMouseUp:Xn,...hn,ref:t,children:[Y&&I.jsx("div",{className:l("startAdornmentContainer"),children:Y}),I.jsx("input",{"aria-describedby":F(xn,Dn)||void 0,"aria-labelledby":F(Sn,Bn)||void 0,"aria-invalid":!c&&f.length?le(m,S,x)||A==="error":void 0,className:F(l("input"),l(`inputTextAlign${Qn(fn)}`),Fn),disabled:w,name:cn,onBlur:Wn,onChange:Ln,onFocus:jn,onKeyDown:c?void 0:qn,placeholder:pn,readOnly:c,"aria-readonly":c?"true":void 0,ref:An,required:Vn,"aria-valuemax":!c&&f.length?x:void 0,"aria-valuemin":!c&&f.length?S:void 0,"aria-valuenow":c?void 0:m,"aria-valuetext":c?void 0:f.length?h??f:"Empty",role:c?"textbox":"spinbutton",tabIndex:w?-1:0,value:c&&f.length===0?un:f,...zn}),I.jsx("div",{className:l("activationIndicator")}),!w&&A&&I.jsx(Jn,{status:A,id:En}),U&&I.jsx("div",{className:l("endAdornmentContainer"),children:U}),!c&&I.jsxs("div",{className:F(l("buttonContainer")),children:[I.jsx(en,{"aria-hidden":!0,appearance:"transparent",tabIndex:-1,disabled:nn,className:l("increment"),onPointerDown:n=>Kn(n,nn),children:I.jsx(On,{"aria-hidden":!0})}),I.jsx(en,{"aria-hidden":!0,appearance:"transparent",tabIndex:-1,disabled:$,className:l("decrement"),onPointerDown:n=>Un(n,$),children:I.jsx(Mn,{"aria-hidden":!0})})]})]})});export{Se as N};
