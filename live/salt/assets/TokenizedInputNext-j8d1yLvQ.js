import{o as ct,r as l,e as Z,g as pt,d as Ge,u as Ve,a as Je,j as c,c as M}from"./index-DinP48vE.js";import{m as Qe}from"./makePrefixer-CBS7WdFM.js";import{u as Xe}from"./SemanticIconProvider-Co3YmJPe.js";import{P as bt}from"./Pill-ejPUIbC-.js";import{T as ft}from"./Tooltip-2oHu9IpY.js";import{o as vt}from"./ownerWindow-DZ2govts.js";import{u as $e}from"./useControlled-C4ZDwDBQ.js";import{u as de}from"./useForkRef-BO3eHP28.js";import{u as kt}from"./useFormFieldProps-BYidiYeV.js";import{B as Ue}from"./Button-Bwz4E-OF.js";import{S as gt}from"./StatusAdornment-BePgz4zg.js";const It=/[.*+?^${}()|[\]\\]/g;function ht(n){return n.replace(It,"\\$&")}var Ke,qe;function xt(){if(qe)return Ke;qe=1,Ke=u;function n(){return new DOMException("The request is not allowed","NotAllowedError")}async function a(i){if(!navigator.clipboard)throw n();return navigator.clipboard.writeText(i)}async function o(i){const s=document.createElement("span");s.textContent=i,s.style.whiteSpace="pre",s.style.webkitUserSelect="auto",s.style.userSelect="all",document.body.appendChild(s);const h=window.getSelection(),v=window.document.createRange();h.removeAllRanges(),v.selectNode(s),h.addRange(v);let x=!1;try{x=window.document.execCommand("copy")}finally{h.removeAllRanges(),window.document.body.removeChild(s)}if(!x)throw n()}async function u(i){try{await a(i)}catch(s){try{await o(i)}catch(h){throw h||s||n()}}}return Ke}var yt=xt();const mt=ct(yt);function zt({containerWidth:n=0,pillWidths:a=[]}={}){let o=0,u=null;for(let i=0;i<a.length;i++)if(o+=a[i],o>n){u=i;break}return u}function Ct(n){const a=l.useRef(null);return l.useEffect(()=>{if(!a.current)return;const o=new ResizeObserver(n);return o.observe(a.current),()=>{o.disconnect()}},[n]),Z(()=>{a.current&&n([{target:a.current,contentRect:a.current.getBoundingClientRect(),borderBoxSize:[],contentBoxSize:[],devicePixelContentBoxSize:[]}])},[n]),a}const me=n=>Number.parseFloat(n??"0"),wt=n=>{if(n==null)return 0;const a=window.getComputedStyle(n);return me(a.paddingLeft)+me(a.paddingRight)},Ye=n=>{if(n==null)return 0;const a=window.getComputedStyle(n),o=me(a.marginLeft)+me(a.marginRight);let u;if(a.display==="none"){const i=n.style.display;n.style.display="inline-block",u=n.getBoundingClientRect(),n.style.display=i}else u=n.getBoundingClientRect();return u.width+o},ye=n=>{const[a,o]=l.useState(null),[u,i]=l.useState(0);return Z(()=>{a!==null&&n&&i(Ye(a))},[a,n]),[o,u]},Nt=n=>{if(n.current){const{selectionStart:a,selectionEnd:o}=n.current;if(a!=null&&a===o)return a}return-1},Rt=n=>n.ctrlKey||n.metaKey||["CONTROL","META"].indexOf(n.key.toUpperCase())!==-1;function Tt(n){return typeof n=="string"&&!!n.length||typeof n!="string"&&n!=null}function St(n){const{disabled:a,readOnly:o,necessity:u,validationStatus:i,a11yProps:{"aria-describedby":s,"aria-labelledby":h}={}}=kt(),{delimiters:v=[","],defaultSelected:x=[],disabled:_=a,readOnly:U,validationStatus:ee,disableAddOnBlur:k,onBlur:P,onClick:E,onExpand:z,onCollapse:W,onKeyDown:C,onInputChange:y,onInputFocus:te,onInputBlur:ne,onClear:ae,onChange:T,id:ze,value:j,expanded:q,selectedItems:Ce,"aria-label":G,"aria-describedby":m,expandButtonRef:ue,...V}=n,S=pt(),we=Ge(ze),[Ne,F]=l.useState(!1),[B,Re]=l.useState(null),[Te,oe]=l.useState(null),[A,w]=l.useState([]),[N,p]=l.useState(void 0),[re,Se]=ye(S),[Be,Ae]=ye(S),[Pe,O]=ye(S),[J,ce]=ye(S),$=l.useRef(null),Q=l.useRef({}),X=l.useRef(null),le=l.useRef(!1),ie=de(re,ue),K=!!A.length,Ee=v[0],pe=l.useMemo(()=>new RegExp(v.map(ht).join("|"),"gi"),[v]),[D,be,fe]=$e({controlled:j,default:"",name:"TokenizedInputNext",state:"value"}),[d=[],ve,ke]=$e({controlled:Ce,default:x,name:"TokenizedInputNext",state:"selectedItems"}),[L,r,g]=$e({controlled:q,default:!1,name:"TokenizedInputNext",state:"expanded"}),H=ce+O+(L?Ae:Se),Oe=Ct(l.useCallback(([{contentRect:e}])=>{const t=wt($.current);Re(e.width-t-H)},[H]));Z(()=>()=>{oe(null)},[S]),Z(()=>{L?oe(null):B!=null&&oe(zt({containerWidth:B,pillWidths:Object.values(Q.current).filter(Boolean)}))},[L,B,d]);const De=l.useCallback(()=>{X.current&&X.current.focus()},[]),Le=e=>{fe||be(e)},ge=l.useCallback((e,t)=>{ke?T?.(e,typeof t=="function"?t(d):t):ve(b=>{const R=typeof t=="function"?t(b):t;return R!==b&&T?.(e,R),R})},[ke,T,d]),Ie=(e,t)=>{g||r(t),t?(De(),z?.(e)):W?.(e)},We=()=>{Le(""),p(void 0),w([])},he=l.useCallback((e,t)=>{ge(e,b=>b&&(b.length===0?b:b.filter((R,I)=>t.indexOf(I)===-1)))},[ge]),Ze=e=>{if(e.stopPropagation(),le.current){le.current=!1,w(Array.from({length:d?d.length:0},(t,b)=>b));return}te?.(e),Ie(e,!0),F(!0)},He=e=>{P?.(e),F(!1),Ie(e,!1)},et=e=>{const t=$?.current,b=e.relatedTarget;e.preventDefault(),e.stopPropagation(),p(void 0),w([]),k||xe(e,D),ne?.(e),b!==t&&!t?.contains(b)&&He(e)},tt=e=>{Ie(e,!0),w([]),E?.(e)},nt=e=>{p(void 0),y?.(e);const t=e.target.value;pe.test(t)?xe(e,t):Le(t)},xe=(e,t,b)=>{if(!t||t.length===0)return;We();const R=t.split(pe).reduce((I,ut)=>{const _e=ut.trim();return Tt(_e)?I.concat(_e):I},[]);R.length&&ge(e,(I=[])=>K?R:I.concat(R))},Y=(e,t)=>{De(),t!==void 0&&!o&&!U&&he(e,[t])},at=e=>{ge(e,[]),We(),De(),ae?.(e)},je=()=>Nt(X)===0&&!!d.length,ot=()=>N===d.length-1,Fe={ArrowLeft:e=>{e.preventDefault(),p(t=>t==null?d.length-1:Math.max(0,t-1))},ArrowRight:e=>{if(ot())return p(void 0);e.preventDefault(),p(t=>t==null?t:Math.min(d.length-1,t+1))},Backspace:e=>{e.preventDefault(),Y(e,N),p(t=>t==null?t:Math.max(0,t-1))},Home:e=>{e.preventDefault(),p(0)},End:e=>{e.preventDefault(),p(d.length-1)},Enter:e=>{e.preventDefault(),Y(e,N)},Delete:e=>{e.preventDefault(),Y(e,N)}," ":e=>{e.preventDefault(),Y(e,N)}},rt={ArrowLeft:e=>{je()&&(e.preventDefault(),p(d.length-1))},Backspace:e=>{K?he(e,A):je()&&p(d.length-1)},Delete:e=>{K&&he(e,A)},Enter:e=>{e.preventDefault(),K?he(e,A):xe(e,D)}},lt=e=>{var t;const b=(t=vt(e.target).navigator)===null||t===void 0?void 0:t.clipboard;switch(e.key.toUpperCase()){case"A":p(void 0),w(Array.from({length:d.length},(R,I)=>I));break;case"C":{const R=A.length>0?A.map(I=>String(d[I])).concat(D!=null?String(D).trim():"").filter(Boolean).join(Ee):N!==void 0?`${d[N]},`:"";mt(R).then(I=>(le.current=!b,I)).catch(I=>{});break}case"V":break;case"ARROWLEFT":Fe.ArrowLeft(e);break;case"ARROWRIGHT":Fe.ArrowRight(e);break;case"BACKSPACE":je()&&Y(e,d.length-1);break;case"CONTROL":case"META":break;default:w([])}},it=e=>{const t=e.key.toUpperCase();t==="ESCAPE"?(e.preventDefault(),We()):t==="TAB"&&!k&&xe(e,D)},st=e=>{if(C?.(e),!e.defaultPrevented)if(Rt(e))lt(e);else{let t;N==null?(t=rt[e.key],w([])):t=Fe[e.key],t!=null?t(e):it(e)}},Me={value:D,selectedItems:d,activeIndices:A,highlightedIndex:N,expanded:L},dt={onBlur:L?He:P,onClick:tt,onInputChange:nt,onInputFocus:Ze,onInputBlur:et,onKeyDown:st,onRemoveItem:Y,onClear:at};return{state:Me,firstHiddenIndex:Te,refs:{textAreaRef:de(X,J),pillsRef:Q,clearButtonRef:Be,expandButtonRef:ie,statusAdornmentRef:Pe,containerRef:de($,Oe)},helpers:{setValue:be,setSelectedItems:ve,setHighlightedIndex:p,updateExpanded:Ie},inputProps:{id:we,disabled:_,validationStatus:i??ee,readOnly:o??U,necessity:u,focused:Ne,"aria-labelledby":h,"aria-label":G,"aria-describedby":s??m,...Me,...V,..._?{}:dt}}}var Bt=`.saltInputPill {
  max-width: 100%;
  margin: var(--salt-spacing-25) var(--salt-spacing-50);
  margin-left: 0;
}
.saltInputPill-expanded {
  max-width: calc(100% - (var(--salt-size-base) - var(--salt-spacing-100)));
}
.saltInputPill-label {
  overflow: hidden;
  text-overflow: ellipsis;
}

.saltInputPill.saltInputPill-hidden {
  display: none;
}

.saltInputPill.saltInputPill:hover {
  background: var(--salt-selectable-background-hover);
}

.saltInputPill.saltInputPill-pillHighlighted {
  --saltPill-background: var(--salt-selectable-background-hover);
}

.saltInputPill.saltInputPill:active {
  background: var(--salt-actionable-bold-background-active);
  --saltPill-color: var(--salt-actionable-bold-foreground-active);
  --saltIcon-color: var(--salt-actionable-bold-foreground-active);
}
`;const se=Qe("saltInputPill"),At=l.memo(function(a){const{className:o,hidden:u,highlighted:i,index:s,label:h,onClose:v,pillsRef:x,..._}=a,U=Ve();Je({testId:"salt-input-pill",css:Bt,window:U});const{CloseIcon:ee}=Xe(),k=l.useRef(null),[P,E]=l.useState(!1),z=!!v;Z(()=>{var C;const y=k==null||(C=k.current)===null||C===void 0?void 0:C.firstElementChild;!z&&x.current&&(x.current[s]=Ye(k.current)),E(y?.offsetWidth<y?.scrollWidth)},[x,s,z]),Z(()=>()=>{x.current[s]=void 0},[x,s]);const W=C=>{v?.(C,s)};return c.jsx(ft,{content:h,disabled:!P,children:c.jsxs(bt,{className:M(se(),{[se("pillHighlighted")]:i,[se("expanded")]:z,[se("hidden")]:u},o),tabIndex:-1,onClick:z?W:void 0,ref:k,role:"option",..._,children:[c.jsx("span",{className:se("label"),children:h}),z&&c.jsx(ee,{})]})})});var Pt=`/* Style applied to the root element */
.saltTokenizedInputNext-container {
  width: 100%;
}
.saltTokenizedInputNext {
  --tokenizedInput-borderColor: var(--salt-editable-borderColor);
  --tokenizedInput-borderStyle: var(--salt-borderStyle-solid);
  --tokenizedInput-outlineColor: var(--salt-focused-outlineColor);
  --tokenizedInput-border: none;
  --tokenizedInput-activationIndicator-borderWidth: var(--salt-size-fixed-100);

  align-items: center;
  background: var(--tokenizedInput-background);
  border: var(--tokenizedInput-border);
  color: var(--salt-content-primary-foreground);
  display: inline-flex;
  flex-wrap: wrap;
  font-family: var(--salt-text-fontFamily);
  font-size: var(--salt-text-fontSize);
  height: 100%;
  line-height: var(--salt-text-lineHeight);
  letter-spacing: var(--salt-text-letterSpacing);
  min-height: var(--salt-size-base);
  padding: 0 var(--salt-spacing-100);
  position: relative;
  width: 100%;
  overflow: hidden;
  box-sizing: border-box;
}

/* Style applied on hover */
.saltTokenizedInputNext:hover {
  --tokenizedInput-borderStyle: var(--salt-borderStyle-solid);
  --tokenizedInput-borderColor: var(--salt-editable-borderColor-hover);

  background: var(--tokenizedInput-background-hover);
  cursor: var(--salt-cursor-hover);
}

/* Style applied when active */
.saltTokenizedInputNext:active {
  --tokenizedInput-borderColor: var(--salt-editable-borderColor-active);
  --tokenizedInput-borderStyle: var(--salt-borderStyle-solid);
  --tokenizedInput-activationIndicator-borderWidth: var(--salt-size-fixed-200);

  background: var(--tokenizedInput-background-active);
  cursor: var(--salt-cursor-active);
}

/* Class applied if \`variant="primary"\` */
.saltTokenizedInputNext-primary {
  --tokenizedInput-background: var(--salt-editable-primary-background);
  --tokenizedInput-background-active: var(--salt-editable-primary-background);
  --tokenizedInput-background-hover: var(--salt-editable-primary-background);
  --tokenizedInput-background-disabled: var(--salt-editable-primary-background-disabled);
  --tokenizedInput-background-readonly: var(--salt-editable-background-readonly);
}

/* Class applied if \`variant="secondary"\` */
.saltTokenizedInputNext-secondary {
  --tokenizedInput-background: var(--salt-editable-secondary-background);
  --tokenizedInput-background-active: var(--salt-editable-secondary-background);
  --tokenizedInput-background-hover: var(--salt-editable-secondary-background);
  --tokenizedInput-background-disabled: var(--salt-editable-secondary-background-disabled);
  --tokenizedInput-background-readonly: var(--salt-editable-background-readonly);
}

/* Style applied to input if \`validationState="error"\` */
.saltTokenizedInputNext-error,
.saltTokenizedInputNext-error:hover {
  --tokenizedInput-background: var(--salt-status-error-background);
  --tokenizedInput-background-active: var(--salt-status-error-background);
  --tokenizedInput-background-hover: var(--salt-status-error-background);
  --tokenizedInput-borderColor: var(--salt-status-error-borderColor);
  --tokenizedInput-outlineColor: var(--salt-status-error-borderColor);
}

/* Style applied to input if \`validationState="warning"\` */
.saltTokenizedInputNext-warning,
.saltTokenizedInputNext-warning:hover {
  --tokenizedInput-background: var(--salt-status-warning-background);
  --tokenizedInput-background-active: var(--salt-status-warning-background);
  --tokenizedInput-background-hover: var(--salt-status-warning-background);
  --tokenizedInput-borderColor: var(--salt-status-warning-borderColor);
  --tokenizedInput-outlineColor: var(--salt-status-warning-borderColor);
}

/* Style applied to input if \`validationState="success"\` */
.saltTokenizedInputNext-success,
.saltTokenizedInputNext-success:hover {
  --tokenizedInput-background: var(--salt-status-success-background);
  --tokenizedInput-background-active: var(--salt-status-success-background);
  --tokenizedInput-background-hover: var(--salt-status-success-background);
  --tokenizedInput-borderColor: var(--salt-status-success-borderColor);
  --tokenizedInput-outlineColor: var(--salt-status-success-borderColor);
}

/* Style applied to inner textarea element */
.saltTokenizedInputNext-textarea {
  background: none;
  border: none;
  box-sizing: content-box;
  color: inherit;
  cursor: inherit;
  display: inline-flex;
  flex-basis: 0;
  height: var(--salt-text-lineHeight);
  font: inherit;
  letter-spacing: var(--salt-text-letterSpacing);
  overflow: hidden;
  resize: none;
  padding: 0;
  min-width: 1px; /* requires a min width to be visible */
}
.saltTokenizedInputNext-expanded .saltTokenizedInputNext-textarea {
  flex-grow: 1;
  min-width: 4em; /* on expanded, use the same min-width as input*/
}

/* Style applied to placeholder */
.saltTokenizedInputNext-textarea::placeholder {
  font-weight: var(--salt-text-fontWeight-lighter);
}

/* Reset in the  class */
.saltTokenizedInputNext-textarea:focus {
  outline: none;
}

/* Styling when focused */
.saltTokenizedInputNext-focused {
  --tokenizedInput-borderColor: var(--tokenizedInput-outlineColor);
  --tokenizedInput-activationIndicator-borderWidth: var(--salt-size-fixed-200);

  outline: var(--salt-focused-outlineWidth) var(--salt-focused-outlineStyle) var(--tokenizedInput-outlineColor);
}

/* Style applied if \`readOnly={true}\` */
.saltTokenizedInputNext-readOnly,
.saltTokenizedInputNext-readOnly:active,
.saltTokenizedInputNext-readOnly:hover {
  --tokenizedInput-borderColor: var(--salt-editable-borderColor-readonly);
  --tokenizedInput-borderStyle: var(--salt-borderStyle-solid);
  --tokenizedInput-activationIndicator-borderWidth: var(--salt-size-fixed-100);

  background: var(--tokenizedInput-background-readonly);
  cursor: var(--salt-cursor-readonly);
}

/* Style applied to selected text if \`disabled={true}\` */
.saltTokenizedInputNext-disabled .saltTokenizedInputNext-textarea::selection {
  background: none;
}

/* Style applied when \`disabled={true}\` */
.saltTokenizedInputNext-disabled,
.saltTokenizedInputNext-disabled:hover,
.saltTokenizedInputNext-disabled:active {
  --tokenizedInput-borderColor: var(--salt-editable-borderColor-disabled);
  --tokenizedInput-borderStyle: var(--salt-borderStyle-solid);
  --tokenizedInput-activationIndicator-borderWidth: var(--salt-size-fixed-100);

  background: var(--tokenizedInput-background-disabled);
  cursor: var(--salt-cursor-disabled);
  color: var(--salt-content-primary-foreground-disabled);
}

/* Style for activation indicator */
.saltTokenizedInputNext-activationIndicator {
  left: 0;
  bottom: 0;
  width: 100%;
  position: absolute;
  border-bottom: var(--tokenizedInput-activationIndicator-borderWidth) var(--tokenizedInput-borderStyle) var(--tokenizedInput-borderColor);
}

/* Style applied if \`bordered={true}\` */
.saltTokenizedInputNext.saltTokenizedInputNext-bordered {
  --tokenizedInput-border: var(--salt-size-fixed-100) var(--salt-borderStyle-solid) var(--tokenizedInput-borderColor);
  --tokenizedInput-activationIndicator-borderWidth: 0;
}

/* Style applied if active or focused when \`bordered={true}\` */
.saltTokenizedInputNext-bordered:active,
.saltTokenizedInputNext-bordered.saltTokenizedInputNext-focused {
  --tokenizedInput-activationIndicator-borderWidth: var(--salt-size-fixed-200);
}

/* Styling when focused if \`disabled={true}\` or \`readOnly={true}\` when \`bordered={true}\` */
.saltTokenizedInputNext-bordered.saltTokenizedInputNext-readOnly:hover,
.saltTokenizedInputNext-bordered.saltTokenizedInputNext-disabled:hover {
  --tokenizedInput-activationIndicator-borderWidth: 0;
}

.saltTokenizedInputNext-statusAdornment {
  margin-left: auto;
  margin-right: var(--salt-spacing-100);
}

.saltTokenizedInputNext-endAdornmentContainer {
  margin-left: auto;
  align-self: self-end;
  display: inline-flex;
  min-height: var(--salt-size-base);
}

.saltTokenizedInputNext-statusAdornment ~ .saltTokenizedInputNext-endAdornmentContainer {
  margin-left: 0;
}

.saltTokenizedInputNext .saltButton {
  --saltButton-padding: 0;
  --saltButton-height: calc(var(--salt-size-base) - var(--salt-spacing-100));
  --saltButton-width: calc(var(--salt-size-base) - var(--salt-spacing-100));
}

.saltTokenizedInputNext .saltButton.saltTokenizedInputNext-endAdornment {
  --saltButton-margin: auto calc(var(--salt-spacing-50) * -1) auto auto;
}
.saltTokenizedInputNext-hidden {
  display: none;
}
`;const f=Qe("saltTokenizedInputNext"),Et=n=>n===0?"no item selected":`${n} ${n>1?"items":"item"}`,Ut=l.forwardRef(function({textAreaRef:a,textAreaProps:o={},variant:u="primary",...i},s){const h=Ve();Je({testId:"salt-tokenized-input-next",css:Pt,window:h});const{"aria-describedby":v,"aria-labelledby":x,required:_,...U}=o,{refs:ee,helpers:k,inputProps:P,firstHiddenIndex:E}=St(i),{textAreaRef:z,pillsRef:W,clearButtonRef:C,expandButtonRef:y,statusAdornmentRef:te,containerRef:ne}=ee,{ExpandButtonProps:ae={"aria-label":"expand edit"},className:T,activeIndices:ze=[],selectedItems:j=[],highlightedIndex:q,value:Ce,expanded:G,disabled:m,onBlur:ue,onKeyDown:V,onRemoveItem:S,onInputChange:we,focused:Ne,validationStatus:F,readOnly:B,onInputFocus:Re,onInputBlur:Te,onClear:oe,onClick:A,onKeyUp:w,id:N,"aria-label":p,"aria-labelledby":re,"aria-describedby":Se,...Be}=P,{OverflowIcon:Ae,CloseIcon:Pe}=Xe(),O=Ge(N),J=`${O}-input`,ce=`${O}-expand-button`,$=`${O}-clear-button`,Q=l.useRef(!1),X=de(s,ne),le=de(z,a),ie=!G&&E!=null,K=r=>r!=null,Ee=r=>{const g=r.key.length===1,H=["CONTROL","META","ENTER","BACKSPACE","ARROWDOWN","ARROWLEFT","ARROWRIGHT"].indexOf(r.key.toUpperCase())!==-1;(g||H)&&K(k)&&((r.key==="Enter"||r.key===" ")&&(r.preventDefault(),r.stopPropagation()),k.updateExpanded(r,!0),Q.current=!0)},pe=r=>{Q.current&&r.key!=="Enter"&&(Q.current=!1,V?.(r)),w?.(r)},D=r=>{r.stopPropagation(),K(k)&&k.updateExpanded(r,!0)},be=r=>{r.stopPropagation()},fe=j.map((r,g)=>`${O}-pill-${g}`),d=m?[re,J,...fe]:[re,J],ve=G&&!ie&&j.length>0,{"aria-label":ke,...L}=ae;return c.jsxs("div",{className:f("container"),children:[c.jsx("span",{"aria-owns":fe.join(" "),className:f("hidden"),role:"listbox"}),c.jsxs("div",{className:M(f(),f(u),{[f("expanded")]:G,[f("focused")]:!m&&Ne,[f("disabled")]:m,[f("readOnly")]:B,[f(F)]:F},T),ref:X,onClick:A,tabIndex:-1,...Be,children:[j.length>0&&j.map((r,g)=>{const H=String(r);return c.jsx(At,{disabled:m,hidden:ie&&g>=E,highlighted:g===q||ze.indexOf(g)!==-1,id:`${O}-pill-${g}`,index:g,label:H,onClose:G&&!B?Oe=>S?.(Oe,g):void 0,pillsRef:W},`${g}-${H}`)}),c.jsx("textarea",{"aria-labelledby":M(d,x)||void 0,"aria-describedby":M(Se,v)||void 0,"aria-label":M(p,Et(j.length)),"aria-activedescendant":q&&q>=0?`${O}-pill-${q}`:void 0,disabled:m,id:J,readOnly:B,ref:le,required:_,rows:1,tabIndex:m?-1:0,value:Ce,className:M(f("textarea"),o?.className),onChange:we,onBlur:Te,onFocus:m?void 0:Re,onKeyDown:V,...U}),c.jsxs("div",{className:f("endAdornmentContainer"),children:[!m&&!B&&F&&c.jsx(gt,{className:f("statusAdornment"),ref:te,status:F}),ve&&!B&&c.jsx(Ue,{className:f("endAdornment"),disabled:m,id:$,onBlur:ue,onClick:oe,onFocus:be,ref:C,variant:"secondary","data-testid":"clear-button","aria-label":"clear input",children:c.jsx(Pe,{"aria-hidden":!0})}),ie&&c.jsx(Ue,{className:f("endAdornment"),"aria-label":ke,"aria-labelledby":M(re,J,ce),disabled:m,id:ce,onBlur:ue,onClick:D,onKeyDown:Ee,onKeyUp:pe,ref:y,variant:"secondary","data-testid":"expand-button",...L,children:c.jsx(Ae,{})})]}),c.jsx("div",{className:f("activationIndicator")})]})]})});export{Ut as T};
