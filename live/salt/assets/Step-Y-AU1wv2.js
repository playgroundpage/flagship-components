import{m as x}from"./makePrefixer-CBS7WdFM.js";import{u as V}from"./useControlled-C4ZDwDBQ.js";import{r as o,j as t,u as m,a as h,c as f,d as Y}from"./index-DinP48vE.js";import{B as q}from"./Button-Bwz4E-OF.js";import{u as B}from"./SemanticIconProvider-Co3YmJPe.js";import{T as G}from"./Text-Bs3DIqjj.js";const z=o.createContext("horizontal"),C=o.createContext(-1);function K({orientation:a,children:n}){const e=o.useContext(C);return t.jsx(z.Provider,{value:a,children:t.jsx(C.Provider,{value:e+1,children:n})})}var Q=`.saltStepper {
  grid-area: stepper;
  width: 100%;
  height: 100%;

  margin: 0;
  padding: 0;
  list-style-type: none;
  transition-duration: var(--salt-duration-perceptible);
  transition-timing-function: ease-in-out;
  transition-property: opacity, visibility;
}

@media (prefers-reduced-motion) {
  .saltStepper {
    transition-duration: var(--salt-duration-instant);
  }
}

.saltStepper-horizontal {
  display: flex;
  flex-direction: row;
}

.saltStepper-vertical {
  display: flex;
  flex-direction: column;
  overflow: hidden;
}

.saltStepper-vertical > .saltStep.saltStep-expanded > .saltStepper {
  opacity: 1;
  visibility: visible;
}

.saltStepper-vertical > .saltStep.saltStep-collapsed > .saltStepper {
  opacity: 0;
  visibility: hidden;
}
`;const E=x("saltStepper"),U=o.forwardRef(function({orientation:n,children:e,className:i,...s},r){const p=m(),g=o.useContext(z),v=n||g;return h({testId:"salt-stepper",css:Q,window:p}),t.jsx(K,{orientation:v,children:t.jsx("ol",{className:f(E(),E(v),i),ref:r,...s,children:e})})});function A(a){return o.Children.toArray(a).some(n=>o.isValidElement(n)&&(n.props.stage==="active"||A(n.props.children)))}var X=`.saltStepConnector {
  grid-area: connector;

  transition-duration: inherit;
  transition-timing-function: inherit;
  transition-property: opacity, min-height;
}

.saltStepper-horizontal .saltStepConnector {
  position: absolute;
  transform: translateY(-100%);
  top: calc(var(--step-icon-size) / 2);
  left: calc(50% + calc(var(--step-icon-size) / 2 + var(--salt-spacing-100)));
  right: calc(-50% + calc(var(--step-icon-size) / 2 + var(--salt-spacing-100)));

  border-top-width: var(--salt-size-fixed-200);
  border-top-style: var(--salt-borderStyle-dotted);
  border-top-color: var(--salt-sentiment-neutral-track);
}

.saltStepper-horizontal .saltStep-stage-completed > .saltStepConnector,
.saltStepper-horizontal .saltStep-stage-inprogress > .saltStepConnector {
  border-top-style: var(--salt-borderStyle-solid);
  border-top-color: var(--salt-sentiment-accent-track);
}

.saltStepper-vertical .saltStepConnector {
  min-height: var(--salt-spacing-300);
  align-self: stretch;
  justify-self: center;

  border-left-width: var(--salt-size-fixed-200);
  border-left-style: var(--salt-borderStyle-dotted);
  border-left-color: var(--salt-sentiment-neutral-track);
}

.saltStepper-vertical .saltStep-stage-completed > .saltStepConnector,
.saltStepper-vertical .saltStep-stage-inprogress > .saltStepConnector {
  border-left-style: var(--salt-borderStyle-solid);
  border-left-color: var(--salt-sentiment-accent-track);
}

.saltStep-depth-0.saltStep:not(.saltStep-expanded):last-child > .saltStepConnector {
  opacity: 0;
  min-height: 0;
}

.saltStep-depth-0.saltStep-expanded:last-child .saltStep:not(.saltStep-expanded):last-child .saltStepConnector {
  opacity: 0;
  min-height: 0;
}
`;const Z=x("saltStepConnector");function tt(){const a=m();return h({testId:"salt-step-connector",css:X,window:a}),t.jsx("div",{"aria-hidden":!0,className:Z()})}var et=`.saltStepExpandTrigger {
  grid-area: expand;
}

.saltButton.saltStepExpandTrigger:focus-visible {
  outline-offset: calc(-1 * var(--salt-focused-outlineWidth));
}
`;const nt=x("saltStepExpandTrigger");function at({id:a,expanded:n,className:e,...i}){const{CollapseIcon:s,ExpandIcon:r}=B(),p=m();return h({testId:"salt-step-expand-trigger",css:et,window:p}),t.jsx(q,{id:a,sentiment:"neutral",appearance:"transparent",className:f(nt(),e),...i,children:n?t.jsx(s,{"aria-hidden":!0}):t.jsx(r,{"aria-hidden":!0})})}var st=`.saltStepIcon {
  grid-area: icon;

  display: flex;
  justify-content: center;
  align-items: center;
  justify-self: center;
}

.saltStepper-vertical .saltStepIcon {
  height: var(--salt-size-base);
}

.saltStep-stage-pending > .saltStepIcon,
.saltStep-stage-locked > .saltStepIcon {
  --saltIcon-color: var(--salt-content-secondary-foreground);
}

.saltStep-stage-inprogress > .saltStepIcon,
.saltStep-stage-active > .saltStepIcon {
  --saltIcon-color: var(--salt-status-info-foreground-decorative);
}

.saltStep-stage-completed > .saltStepIcon {
  --saltIcon-color: var(--salt-status-success-foreground-decorative);
}

.saltStep-status-warning > .saltStepIcon {
  --saltIcon-color: var(--salt-status-warning-foreground-decorative);
}

.saltStep-status-error > .saltStepIcon {
  --saltIcon-color: var(--salt-status-error-foreground-decorative);
}
`;const rt=x("saltStepIcon");function it({status:a,stage:n,size:e,sizeMultiplier:i=e||1.5,className:s,...r}){const p=m(),g=ot({stage:n,status:a});return h({testId:"salt-step-icon",css:st,window:p}),t.jsx(g,{size:i,className:f(rt(),s),...r})}function ot({stage:a,status:n}){const e=B();return o.useMemo(()=>({error:e.ErrorIcon,warning:e.WarningIcon,active:e.ActiveIcon,completed:e.CompletedIcon,pending:e.PendingIcon,inprogress:e.InProgressIcon,locked:e.LockedIcon}),[e])[n||a]}function I({children:a,...n}){return t.jsx("div",{className:"salt-visuallyHidden",...n,children:a})}var lt=`.saltStepText-label {
  grid-area: label;
}

.saltStepper-horizontal .saltStepText-label {
  margin-top: var(--salt-spacing-50);
}

.saltStepper-vertical .saltStepText-label {
  padding-top: var(--salt-spacing-75);
  padding-bottom: var(--salt-spacing-75);
  padding-left: calc(var(--step-depth) * var(--salt-spacing-100));
}

.saltStep-stage-active > .saltText.saltStepText-label,
.saltStep-collapsed.saltStep-hasActiveStep > .saltText.saltStepText-label {
  font-weight: var(--salt-text-fontWeight-bolder);
}

/* A collapsed step that contains active step. JS fallback is in hasActiveStep.ts */
@supports selector(:has(*)) {
  .saltStep-collapsed:has(.saltStep-stage-active) > .saltText.saltStepText-label {
    font-weight: var(--salt-text-fontWeight-bolder);
  }
}

.saltStepText-description {
  grid-area: description;
}

.saltStepper-vertical .saltStepText-description {
  padding-bottom: var(--salt-spacing-300);
  padding-left: calc(var(--step-depth) * var(--salt-spacing-100));
}
`;const W=x("saltStepText");function k({id:a,purpose:n,className:e,styleAs:i=n==="description"?"label":void 0,color:s=n==="description"?"secondary":void 0,children:r,...p}){const g=m();return h({testId:"salt-step-text",css:lt,window:g}),t.jsx(G,{id:a,styleAs:i,color:s,className:f(W(),W(n),e),...p,children:r})}var pt=`.saltStep {
  /* Copy of size calculations of <Icon /> */
  --step-icon-base-size: var(--salt-size-icon);
  --step-icon-size-multiplier: var(--saltIcon-size-multiplier, 1.5);
  --step-icon-size: calc(var(--step-icon-base-size) * var(--step-icon-size-multiplier));
  --step-depth: var(--saltStep-depth, 0);
}

.saltStepper-horizontal .saltStep {
  position: relative;
  display: grid;
  grid-template-columns: 1fr;
  grid-template-rows: repeat(3, min-content);
  grid-template-areas:
    "icon"
    "label"
    "description";
  justify-items: center;
  align-items: center;
  text-align: center;
  flex: 1;
  padding: 0 var(--salt-spacing-25);
}

.saltStepper-vertical .saltStep {
  display: grid;
  grid-template-columns: var(--step-icon-size) 1fr min-content;
  grid-template-areas:
    "icon            label           expand"
    "connector       description     ."
    "stepper         stepper         stepper";
  justify-items: start;
  align-items: start;
  gap: 0 var(--salt-spacing-100);
  width: 100%;
  transition-duration: inherit;
  transition-timing-function: inherit;
  transition-property: grid-template-rows;
}

.saltStepper-vertical .saltStep-terminal {
  grid-template-areas:
    "icon            label           label"
    "connector       description     description"
    "stepper         stepper         stepper";
}

.saltStepper-vertical > .saltStep.saltStep-expanded {
  grid-template-rows:
    var(--salt-size-base)
    min-content
    1fr;
}

.saltStepper-vertical > .saltStep.saltStep-collapsed {
  grid-template-rows:
    var(--salt-size-base)
    min-content
    0fr;
}
`;const S=x("saltStep"),xt=o.forwardRef(function({id:n,label:e,description:i,status:s,stage:r="pending",expanded:p,defaultExpanded:g,onToggle:v,className:P,style:_,children:y,...R},M){const c=Y(n),O=m(),b=o.useContext(C),w=o.useContext(z),d=!!y,[u,D]=V({name:"Step",state:"expanded",controlled:p,default:!!g});h({testId:"salt-step",css:pt,window:O}),o.useEffect(()=>{},[b,w,d]);const F=r==="active"?"step":void 0,H=b===0?1.5:1,T=s||(r==="inprogress"?"in progress":r),j=`${c}-label`,$=`${c}-description`,J=`${c}-expand-trigger`,N=`${c}-nested-stepper`,l={stateId:`${c}-sr-only-state`,stateText:T!=="active"?T:"",substepsId:`${c}-sr-only-substeps`,substepsText:"substeps",toggleSubstepsId:`${c}-sr-only-toggle-substeps`,toggleSubstepsText:"toggle substeps"};return t.jsxs("li",{id:c,"aria-current":F,className:f(S(),S(`stage-${r}`),S(`depth-${b}`),s&&S(`status-${s}`),!d&&S("terminal"),d&&A(y)&&S("hasActiveStep"),d&&u&&S("expanded"),d&&!u&&S("collapsed"),P),style:{"--saltStep-depth":b,..._},...R,ref:M,children:[t.jsx(I,{children:`${e} ${i!==void 0?i:""} ${l.stateText}`}),d&&t.jsxs(t.Fragment,{children:[t.jsx(I,{id:l.toggleSubstepsId,"aria-hidden":!0,children:l.toggleSubstepsText}),t.jsx(I,{id:l.substepsId,"aria-hidden":!0,children:l.substepsText}),t.jsx(I,{id:l.stateId,"aria-hidden":!0,children:l.stateText})]}),t.jsx(tt,{}),t.jsx(it,{stage:r,status:s,sizeMultiplier:H,"aria-hidden":!0}),e&&t.jsx(k,{id:j,purpose:"label","aria-hidden":!0,children:e}),i&&t.jsx(k,{id:$,purpose:"description",color:s,"aria-hidden":!0,children:i}),d&&w==="vertical"&&t.jsx(at,{id:J,"aria-expanded":u,"aria-controls":N,"aria-labelledby":[j,$,l.stateId,l.toggleSubstepsId].join(" "),expanded:u,onClick:L=>{v?.(L),D(!u)}}),d&&w==="vertical"&&t.jsx(U,{id:N,"aria-labelledby":[j,l.substepsId].join(" "),"aria-hidden":!u,hidden:!u,children:y})]})});export{U as S,xt as a};
