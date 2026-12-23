import{B as vn}from"./Button-Bwz4E-OF.js";import{u as Xt}from"./useFormFieldProps-BYidiYeV.js";import{u as bn,d as fn,L as gn,i as In,a as hn,c as yn}from"./Option-DKycd2qg.js";import{O as mn}from"./OptionList-DKCfb6xN.js";import{P as Cn}from"./Pill-ejPUIbC-.js";import{u as Yt}from"./SemanticIconProvider-Co3YmJPe.js";import{S as Pn}from"./StatusAdornment-BePgz4zg.js";import{m as Zt}from"./makePrefixer-CBS7WdFM.js";import{u as $t}from"./useControlled-C4ZDwDBQ.js";import{u as Pt}from"./useForkRef-BO3eHP28.js";import{r as b,e as Ut,u as _t,a as xn,d as Ht,j as l,c as G}from"./index-DinP48vE.js";import{u as wn}from"./useResizeObserver-Drzp4yCl.js";import{u as pt}from"./useEventCallback-BJzKvH_1.js";import{u as Sn}from"./useFloatingUI-Vfb-ydXl.js";import{u as kn}from"./useClassNameInjection-CbDKGic9.js";import{o as On,s as Bn,f as An,u as Fn,a as Dn,b as Ln,c as jn}from"./floating-ui.react-Cfuja7BZ.js";function Rn(o){const[P,O]=b.useState(o),c=b.useRef(null),d=pt(()=>{if(!c.current)return;const f=c.current.next();if(f.done){c.current=null;return}P===f.value?d():O(f.value)});return Ut(()=>{c.current&&d()}),[P,pt(f=>{c.current=f(P),d()})]}var Nn=`/* Style applied to the root element */
.saltPillInput {
  align-items: center;
  background: var(--saltPillInput-background, var(--pillInput-background));
  border-radius: var(--salt-palette-corner-weak, 0);
  color: var(--saltPillInput-color, var(--salt-content-primary-foreground));
  display: inline-flex;
  font-family: var(--salt-text-fontFamily);
  font-size: var(--saltPillInput-fontSize, var(--salt-text-fontSize));
  line-height: var(--saltPillInput-lineHeight, var(--salt-text-lineHeight));
  letter-spacing: var(--salt-text-letterSpacing);
  min-height: var(--saltPillInput-minHeight, var(--salt-size-base));
  min-width: var(--saltPillInput-minWidth, 4em);
  padding-left: var(--saltPillInput-paddingLeft, var(--salt-spacing-100));
  padding-right: var(--saltPillInput-paddingRight, var(--salt-spacing-100));
  position: relative;
  width: 100%;
  box-sizing: border-box;
  overflow: hidden;
}

.saltPillInput-truncate {
  height: var(--salt-size-base);
}

.saltPillInput-truncate .saltPillInput-inputWrapper {
  flex-wrap: nowrap;
}

.saltPillInput:hover {
  cursor: var(--salt-cursor-text);
}

/* Style applied if \`bordered={true}\` */
.saltPillInput-bordered.saltPillInput {
  --pillInput-borderWidth: var(--salt-size-fixed-100);
  border: var(--pillInput-borderWidth) var(--salt-borderStyle-solid) var(--pillInput-borderColor);
}

.saltPillInput-bordered.saltPillInput:hover {
  border-style: var(--salt-borderStyle-solid);
  border-color: var(--pillInput-borderColor-hover);
}

/* Style applied if focused or active when \`bordered={true}\` */
.saltPillInput-bordered.saltPillInput-focused,
.saltPillInput-bordered.saltPillInput-focused:hover {
  border-style: var(--salt-borderStyle-solid);
  border-color: var(--pillInput-borderColor-active);
}

.saltPillInput-bordered.saltPillInput-readOnly,
.saltPillInput-bordered.saltPillInput-readOnly:hover {
  border-style: var(--salt-borderStyle-solid);
  border-color: var(--salt-editable-borderColor-readonly);
}

.saltPillInput-bordered.saltPillInput-disabled,
.saltPillInput-bordered.saltPillInput-disabled:hover {
  border-style: var(--salt-borderStyle-solid);
  border-color: var(--salt-editable-borderColor-disabled);
}

.saltPillInput-activationIndicator {
  left: 0;
  bottom: 0;
  width: 100%;
  position: absolute;
  border-bottom: var(--salt-size-fixed-100) var(--salt-borderStyle-solid) var(--pillInput-borderColor);
}

.saltPillInput:hover .saltPillInput-activationIndicator {
  border-bottom-style: var(--salt-borderStyle-solid);
  border-bottom-color: var(--pillInput-borderColor-hover);
}

.saltPillInput-focused .saltPillInput-activationIndicator,
.saltPillInput-focused:hover .saltPillInput-activationIndicator {
  border-bottom: var(--salt-size-fixed-200) var(--salt-borderStyle-solid) var(--pillInput-borderColor-active);
}

.saltPillInput-readOnly .saltPillInput-activationIndicator,
.saltPillInput-readOnly:hover .saltPillInput-activationIndicator {
  border-bottom-style: var(--salt-borderStyle-solid);
  border-bottom-color: var(--salt-editable-borderColor-readonly);
}

.saltPillInput-disabled .saltPillInput-activationIndicator,
.saltPillInput-disabled:hover .saltPillInput-activationIndicator {
  border-bottom-style: var(--salt-borderStyle-solid);
  border-bottom-color: var(--salt-editable-borderColor-disabled);
}

.saltPillInput-bordered .saltPillInput-activationIndicator,
.saltPillInput-bordered.saltPillInput-readOnly .saltPillInput-activationIndicator,
.saltPillInput-bordered.saltPillInput-disabled:hover .saltPillInput-activationIndicator {
  border-bottom-width: 0;
}

.saltPillInput-bordered.saltPillInput-focused .saltPillInput-activationIndicator {
  border-bottom-width: calc(var(--salt-size-fixed-200) - var(--pillInput-borderWidth));
}

/* Class applied if \`variant="primary"\` */
.saltPillInput-primary {
  --pillInput-background: var(--salt-editable-primary-background);
  --pillInput-background-disabled: var(--salt-editable-primary-background-disabled);
  --pillInput-background-readonly: var(--salt-editable-background-readonly);
  --pillInput-borderColor: var(--salt-editable-borderColor);
  --pillInput-borderColor-active: var(--salt-editable-borderColor-active);
  --pillInput-borderColor-hover: var(--salt-editable-borderColor-hover);
  --pillInput-outlineColor: var(--salt-focused-outlineColor);
}

/* Class applied if \`variant="secondary"\` */
.saltPillInput-secondary {
  --pillInput-background: var(--salt-editable-secondary-background);
  --pillInput-background-disabled: var(--salt-editable-secondary-background-disabled);
  --pillInput-background-readonly: var(--salt-editable-background-readonly);
  --pillInput-borderColor: var(--salt-editable-borderColor);
  --pillInput-borderColor-active: var(--salt-editable-borderColor-active);
  --pillInput-borderColor-hover: var(--salt-editable-borderColor-hover);
  --pillInput-outlineColor: var(--salt-focused-outlineColor);
}

/* Class applied if \`variant="tertiary"\` */
.saltPillInput-tertiary {
  --pillInput-background: var(--salt-editable-tertiary-background);
  --pillInput-background-disabled: var(--salt-editable-tertiary-background-disabled);
  --pillInput-background-readonly: var(--salt-editable-background-readonly);
  --pillInput-borderColor: var(--salt-editable-borderColor);
  --pillInput-borderColor-active: var(--salt-editable-borderColor-active);
  --pillInput-borderColor-hover: var(--salt-editable-borderColor-hover);
  --pillInput-outlineColor: var(--salt-focused-outlineColor);
}

/* Style applied to input if \`validationState="error"\` */
.saltPillInput-error {
  --pillInput-background: var(--salt-status-error-background);
  --pillInput-background-readonly: var(--salt-status-error-background);
  --pillInput-borderColor: var(--salt-status-error-borderColor);
  --pillInput-borderColor-active: var(--salt-status-error-borderColor);
  --pillInput-borderColor-hover: var(--salt-status-error-borderColor);
  --pillInput-outlineColor: var(--salt-status-error-borderColor);
}

/* Style applied to input if \`validationState="warning"\` */
.saltPillInput-warning {
  --pillInput-background: var(--salt-status-warning-background);
  --pillInput-background-readonly: var(--salt-status-warning-background);
  --pillInput-borderColor: var(--salt-status-warning-borderColor);
  --pillInput-borderColor-active: var(--salt-status-warning-borderColor);
  --pillInput-borderColor-hover: var(--salt-status-warning-borderColor);
  --pillInput-outlineColor: var(--salt-status-warning-borderColor);
}

/* Style applied to input if \`validationState="success"\` */
.saltPillInput-success {
  --pillInput-background: var(--salt-status-success-background);
  --pillInput-background-readonly: var(--salt-status-success-background);
  --pillInput-borderColor: var(--salt-status-success-borderColor);
  --pillInput-borderColor-active: var(--salt-status-success-borderColor);
  --pillInput-borderColor-hover: var(--salt-status-success-borderColor);
  --pillInput-outlineColor: var(--salt-status-success-borderColor);
}

/* Styling when focused */
.saltPillInput-focused,
.saltPillInput-focused:hover {
  cursor: var(--salt-cursor-text);
  outline: var(--saltPillInput-outline, var(--salt-focused-outlineWidth) var(--salt-focused-outlineStyle) var(--pillInput-outlineColor));
}

/* Style applied if \`readOnly={true}\` */
.saltPillInput.saltPillInput-readOnly {
  background: var(--pillInput-background-readonly);
  cursor: var(--salt-cursor-readonly);
}

/* Styling when focused if \`disabled={true}\` */
.saltPillInput-disabled,
.saltPillInput-disabled:hover {
  background: var(--pillInput-background-disabled);
  cursor: var(--salt-cursor-disabled);
  color: var(--saltPillInput-color-disabled, var(--salt-content-primary-foreground-disabled));
}

/* Style applied to start adornments */
.saltPillInput-startAdornmentContainer {
  align-items: center;
  display: inline-flex;
  padding-right: var(--salt-spacing-100);
  column-gap: var(--salt-spacing-100);
}

/* Style applied to end adornments */
.saltPillInput-endAdornmentContainer {
  align-items: center;
  display: inline-flex;
  padding-left: var(--salt-spacing-50);
  padding-top: var(--salt-spacing-50);
  column-gap: var(--salt-spacing-100);
  align-self: flex-start;
}

.saltPillInput-statusAdornmentContainer {
  align-self: flex-start;
  display: inline-flex;
  align-items: center;
  height: var(--salt-size-base);
}

.saltPillInput-readOnly .saltPillInput-startAdornmentContainer {
  margin-left: var(--salt-spacing-50);
}

.saltPillInput-startAdornmentContainer .saltButton ~ .saltButton {
  margin-left: calc(-1 * var(--salt-spacing-50));
}

.saltPillInput-endAdornmentContainer .saltButton ~ .saltButton {
  margin-left: calc(-1 * var(--salt-spacing-50));
}

.saltPillInput-startAdornmentContainer .saltButton:first-child {
  margin-left: calc(var(--salt-spacing-50) * -1);
}

.saltPillInput-endAdornmentContainer .saltButton:last-child {
  margin-right: calc(var(--salt-spacing-50) * -1);
}

.saltPillInput-startAdornmentContainer > .saltButton,
.saltPillInput-endAdornmentContainer > .saltButton {
  --saltButton-padding: calc(var(--salt-spacing-50) - var(--button-borderWidth));
  --saltButton-height: calc(var(--salt-size-base) - var(--salt-spacing-100));
  --saltButton-borderRadius: var(--salt-palette-corner-weaker);
}

.saltPillInput-inputWrapper {
  display: flex;
  gap: var(--salt-spacing-50);
  align-items: center;
  flex: 1;
  padding: var(--salt-spacing-50) 0;
  flex-wrap: wrap;
  max-height: inherit;
  height: inherit;
  overflow-y: auto;
  box-sizing: border-box;
}

.saltPillInput-bordered > .saltPillInput-endAdornmentContainer {
  padding-top: calc(var(--salt-spacing-50) - var(--pillInput-borderWidth));
}

.saltPillInput-bordered > .saltPillInput-inputWrapper {
  padding: calc(var(--salt-spacing-50) - var(--pillInput-borderWidth)) 0;
}

.saltPillInput-pillList {
  display: contents;
}

.saltPillInput-pillList div[role="listitem"] {
  display: inline;
}

.saltPillInput-overflowIndicator {
  width: calc(var(--salt-size-base) - var(--salt-spacing-100));
  height: calc(var(--salt-size-base) - var(--salt-spacing-100));
  display: flex;
  align-items: center;
  justify-content: center;
}

/* Style applied to inner input component */
.saltPillInput-input {
  background: none;
  border: none;
  box-sizing: content-box;
  color: inherit;
  cursor: inherit;
  display: block;
  flex: 1;
  font: inherit;
  height: 100%;
  letter-spacing: var(--saltPillInput-letterSpacing, var(--salt-text-letterSpacing));
  margin: 0;
  min-width: 0;
  overflow: hidden;
  padding: 0;
  text-align: var(--pillInput-textAlign, left);
  width: 100%;
}

/* Reset in the  class */
.saltPillInput-input:focus {
  outline: none;
}

/* Style applied to selected input if \`disabled={true}\` */
.saltPillInput-disabled .saltPillInput-input::selection {
  background: none;
}

/* Style applied to placeholder text */
.saltPillInput-input::placeholder {
  color: var(--salt-content-secondary-foreground);
  font-weight: var(--salt-text-fontWeight-lighter);
}
`;function Vn({pills:o,enable:P}){const O=b.useRef(null),[c,d]=Rn(o.length),f=_t(),j=b.useCallback(()=>{if(!P)return;const x=g=>{const I=O.current;if(I&&f){const B=Array.from(I.querySelectorAll('[role="listitem"]')),m=I.getBoundingClientRect().width,z=Number.parseInt(f.getComputedStyle(I).gap,10),A=I.querySelector("[data-overflowindicator]");let a=0,p=0;if(A){const R=B.pop();if(R){const F=R.getBoundingClientRect().width;a+=F+z}}for(const R of B){const F=R.getBoundingClientRect().width;if(a+=F+z,Math.round(a)<=Math.round(m))p++;else break}return p}return g};d(function*(){yield o.length;const g=x(o.length),I=g<o.length&&g>0;yield g,I&&(yield x(g))})},[o,d,P,f]);return Ut(()=>{j()},[j]),wn({ref:O,onResize:j}),{pillListRef:O,visibleCount:c,visiblePills:P?o.slice(0,c):o}}const v=Zt("saltPillInput");function Qt(o){return o==null||o===""||Array.isArray(o)&&o.length===0}const zn=b.forwardRef(function({"aria-activedescendant":P,"aria-expanded":O,"aria-owns":c,className:d,disabled:f,emptyReadOnlyMarker:j="—",endAdornment:x,hidePillClose:g,id:I,inputProps:B={},inputRef:m,name:z,placeholder:A,pills:a=[],onPillRemove:p,readOnly:R,role:F,startAdornment:K,style:vt,textAlign:E="left",value:w,defaultValue:S=w===void 0?"":void 0,validationStatus:H,variant:$="primary",truncate:J,bordered:U=!1,...xt},_){const wt=_t(),{OverflowIcon:St,CloseIcon:kt}=Yt();xn({testId:"salt-pill-input",css:Nn,window:wt});const{a11yProps:{"aria-describedby":Ot,"aria-labelledby":bt}={},disabled:Bt,readOnly:At,necessity:ft,validationStatus:Ft}=Xt(),Q={"aria-activedescendant":P,"aria-expanded":O,"aria-owns":c},r=f||Bt,N=R||At,X=Ft??H,[W,tt]=b.useState(!1),[e,D]=b.useState(-1),i=N&&Qt(w),Y=N&&Qt(S),nt=w===void 0?void 0:i?j:w,gt=Y?j:S,{"aria-describedby":et,"aria-labelledby":It,onBlur:lt,onFocus:at,onChange:rt,required:Dt,onKeyDown:L,...ht}=B,Lt=ft?["required","asterisk"].includes(ft):Dt,[jt,M]=$t({controlled:nt,default:gt,name:"Input",state:"value"}),{visiblePills:V,pillListRef:yt}=Vn({pills:a,enable:J&&a.length>0}),ot=Ht(I),mt=`${ot}-optionsList`,k=b.useRef([]),q=b.useRef(null),Rt=Pt(q,m),Ct=n=>{const u=n.target.value;M(u),rt?.(n)},Nt=n=>{const u=n.currentTarget;if(u.selectionStart===0&&u.selectionEnd===0){const h=a.length-1;if(n.key==="Backspace"&&a[h])n.preventDefault(),p?.(n,h);else if(n.key==="ArrowLeft"){var s;n.preventDefault(),(s=k.current[h])===null||s===void 0||s.focus()}}L?.(n)},Z=n=>{const u=n.currentTarget,s=Number(u.dataset.index);if(n.key==="ArrowLeft"){var h;n.preventDefault(),(h=k.current[s-1])===null||h===void 0||h.focus()}else if(n.key==="ArrowRight")if(n.preventDefault(),s===a.length-1){var it;q==null||(it=q.current)===null||it===void 0||it.focus()}else{var st;(st=k.current[s+1])===null||st===void 0||st.focus()}else if(n.key==="Delete"||n.key==="Backspace")if(n.preventDefault(),p?.(n,s),a.length===1){var dt;(dt=q.current)===null||dt===void 0||dt.focus()}else if(s===a.length-1){var ut;(ut=k.current[a.length-2])===null||ut===void 0||ut.focus()}else{var ct;(ct=k.current[s])===null||ct===void 0||ct.focus()}},T=n=>{var u;if(!g){const s=n.currentTarget,h=Number(s.dataset.index);p?.(n,h)}(u=q.current)===null||u===void 0||u.focus()},Vt=n=>{lt?.(n),tt(!1)},zt=n=>{at?.(n),tt(!0)},Wt={"--input-textAlign":E,...vt};return l.jsxs("div",{className:G(v(),v($),{[v("focused")]:!r&&W,[v("disabled")]:r,[v("readOnly")]:N,[v("truncate")]:J,[v(X??"")]:X,[v("bordered")]:U},d),ref:_,style:Wt,...xt,children:[K&&l.jsx("div",{className:v("startAdornmentContainer"),children:K}),l.jsxs("div",{className:v("inputWrapper"),ref:yt,children:[l.jsxs("div",{role:"list",className:v("pillList"),"aria-labelledby":G(bt,mt),"aria-label":"Selected Options",id:mt,children:[V?.map((n,u)=>l.jsx("div",{role:"listitem",children:l.jsxs(Cn,{"data-index":u,disabled:r,"aria-label":g?n:`Remove ${n}`,ref:s=>{s?k.current[u]=s:k.current=k.current.filter(h=>h!==s)},onFocus:()=>D(u),onKeyDown:Z,onClick:T,tabIndex:u===(e>=0&&e<V.length?e:0)?0:-1,children:[n,!g&&l.jsx(kt,{"aria-hidden":!0})]})},n)),V.length<a.length&&l.jsx("div",{role:"listitem",children:l.jsx("div",{"data-overflowindicator":!0,className:v("overflowIndicator"),children:l.jsx(St,{"aria-hidden":!0})})})]}),l.jsx("input",{"aria-describedby":G(Ot,et)||void 0,"aria-labelledby":G(bt,It)||void 0,autoComplete:"off",className:G(v("input"),B?.className),disabled:r,id:ot,name:z,readOnly:N,ref:Rt,role:F,tabIndex:r?-1:0,onBlur:Vt,onChange:Ct,onFocus:r?void 0:zt,onKeyDown:Nt,placeholder:A,value:jt,...Q,...ht,required:Lt})]}),!r&&X&&l.jsx("div",{className:v("statusAdornmentContainer"),children:l.jsx(Pn,{status:X})}),x&&l.jsx("div",{className:v("endAdornmentContainer"),children:x}),l.jsx("div",{className:v("activationIndicator")})]})});function Wn(o){const{open:P,defaultOpen:O,onOpenChange:c,multiselect:d,defaultSelected:f,selected:j,onSelectionChange:x,disabled:g,readOnly:I,valueToString:B,value:m,defaultValue:z}=o,A=bn({open:P,defaultOpen:O,onOpenChange:c,multiselect:d,defaultSelected:f,selected:j,onSelectionChange:x,disabled:g,readOnly:I,valueToString:B}),{selectedState:a,setSelectedState:p}=A,[R,F]=$t({controlled:m,default:z??(a.length===1&&!d?A.valueToString(a[0]):z),name:"ComboBox",state:"value"}),K=pt((E,w)=>{const S=A.select(E,w);S&&F(d?"":A.valueToString(S.value))});return{...A,select:K,valueState:R,setValueState:F,removePill:(E,w)=>{if(!d||g||I)return;let S;a.includes(w)?S=a.filter(H=>H!==w):S=a.concat([w]),p(S),F(""),x?.(E,S)}}}const Et=Zt("saltComboBox"),ne=b.forwardRef(function(P,O){var c,d;const{className:f,props:j}=kn("saltComboBox",P),{children:x,disabled:g,endAdornment:I,readOnly:B,multiselect:m,selectOnTab:z=!m,onSelectionChange:A,selected:a,defaultSelected:p,defaultOpen:R,onOpenChange:F,onChange:K,open:vt,inputRef:E,inputProps:w,variant:S="primary",onKeyDown:H,onFocus:$,onBlur:J,value:U,defaultValue:xt,valueToString:_=fn,truncate:wt,bordered:St=!1,OverlayProps:kt,...Ot}=j,{CollapseIcon:bt,ExpandIcon:Bt}=Yt(),{a11yProps:{"aria-labelledby":At}={},disabled:ft,readOnly:Ft}=Xt(),Q=!!g||ft,r=!!B||Ft,N=b.useRef(null),X=Pt(N,E),W=b.useRef(!1),tt=Wn({open:vt,defaultOpen:R,onOpenChange:F,multiselect:m,defaultSelected:p,selected:a,onSelectionChange:A,value:U,defaultValue:xt,disabled:Q,readOnly:r,valueToString:_}),{activeState:e,setActive:D,openState:i,setOpen:Y,openKey:nt,getOptionsMatching:gt,getFirstOption:et,getLastOption:It,getOptionAfter:lt,getOptionBefore:at,getOptionPageAbove:rt,getOptionPageBelow:Dt,selectedState:L,select:ht,clear:Lt,focusVisibleState:jt,setFocusVisibleState:M,focusedState:V,setFocusedState:yt,listRef:ot,setListRef:mt,valueState:k,setValueState:q,removePill:Rt,subscribeToOptionChanges:Ct}=tt,Nt=(t,y,C)=>{const pn=C==="focus"&&t;if(C==="focus"&&yt(t),C==="focus"&&!t&&M(!1),!(r||pn)&&(Y(t),t)){var qt;(qt=N.current)===null||qt===void 0||qt.focus()}},Z=b.Children.toArray(x).filter(Boolean).length>0,T=i&&!r&&Z,{x:Vt,y:zt,strategy:Wt,elements:n,floating:u,reference:s,context:h}=Sn({open:T,onOpenChange:Nt,placement:"bottom-start",strategy:"fixed",middleware:[On(1),Bn({apply({rects:t,elements:y,availableHeight:C}){y.floating.style.setProperty("--overlay-minWidth",`${t.reference.width}px`),y.floating.style.setProperty("--overlay-maxHeight",`max(calc((var(--salt-size-base) + var(--salt-spacing-100)) * 5), calc(${C}px - var(--salt-spacing-100)))`)}}),An({fallbackStrategy:"initialPlacement"})]}),{getReferenceProps:it,getFloatingProps:st}=Fn([Dn(h),Ln(h),jn(h,{keyboardHandlers:!1,toggle:!1})]),dt=Pt(s,O),ut=t=>{r||(t.stopPropagation(),M(!1),Y(!i,"manual"))},ct=()=>{var t;(t=N.current)===null||t===void 0||t.focus()},tn=t=>{if(H?.(t),t.repeat||(W.current=!1),r||In(t))return;if(!i&&(t.key==="ArrowDown"||t.key==="ArrowUp")){Y(!0,void 0,t.key);return}if((!i||!Z)&&hn(t.key))return;const y=e;(t.key==="PageUp"||t.key==="PageDown")&&t.preventDefault();const C=yn(t.key,y,{getFirstOption:et,getLastOption:It,getOptionAfter:lt,getOptionBefore:at,getOptionPageAbove:rt,getOptionPageBelow:Dt});switch(t.key){case"Enter":if(i&&e?.disabled){t.preventDefault();return}if(!i||!e)return;ht(t,e),m||t.preventDefault();break;case"Tab":i&&z&&e&&!e?.disabled&&!L.includes(e?.value)&&ht(t,e)}C&&M(!0),C&&C.data.id!==e?.id&&(t.preventDefault(),D(C.data))},nn=t=>{t.currentTarget===N.current?yt(!0):D(void 0),$?.(t)},en=t=>{t.persist(),(!ot.current||!ot.current.contains(t.relatedTarget))&&(J?.(t),W.current=!1)},ln=t=>{const y=t.target.value;i||Y(!0,"input"),y===""&&!m&&Lt(t),q(y),y===""?D(void 0):W.current=!0,K?.(t)},an=(t,y)=>{t.stopPropagation();const C=L[y];Rt(t,C)},rn=()=>{M(!1)},on=()=>{D(void 0)},Gt=()=>{var t;(t=N.current)===null||t===void 0||t.focus()};Ut(()=>{U&&(W.current=!0)},[U]);const Tt=L.find(t=>_(t)===k),Kt=pt(()=>m||Tt===void 0?et():gt(t=>t.value===Tt)[0]);b.useEffect(()=>{i&&U&&queueMicrotask(()=>{if(W.current){var t;D((t=Kt())===null||t===void 0?void 0:t.data)}})},[U,D,i,Kt]);const Jt=pt(()=>{if(i&&k&&W.current){var t;const y=(t=Kt())===null||t===void 0?void 0:t.data;D(C=>C??y)}});b.useEffect(()=>Ct(Jt),[Ct,Jt]),b.useEffect(()=>{let t;if(!i){D(void 0);return}!nt.current&&!m&&Tt!==void 0&&(W.current=!0),L.length>0&&(t=gt(y=>y.value===L[0]).pop()),t||(nt.current==="ArrowDown"?(t=et(),M(!0)):nt.current==="ArrowUp"&&(t=It(),M(!0))),t&&D(t?.data)},[i]);const sn=Ht(),Mt=Ht(),dn=Pt(mt,u),un=l.jsx(vn,{"aria-labelledby":G(sn,At),"aria-label":"Show options","aria-expanded":T,"aria-controls":T?Mt:void 0,"aria-haspopup":"listbox",disabled:Q,appearance:"transparent",onClick:ut,onFocus:ct,tabIndex:-1,children:T?l.jsx(bt,{"aria-hidden":!0}):l.jsx(Bt,{"aria-hidden":!0})}),cn=!r&&Z?l.jsxs(l.Fragment,{children:[I,un]}):I;return l.jsxs(gn,{value:tt,children:[l.jsx(zn,{tabIndex:Q?void 0:-1,className:G(Et(),{[Et("focused")]:V,[Et("focusVisible")]:jt},f),endAdornment:cn,onChange:ln,role:r?"textbox":"combobox",disabled:Q,readOnly:r,inputProps:{"aria-readonly":r?"true":void 0,"aria-expanded":r?void 0:T,"aria-controls":T?Mt:void 0,onKeyDown:tn,...w},"aria-activedescendant":T?e?.id:void 0,variant:S,inputRef:X,value:k,ref:dt,bordered:St,...it({onBlur:en,onFocus:nn,...Ot}),pills:m?L.map(t=>_(t)):[],truncate:wt&&!V&&!i,onPillRemove:an,hidePillClose:!V||r,emptyReadOnlyMarker:r&&L.length>0?"":void 0}),l.jsx(mn,{"aria-multiselectable":m,open:(i||V)&&!r&&Z,collapsed:!i,ref:dn,id:Mt,tabIndex:-1,...st({onMouseOver:rn,onFocus:Gt,onClick:Gt,onMouseLeave:on,...kt}),left:Vt??0,top:zt??0,position:Wt,width:(c=n.floating)===null||c===void 0?void 0:c.offsetWidth,height:(d=n.floating)===null||d===void 0?void 0:d.offsetHeight,children:x})]})});export{ne as C};
