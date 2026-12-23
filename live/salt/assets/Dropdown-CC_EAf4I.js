import{u as Qo}from"./useFormFieldProps-BYidiYeV.js";import{d as Xo,u as Yo,L as Zo,i as or,a as G,g as rr}from"./Option-DKycd2qg.js";import{O as er}from"./OptionList-DKCfb6xN.js";import{u as ar}from"./SemanticIconProvider-Co3YmJPe.js";import{S as nr}from"./StatusAdornment-BePgz4zg.js";import{m as tr}from"./makePrefixer-CBS7WdFM.js";import{u as dr}from"./useFloatingUI-Vfb-ydXl.js";import{u as A}from"./useForkRef-BO3eHP28.js";import{r as s,u as lr,a as sr,d as ir,j as n,c as w}from"./index-DinP48vE.js";import{u as cr}from"./useClassNameInjection-CbDKGic9.js";import{o as ur,s as pr,f as br,u as vr,a as wr,b as fr,c as gr}from"./floating-ui.react-Cfuja7BZ.js";var yr=`.saltDropdown {
  all: unset;
  box-sizing: border-box;
  min-width: 4em;
  width: 100%;
  background: var(--dropdown-background);
  min-height: var(--salt-size-base);
  border-radius: var(--salt-palette-corner-weak, 0);
  display: inline-flex;
  align-items: center;
  padding: 0 var(--salt-spacing-100);
  color: var(--dropdown-color);
  font-family: var(--salt-text-fontFamily);
  font-size: var(--salt-text-fontSize);
  font-weight: var(--salt-text-fontWeight);
  line-height: var(--salt-text-lineHeight);
  letter-spacing: var(--salt-text-letterSpacing);
  position: relative;
  overflow: hidden;
}

.saltDropdown:hover {
  cursor: var(--salt-cursor-hover);
}

.saltDropdown-bordered.saltDropdown {
  border: var(--salt-size-fixed-100) var(--salt-borderStyle-solid) var(--dropdown-borderColor);
}

.saltDropdown-bordered.saltDropdown:hover {
  border-style: var(--salt-borderStyle-solid);
  border-color: var(--dropdown-borderColor-hover);
}

/* Style applied if focused or active when \`bordered={true}\` */
.saltDropdown-bordered.saltDropdown:focus,
.saltDropdown-bordered.saltDropdown:focus:hover {
  border-style: var(--salt-borderStyle-solid);
  border-color: var(--dropdown-borderColor-active);
}

/* Styling when focused if \`disabled={true}\` or \`readOnly={true}\` when \`bordered={true}\` */
.saltDropdown-bordered.saltDropdown[aria-readonly="true"],
.saltDropdown-bordered.saltDropdown[aria-readonly="true"]:hover {
  border-style: var(--salt-borderStyle-solid);
  border-color: var(--salt-editable-borderColor-readonly);
}

.saltDropdown-bordered.saltDropdown-disabled,
.saltDropdown-bordered.saltDropdown-disabled:hover {
  border-style: var(--salt-borderStyle-solid);
  border-color: var(--salt-editable-borderColor-disabled);
}

.saltDropdown-activationIndicator {
  left: 0;
  bottom: 0;
  width: 100%;
  position: absolute;
  border-bottom: var(--salt-size-fixed-100) var(--salt-borderStyle-solid) var(--dropdown-borderColor);
}

.saltDropdown:hover .saltDropdown-activationIndicator {
  border-bottom-style: var(--salt-borderStyle-solid);
  border-bottom-color: var(--dropdown-borderColor-hover);
}

.saltDropdown:focus .saltDropdown-activationIndicator,
.saltDropdown:focus:hover .saltDropdown-activationIndicator {
  border-bottom: var(--salt-size-fixed-200) var(--salt-borderStyle-solid) var(--dropdown-borderColor-active);
}

.saltDropdown[aria-readonly="true"] .saltDropdown-activationIndicator,
.saltDropdown[aria-readonly="true"]:hover .saltDropdown-activationIndicator {
  border-bottom-style: var(--salt-borderStyle-solid);
  border-bottom-color: var(--salt-editable-borderColor-readonly);
}

.saltDropdown-disabled .saltDropdown-activationIndicator,
.saltDropdown-disabled:hover .saltDropdown-activationIndicator {
  border-bottom-style: var(--salt-borderStyle-solid);
  border-bottom-color: var(--salt-editable-borderColor-disabled);
}

.saltDropdown-bordered .saltDropdown-activationIndicator,
.saltDropdown-bordered.saltDropdown[aria-readonly="true"] .saltDropdown-activationIndicator,
.saltDropdown-bordered.saltDropdown-disabled:hover .saltDropdown-activationIndicator {
  border-bottom-width: 0;
}

.saltDropdown-bordered.saltDropdown:focus .saltDropdown-activationIndicator {
  /* Activation indicator width minus the border from the input. */
  border-bottom-width: var(--salt-size-fixed-100);
}

.saltDropdown-primary {
  --dropdown-color: var(--salt-content-primary-foreground);
  --dropdown-background: var(--salt-editable-primary-background);
  --dropdown-background-disabled: var(--salt-editable-primary-background-disabled);
  --dropdown-background-readonly: var(--salt-editable-background-readonly);
  --dropdown-borderColor: var(--salt-editable-borderColor);
  --dropdown-borderColor-active: var(--salt-editable-borderColor-active);
  --dropdown-borderColor-hover: var(--salt-editable-borderColor-hover);
  --dropdown-outlineColor: var(--salt-focused-outlineColor);
}

.saltDropdown-secondary {
  --dropdown-color: var(--salt-content-primary-foreground);
  --dropdown-background: var(--salt-editable-secondary-background);
  --dropdown-background-disabled: var(--salt-editable-secondary-background-disabled);
  --dropdown-background-readonly: var(--salt-editable-background-readonly);
  --dropdown-borderColor: var(--salt-editable-borderColor);
  --dropdown-borderColor-active: var(--salt-editable-borderColor-active);
  --dropdown-borderColor-hover: var(--salt-editable-borderColor-hover);
  --dropdown-outlineColor: var(--salt-focused-outlineColor);
}

.saltDropdown-tertiary {
  --dropdown-color: var(--salt-content-primary-foreground);
  --dropdown-background: var(--salt-editable-tertiary-background);
  --dropdown-background-disabled: var(--salt-editable-tertiary-background-disabled);
  --dropdown-background-readonly: var(--salt-editable-background-readonly);
  --dropdown-borderColor: var(--salt-editable-borderColor);
  --dropdown-borderColor-active: var(--salt-editable-borderColor-active);
  --dropdown-borderColor-hover: var(--salt-editable-borderColor-hover);
  --dropdown-outlineColor: var(--salt-focused-outlineColor);
}

.saltDropdown-error {
  --dropdown-color: var(--salt-content-primary-foreground);
  --dropdown-background: var(--salt-status-error-background);
  --dropdown-background-readonly: var(--salt-status-error-background);
  --dropdown-borderColor: var(--salt-status-error-borderColor);
  --dropdown-borderColor-active: var(--salt-status-error-borderColor);
  --dropdown-borderColor-hover: var(--salt-status-error-borderColor);
  --dropdown-outlineColor: var(--salt-status-error-borderColor);
}

.saltDropdown-warning {
  --dropdown-color: var(--salt-content-primary-foreground);
  --dropdown-background: var(--salt-status-warning-background);
  --dropdown-background-readonly: var(--salt-status-warning-background);
  --dropdown-borderColor: var(--salt-status-warning-borderColor);
  --dropdown-borderColor-active: var(--salt-status-warning-borderColor);
  --dropdown-borderColor-hover: var(--salt-status-warning-borderColor);
  --dropdown-outlineColor: var(--salt-status-warning-borderColor);
}

.saltDropdown-success {
  --dropdown-color: var(--salt-content-primary-foreground);
  --dropdown-background: var(--salt-status-success-background);
  --dropdown-background-readonly: var(--salt-status-success-background);
  --dropdown-borderColor: var(--salt-status-success-borderColor);
  --dropdown-borderColor-active: var(--salt-status-success-borderColor);
  --dropdown-borderColor-hover: var(--salt-status-success-borderColor);
  --dropdown-outlineColor: var(--salt-status-success-borderColor);
}

.saltDropdown:focus,
.saltDropdown:focus:hover {
  cursor: var(--salt-cursor-hover);
  outline: var(--salt-focused-outlineWidth) var(--salt-focused-outlineStyle) var(--dropdown-outlineColor);
}

.saltDropdown.saltDropdown[aria-readonly="true"] {
  background: var(--dropdown-background-readonly);
  cursor: var(--salt-cursor-readonly);
}

.saltDropdown.saltDropdown:disabled,
.saltDropdown.saltDropdown:disabled:hover {
  background: var(--dropdown-background-disabled);
  cursor: var(--salt-cursor-disabled);
  color: var(--salt-content-primary-foreground-disabled);
}

.saltDropdown-content {
  flex: 1;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  text-wrap: nowrap;
}

.saltDropdown-placeholder {
  color: var(--salt-content-secondary-foreground);
  font-weight: var(--salt-text-fontWeight-lighter);
}

.saltDropdown-startAdornmentContainer {
  margin-right: var(--salt-spacing-100);
}

.saltDropdown .saltDropdown-toggle {
  margin-left: var(--salt-spacing-100);
}
`;const a=tr("saltDropdown");function mr({open:L}){const{CollapseIcon:f,ExpandIcon:g}=ar();return L?n.jsx(f,{className:a("toggle"),"aria-hidden":!0}):n.jsx(g,{className:a("toggle"),"aria-hidden":!0})}const Br=s.forwardRef(function(f,g){var y,m;const{className:J,props:Q}=cr("saltDropdown",f),{"aria-labelledby":X,"aria-describedby":Y,children:h,disabled:Z,emptyReadOnlyMarker:oo="—",readOnly:ro,multiselect:D,onSelectionChange:eo,selected:ao,defaultSelected:no,defaultOpen:to,value:lo,onOpenChange:so,open:io,placeholder:co,startAdornment:N,required:uo,variant:po="primary",validationStatus:bo,onKeyDown:C,onFocus:k,onBlur:x,valueToString:T=Xo,bordered:vo=!1,OverlayProps:wo,...fo}=Q,go=lr();sr({testId:"salt-dropdown",css:yr,window:go});const{a11yProps:{"aria-describedby":yo,"aria-labelledby":mo}={},disabled:ho,readOnly:Do,necessity:z,validationStatus:Co}=Qo(),S=!!Z||ho,l=!!ro||Do,u=Co??bo,ko=z?["required","asterisk"].includes(z):uo,K=Yo({open:io,defaultOpen:to,onOpenChange:so,multiselect:D,defaultSelected:no,selected:ao,onSelectionChange:eo,valueToString:T}),{activeState:e,setActive:p,openState:t,setOpen:O,openKey:b,getIndexOfOption:xo,getOptionsMatching:So,getOptionFromSearch:Oo,getFirstOption:i,getLastOption:I,getOptionAfter:Io,getOptionBefore:Fo,getOptionPageAbove:Po,getOptionPageBelow:Ro,selectedState:F,select:E,setFocusVisibleState:P,focusedState:Bo,setFocusedState:W,listRef:q,setListRef:jo}=K,Ao=F.map(o=>T(o)).join(", "),V=lo??Ao,R=l&&V===""?oo:V,Lo=(o,r,d)=>{l||d==="focus"&&o||O(o)},H=s.Children.toArray(h).filter(Boolean).length>0,c=t&&!l&&H,{x:No,y:To,strategy:zo,elements:M,floating:Ko,reference:Eo,context:B}=dr({open:c,onOpenChange:Lo,placement:"bottom-start",middleware:[ur(1),pr({apply({rects:o,elements:r,availableHeight:d}){r.floating.style.setProperty("--overlay-minWidth",`${o.reference.width}px`),r.floating.style.setProperty("--overlay-maxHeight",`max(calc((var(--salt-size-base) + var(--salt-spacing-100)) * 5), calc(${d}px - var(--salt-spacing-100)))`)}}),br({fallbackStrategy:"initialPlacement"})]}),{getReferenceProps:Wo,getFloatingProps:qo}=vr([wr(B),fr(B),gr(B)]),_=s.useRef(null),Vo=A(Eo,_),Ho=A(Vo,g),v=s.useRef(""),j=s.useRef(void 0),Mo=o=>{j.current&&clearTimeout(j.current),v.current+=o.key,j.current=window.setTimeout(()=>{v.current=""},500),t||O(!0,"input");const r=Oo(v.current,e);r&&(p(r),P(!0))},_o=o=>{if(C?.(o),l||or(o))return;if(!t){if(o.key==="ArrowDown"||o.key==="ArrowUp"||o.key==="Home"||o.key==="End"){o.preventDefault(),O(!0,void 0,o.key);return}if(G(o.key))return}if(o.key.length===1&&!o.ctrlKey&&!o.metaKey&&!o.altKey&&(o.preventDefault(),o.stopPropagation(),Mo(o)),!e&&!i())return;const r=G(o.key);r&&o.preventDefault();const d=r?rr(o.key,e,{getFirstOption:i,getLastOption:I,getOptionAfter:Io,getOptionBefore:Fo,getOptionPageAbove:Po,getOptionPageBelow:Ro}):void 0;switch(o.key){case"Enter":case" ":if(t&&e?.disabled||v.current.trim().length>0&&o.key===" "){o.preventDefault();return}if(!t||!e)return;o.preventDefault(),E(o,e);break;case"Tab":!D&&e&&E(o,e)}d&&d.data.id!==e?.id&&(p(d.data),P(!0))},$o=o=>{W(!0),k?.(o)},Uo=o=>{W(!1),(!q.current||!q.current.contains(o.relatedTarget))&&x?.(o)},Go=()=>{P(!1)},$=()=>{var o;(o=_.current)===null||o===void 0||o.focus()};s.useEffect(()=>{if(!t){p(void 0);return}const o=e?xo(e):-1;let r;o>=0||(b.current==="Home"?r=i():b.current==="End"&&(r=I()),!r&&F.length>0&&(r=So(d=>d.value===F[0]).pop()),r||(b.current==="ArrowDown"?r=i():b.current==="ArrowUp"&&(r=I())),r||(r=i()),p(r?.data))},[t,h]);const U=ir(),Jo=A(jo,Ko);return n.jsxs(Zo,{value:K,children:[n.jsxs("button",{className:w(a(),a(po),{[a("disabled")]:S,[a(u??"")]:u,[a("bordered")]:vo},J),ref:Ho,role:"combobox",type:"button",disabled:S,"aria-readonly":l?"true":void 0,"aria-required":ko?"true":void 0,"aria-expanded":c,"aria-activedescendant":c?e?.id:void 0,"aria-labelledby":w(mo,X)||void 0,"aria-describedby":w(yo,Y)||void 0,"aria-controls":c?U:void 0,...Wo({onKeyDown:_o,onFocus:$o,onBlur:Uo,...fo}),children:[N&&n.jsx("div",{className:a("startAdornmentContainer"),children:N}),n.jsx("span",{className:w(a("content"),{[a("placeholder")]:!R}),children:R||co}),!S&&u&&n.jsx(nr,{status:u}),!l&&n.jsx(mr,{open:c}),n.jsx("div",{className:a("activationIndicator")})]}),n.jsx(er,{"aria-multiselectable":D,open:(t||Bo)&&!l&&H,...qo({onMouseOver:Go,onFocus:$,onClick:$,...wo}),left:No??0,top:To??0,position:zo,width:(y=M.floating)===null||y===void 0?void 0:y.offsetWidth,height:(m=M.floating)===null||m===void 0?void 0:m.offsetHeight,ref:Jo,id:U,collapsed:!t,children:h})]})});export{Br as D};
