import{u as ie}from"./useFormFieldProps-BYidiYeV.js";import{u as se}from"./useControlled-C4ZDwDBQ.js";import{m as Q}from"./makePrefixer-CBS7WdFM.js";import{u as K,a as Z,j as h,c as F,r as m,d as oe}from"./index-DinP48vE.js";import{T as C}from"./Text-Bs3DIqjj.js";var de=`.saltSliderThumb {
  align-items: center;
  background: var(--salt-sentiment-accent-borderColor);
  cursor: var(--salt-cursor-grab);
  display: flex;
  height: var(--salt-size-selectable);
  outline: none;
  position: absolute;
  top: calc(((var(--salt-size-selectable) - var(--salt-size-bar)) / 2) * -1);
  transform: translateX(-50%);
  width: var(--salt-size-fixed-200);
  touch-action: none;
}

.saltSliderThumb-disabled {
  cursor: var(--salt-cursor-disabled);
  pointer-events: none;
}

.saltSliderThumb-focusVisible {
  outline-style: var(--salt-focused-outlineStyle);
  outline-width: var(--salt-focused-outlineWidth);
  outline-offset: var(--salt-focused-outlineOffset);
  outline-color: var(--salt-focused-outlineColor);
}

.saltSliderThumb:active,
.saltSliderThumb-dragging {
  cursor: var(--salt-cursor-grab-active);
}

.saltSliderThumb-input {
  border: 0;
  appearance: none;
  cursor: var(--salt-cursor-grab);
  height: var(--salt-size-base);
  left: var(--slider-progressPercentage);
  margin: 0;
  opacity: 0.0001;
  overflow: hidden;
  -webkit-appearance: none;
  pointer-events: none;
  width: var(--salt-size-base);
  padding: 0;
  position: absolute;
  transform: translateX(-50%);
}

.saltSliderThumb-secondThumb {
  /* The second thumb needs to sit on top the first thumb */
  z-index: 2;
}

/* Visually hide accessible text. Can not
  use visibility: hidden as we need the screen
  reader to announce it */
.saltSliderThumb-accessibleText {
  position: absolute;
  height: 1px;
  width: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  white-space: nowrap;
  border-width: 0;
}
`,ce=`.saltSliderTooltip {
  background: var(--salt-container-primary-background);
  border-color: var(--salt-container-bold-borderColor);
  border-style: var(--saltTooltip-borderStyle, var(--salt-borderStyle-solid));
  border-width: var(--saltTooltip-borderWidth, var(--salt-size-fixed-100));
  border-radius: var(--saltTooltip-borderRadius, var(--salt-palette-corner-weak, 0));
  box-shadow: var(--saltTooltip-shadow, var(--salt-overlayable-shadow-popout));
  bottom: 50%;
  left: 50%;
  padding: var(--salt-spacing-50) var(--salt-spacing-100);
  position: absolute;
  transform: translate(-50%, -50%);
  text-align: var(--saltTooltip-textAlign, left);
  user-select: none;
  visibility: hidden;
  z-index: var(--saltTooltip-zIndex, var(--salt-zIndex-flyover));
}

.saltSliderTooltip-visible,
.saltSliderTooltip:hover {
  visibility: visible;
}

.saltSliderTooltip-arrow {
  fill: var(--salt-container-primary-background);
  height: var(--salt-size-icon);
  left: 50%;
  position: absolute;
  pointer-events: none;
  top: 100%;
  transform: translateX(-50%);
  stroke: var(--salt-container-bold-borderColor);
  stroke-width: var(--salt-size-fixed-100);
  width: var(--salt-size-icon);
}

.saltSliderTooltip-text {
  white-space: nowrap;
}
`;const W=Q("saltSliderTooltip"),ue=({value:l,open:i})=>{const t=K();return Z({testId:"salt-slider-tooltip",css:ce,window:t}),h.jsxs("div",{"aria-hidden":!0,className:F(W(),{[W("visible")]:i}),"data-testid":"sliderTooltip",children:[h.jsxs("svg",{className:W("arrow"),"aria-hidden":"true",viewBox:"0 1 14 14",children:[h.jsx("path",{d:"M0,0 H14 L7,7 Q7,7 7,7 Z",stroke:" var(--salt-container-primary-background)"}),h.jsx("path",{d:"M0,0 H14 L7,7 Q7,7 7,7 Z",stroke:"var(--salt-container-bold-borderColor)"})]}),h.jsx(C,{className:W("text"),children:l})]})},M=Q("saltSliderThumb"),ve=({"aria-label":l,"aria-valuetext":i,"aria-labelledby":t,accessibleMaxText:u,accessibleMinText:b,disabled:s,format:r,handleInputChange:d,handleKeydownOnThumb:a,handlePointerDown:o,index:n=0,inputRef:g,isFocusVisible:w,max:T,maxLabel:z,min:L,minLabel:v,offsetPercentage:N,restrictToMarks:P,showTooltip:e,sliderValue:y,step:f,stepMultiplier:A,trackDragging:E,...$})=>{{const c=K();Z({testId:"salt-slider-thumb",css:de,window:c});const[x,S]=m.useState(!1),p=`saltSlider-${oe()}-${n}`,j=Array.isArray(y)?y[n]:y,V=r?r(j):j,D=m.useCallback(O=>{O.key==="Escape"&&S(!1)},[]);m.useEffect(()=>(e&&x&&c?.addEventListener("keydown",D),()=>c?.removeEventListener("keydown",D)),[D,x,e,c]);const B=()=>S(!0),X=()=>{setTimeout(()=>{S(!1)},300)};return h.jsxs("div",{className:F(M(),{[M("focusVisible")]:w,[M("disabled")]:s,[M("dragging")]:E,[M("secondThumb")]:n===1}),"data-testid":"sliderThumb",onPointerDown:o,style:{left:N},...e&&{onPointerEnter:B,onPointerLeave:X},children:[e&&h.jsx(ue,{value:V,open:(x||E||w)&&!s}),h.jsx("input",{disabled:s,type:"range",ref:g,className:M("input"),value:j,onChange:d,onKeyDown:a,"aria-labelledby":t,"aria-valuenow":j,"aria-valuetext":i||r?.(j).toString(),"aria-label":l,"aria-describedby":p,min:L,max:T,step:f,...$}),h.jsxs("span",{"aria-hidden":"true",id:p,className:M("accessibleText"),children:[Array.isArray(y)&&`${n===0?"leading":"trailing"}, ${r?.(y[0])||y[0]} to ${r?.(y[1])||y[1]}, `,"range"," ",b?`${b} ${L}, `:`minimum ${r?.(L)||L}, `,u?`${u} ${T} `:`maximum ${r?.(T)||T}`,P?", custom increments":f!==1&&`, increments of ${f}`]})]})}};var be=`.saltSliderTrack {
  --slider-track-background: var(--salt-sentiment-neutral-track);
  --slider-track-fill: var(--salt-sentiment-accent-borderColor);
  --slider-progressPercentage: 0%;
  --slider-tick-height: calc((var(--salt-size-selectable) - var(--salt-size-bar)) / 2);
  /* For range */
  --slider-progressPercentageStart: 0%;
  --slider-progressPercentageEnd: 0%;

  display: flex;
  touch-action: none;
  width: 100%;
}

.saltSliderTrack.saltSliderTrack-withMarks {
  /* To wrap the marks within the boundary box */
  margin-bottom: calc(var(--salt-size-base) / 2);
}

.saltSliderTrack-disabled {
  opacity: 0.4;
}

.saltSliderTrack-container {
  align-items: center;
  display: flex;
  flex-direction: row;
  gap: var(--salt-spacing-100);
  width: 100%;
}

.saltSliderTrack-wrapper {
  align-items: center;
  cursor: var(--salt-cursor-hover);
  display: flex;
  flex: 1;
  height: var(--salt-size-selectable);
  position: relative;
  width: 100%;
}

.saltSliderTrack-disabled,
.saltSliderTrack-disabled .saltSliderTrack-wrapper {
  cursor: var(--salt-cursor-disabled);
}

.saltSliderTrack-disabled .saltSliderTrack-wrapper {
  pointer-events: none;
}

.saltSliderTrack-rail {
  display: flex;
  flex: 100%;
  height: var(--salt-size-bar);
  justify-content: space-between;
  position: relative;
}

.saltSliderTrack-rail::before,
.saltSliderTrack-rail::after {
  content: "";
  display: block;
  height: 100%;
}

.saltSliderTrack-rail::before {
  background: var(--slider-track-fill);
  border-top-left-radius: var(--salt-palette-corner-weaker);
  border-bottom-left-radius: var(--salt-palette-corner-weaker);
  width: calc(var(--slider-progressPercentage) - var(--salt-spacing-fixed-300));
}

.saltSliderTrack-hasMinTick.saltSliderTrack-rail::before {
  border-bottom-left-radius: unset;
}

.saltSliderTrack-rail::after {
  background: var(--slider-track-background);
  border-top-right-radius: var(--salt-palette-corner-weaker);
  border-bottom-right-radius: var(--salt-palette-corner-weaker);
  width: calc(100% - var(--slider-progressPercentage) - var(--salt-spacing-fixed-300));
}

.saltSliderTrack-hasMaxTick.saltSliderTrack-rail::after {
  border-bottom-right-radius: unset;
}

.saltSliderTrack-range .saltSliderTrack-rail::before {
  background: var(--slider-track-background);
  width: calc(var(--slider-progressPercentageStart) - var(--salt-spacing-fixed-300));
}

.saltSliderTrack-range .saltSliderTrack-rail::after {
  background: var(--slider-track-background);
  width: calc(100% - var(--slider-progressPercentageEnd) - var(--salt-spacing-fixed-300));
}

.saltSliderTrack-range .saltSliderTrack-rail .saltSliderTrack-fill {
  background: var(--slider-track-fill);
  height: 100%;
  left: calc(var(--slider-progressPercentageStart) + var(--salt-spacing-fixed-300));
  position: absolute;
  width: calc(var(--slider-progressPercentageEnd) - var(--slider-progressPercentageStart) - var(--salt-size-fixed-600));
}

.saltSliderTrack-minLabel,
.saltSliderTrack-maxLabel {
  user-select: none;
}

.saltSliderTrack-dragging,
.saltSliderTrack-dragging .saltSliderTrack-wrapper {
  cursor: var(--salt-cursor-grab-active);
}

.saltSliderTrack-ticks {
  top: calc(var(--salt-size-bar) + var(--slider-tick-height));
  position: absolute;
  width: 100%;
}

.saltSliderTrack-tick {
  background: var(--slider-track-background);
  height: var(--slider-tick-height);
  position: absolute;
  transform: translate(-50%);
  width: var(--salt-size-fixed-200);
}

.saltSliderTrack-withTicks .saltSliderTrack-tickHidden {
  visibility: hidden;
}

.saltSliderTrack-tickSelected {
  background: var(--slider-track-fill);
}

.saltSliderTrack-tick:first-of-type {
  transform: unset;
}

.saltSliderTrack-tick:last-of-type {
  transform: translateX(-100%);
}

.saltSliderTrack-marks {
  position: absolute;
  user-select: none;
  width: 100%;
}

.saltSliderTrack-markLabel {
  color: var(--salt-content-secondary-foreground);
  font-family: var(--salt-text-fontFamily);
  font-weight: var(--salt-text-label-fontWeight);
  font-size: var(--salt-text-label-fontSize);
  line-height: var(--salt-text-label-lineHeight);
  letter-spacing: var(--salt-text-letterSpacing);
  overflow: hidden;
  position: absolute;
  text-overflow: ellipsis;
  transform: translateX(-50%);
  top: calc(var(--slider-tick-height) + var(--salt-spacing-50));
  white-space: nowrap;
}

.saltSliderTrack-constrainLabelPosition .saltSliderTrack-markLabel:first-of-type {
  transform: translateX(0%);
}

.saltSliderTrack-constrainLabelPosition .saltSliderTrack-markLabel:last-of-type {
  transform: translateX(-100%);
}

/* Styles applied when slider and range slider are inside a form field */

.saltFormField .saltSliderTrack.saltSliderTrack-withMark {
  margin-bottom: 0;
}

.saltFormField .saltSliderTrack-container {
  --saltFormField-label-width: 10%;

  height: var(--salt-size-base);
}

.saltFormField .saltSliderTrack-markLabel {
  top: calc((var(--salt-size-base) - var(--salt-size-bar)) / 2);
}
`;const H=l=>typeof l=="string"?Number.parseFloat(l):l,G=(l,i,t)=>{if(t===i)return 0;const u=((Number.isNaN(H(l))?t:Math.min(Math.max(H(l),t),i))-t)/(i-t)*100;return Math.round(u*100)/100},_=(l,i,t)=>(l-t)/(i-t)*100,Y=(l,i,t,u,b,s,r)=>{if(Number.isNaN(l))return t;const d=Math.min(Math.max(l,t),i);if(r&&s){let o=s[0].value,n=Math.abs(d-o);for(let g=1;g<s.length;g++){const w=Math.abs(d-s[g].value);w<n&&(n=w,o=s[g].value)}return o}let a=Math.round(d/u)*u;return a>i?a=i:a<t&&(a=t),Number.parseFloat(a.toFixed(b))},J=(l,i,t,u,b,s,r,d)=>{if(!l.current)return;const a=l.current.getBoundingClientRect(),o=(i-a.left)/a.width*(t-u)+u,n=Math.round(o/b)*b;return Y(n,t,u,b,s,r,d)},he=(l,i,t,u,b,s,r,d)=>{let a=i;if(r&&d&&d.length>=1){const o=d.findIndex(n=>n.value===i);switch(l.key){case"ArrowUp":case"ArrowRight":case"PageUp":o<d.length-1&&(a=d[o+1].value);break;case"ArrowDown":case"ArrowLeft":case"PageDown":o>0&&(a=d[o-1].value);break;default:return a}}else switch(l.key){case"ArrowUp":case"ArrowRight":a=Math.min(i+t,b);break;case"ArrowDown":case"ArrowLeft":a=Math.max(i-t,s);break;case"Home":a=s;break;case"End":a=b;break;case"PageUp":a=Math.min(i+t*u,b);break;case"PageDown":a=Math.max(i-t*u,s);break;default:return a}return l.preventDefault(),a},k=Q("saltSliderTrack"),fe=m.forwardRef(function({children:i,className:t,constrainLabelPosition:u=!1,disabled:b,showTicks:s,format:r,handlePointerDown:d,isDragging:a,isRange:o=!1,marks:n,max:g,maxLabel:w,min:T,minLabel:z,progressPercentage:L=0,progressPercentageRange:v=[0,0],sliderRef:N,...P},e){const y=K();Z({testId:"salt-slider-track",css:be,window:y});const f=c=>{const x=_(c,g,T);return o?x>v[0]&&x<v[1]:x<L},A=c=>{const x=_(c,g,T);return o?x===v[0]||x===v[1]:x===L},E=()=>n?.some(c=>c.value===T)||!1,$=()=>n?.some(c=>c.value===g)||!1;return h.jsx("div",{className:F(k(),t,{[k("disabled")]:b,[k("dragging")]:a,[k("range")]:o,[k("withMarks")]:n,[k("constrainLabelPosition")]:u,[k("withTicks")]:s}),"data-testid":"sliderTrack",ref:e,...P,children:h.jsxs("div",{className:F(k("container")),children:[z&&h.jsx(C,{"aria-hidden":!0,className:k("minLabel"),color:"secondary",styleAs:"label",children:z||r?.(T)}),h.jsxs("div",{onPointerDown:d,className:k("wrapper"),children:[h.jsxs("div",{className:F(k("rail"),{[k("hasMinTick")]:E()&&s,[k("hasMaxTick")]:$()&&s}),ref:N,style:{...L!==void 0&&{"--slider-progressPercentage":`${L}%`},...v?.[0]!==void 0&&{"--slider-progressPercentageStart":`${v[0]}%`},...v?.[1]!==void 0&&{"--slider-progressPercentageEnd":`${v[1]}%`}},children:[o&&h.jsx("div",{className:F(k("fill"))}),i]}),n&&s&&h.jsx("div",{className:k("ticks"),children:n.map(({value:c})=>h.jsx("span",{style:{left:`${G(c,g,T)}%`},className:F(k("tick"),{[k("tickSelected")]:f(c)},{[k("tickHidden")]:A(c)})},`${c}-tick`))}),n&&h.jsx("div",{className:k("marks"),children:n.map(({label:c,value:x})=>h.jsx("span",{"data-testid":"mark",className:k("markLabel"),style:{left:`${G(x,g,T)}%`},children:c},`${x}-mark`))})]}),w&&h.jsx(C,{"aria-hidden":!0,className:k("maxLabel"),color:"secondary",styleAs:"label",children:w||r?.(g)})]})})}),pe=({decimalPlaces:l,handleInputChange:i,inputRef:t,marks:u,min:b=0,max:s=10,step:r=1,onChange:d,onChangeEnd:a,restrictToMarks:o,setValue:n,stepMultiplier:g,value:w})=>{const[T,z]=m.useState(!1),[L,v]=m.useState(!1),N=m.useRef(w),P=m.useRef(null),e=K(),y=m.useCallback(S=>{if(!P.current)return;const p=J(P,S.clientX,s,b,r,l,u,o);p===void 0||N.current===p||(N.current=p,n(p),d?.(S,p))},[l,u,s,b,d,n,o,r]),f=m.useCallback(S=>{z(!1),v(!1),a?.(S,N.current)},[a]);m.useEffect(()=>(T?(e?.addEventListener("pointermove",y),e?.addEventListener("pointerup",f),e?.addEventListener("pointercancel",f),e?.addEventListener("blur",f),e?.addEventListener("contextmenu",f)):(e?.removeEventListener("pointermove",y),e?.removeEventListener("pointerup",f),e?.removeEventListener("pointercancel",f),e?.removeEventListener("blur",f),e?.removeEventListener("contextmenu",f)),()=>{e?.removeEventListener("pointermove",y),e?.removeEventListener("pointerup",f),e?.removeEventListener("pointercancel",f),e?.removeEventListener("blur",f),e?.removeEventListener("contextmenu",f)}),[T,e,y,f]);const A=m.useCallback(S=>{S.preventDefault(),S.stopPropagation(),t.current&&t.current.focus(),z(!0),v(!1)},[t]),E=m.useCallback(S=>{S.preventDefault(),t.current&&t.current.focus(),z(!0),v(!1);const p=J(P,S.clientX,s,b,r,l,u,o);p===void 0||N.current===p||(N.current=p,n(p),d?.(S.nativeEvent,p))},[l,t,u,s,b,d,o,n,r]),$=m.useCallback(S=>{const p=he(S,w,r,g,s,b,o,u);p===void 0||N.current===p||(v(!0),N.current=p,i({target:{value:p.toString()}}))},[w,r,g,s,b,o,u,i]);return{handleBlur:()=>v(!1),handleFocus:()=>v(!0),handleKeydownOnThumb:$,handlePointerDownOnThumb:A,handlePointerDownOnTrack:E,isDragging:T,isFocusVisible:L,sliderRef:P}},ye=m.forwardRef(function({"aria-label":i,"aria-labelledby":t,"aria-valuetext":u,accessibleMaxText:b,accessibleMinText:s,decimalPlaces:r=2,disabled:d=!1,format:a,marks:o,min:n=0,minLabel:g,max:w=100,maxLabel:T,name:z,onChange:L,onChangeEnd:v,restrictToMarks:N=!1,showTooltip:P=!0,step:e=1,stepMultiplier:y=2,value:f,defaultValue:A=n+(w-n)/2,...E},$){const[c,x]=se({controlled:f,default:A,name:"Slider",state:"value"}),{a11yProps:{"aria-labelledby":S}={},disabled:p}=ie(),j=p||d,V=m.useRef(null),D=Y(c,w,n,e,r,o,N),B=_(H(D),w,n),X=m.useRef(D),O=U=>{const I=H(U.target.value);I!==X.current&&(x(I),L?.(U.nativeEvent,I),v?.(U.nativeEvent,I),X.current=I)},{handleBlur:R,handleFocus:ee,handleKeydownOnThumb:re,handlePointerDownOnThumb:ne,handlePointerDownOnTrack:te,isDragging:q,isFocusVisible:ae,sliderRef:le}=pe({decimalPlaces:r,handleInputChange:O,inputRef:V,marks:o,min:n,max:w,step:e,value:D,onChange:L,onChangeEnd:v,restrictToMarks:N,setValue:x,stepMultiplier:y});return h.jsx(fe,{disabled:j,format:a,handlePointerDown:te,isDragging:q,min:n,minLabel:g,max:w,maxLabel:T,marks:o,progressPercentage:B,ref:$,sliderRef:le,...E,children:h.jsx(ve,{"aria-label":i,"aria-labelledby":F(S,t)||void 0,"aria-valuemax":w,"aria-valuemin":n,"aria-valuetext":u,accessibleMaxText:b,accessibleMinText:s,disabled:j,format:a,onBlur:R,onFocus:ee,handleInputChange:O,handlePointerDown:ne,handleKeydownOnThumb:re,inputRef:V,isFocusVisible:ae,min:n,minLabel:g,max:w,maxLabel:T,name:z,offsetPercentage:`${B}%`,restrictToMarks:N,sliderValue:D,showTooltip:P,step:e,stepMultiplier:y,trackDragging:q})})});export{ye as S};
