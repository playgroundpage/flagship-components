import{b as N,r,u as C,a as h,j as s,c as S}from"./index-DinP48vE.js";import{m as v}from"./makePrefixer-CBS7WdFM.js";import{u as y}from"./SemanticIconProvider-Co3YmJPe.js";import{T as w}from"./Text-Bs3DIqjj.js";var k=`.saltCompactStep {
  display: flex;
  flex: 1;
  align-items: flex-start;
  min-width: 0;
}

.saltCompactStep-icon {
  --saltIcon-margin: calc((var(--salt-text-lineHeight) - max(var(--salt-size-icon), 12px)) / 2) var(--salt-spacing-75) 0 0;
  flex: none;
}

.saltCompactStep-label {
  min-width: 0;
}

/* Visually hidden state for screen readers, left out when the visible text is copied. */
.saltCompactStep-state {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip: rect(0, 0, 0, 0);
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
  user-select: none;
  -webkit-user-select: none;
}

.saltCompactStep-stage-locked .saltCompactStep-icon {
  --saltIcon-color: var(--salt-content-secondary-foreground);
}

.saltCompactStep-status-warning .saltCompactStep-icon {
  --saltIcon-color: var(--salt-status-warning-foreground-decorative);
}

.saltCompactStep-status-error .saltCompactStep-icon {
  --saltIcon-color: var(--salt-status-error-foreground-decorative);
}
`;const b=N("CompactStepperContext",!1),d=v("saltCompactStep");function E(t){const e=y();return r.useMemo(()=>({error:e.ErrorIcon,warning:e.WarningIcon,locked:e.LockedIcon}),[e])[t]}const $=r.forwardRef(function({label:e,stage:n="pending",status:a,className:o,...c},m){const p=C();h({testId:"salt-compact-step",css:k,window:p});const l=r.useContext(b);r.useEffect(()=>{},[l]);const u=a??n,f=E(u),x=u!=="active"?u:void 0;return s.jsxs("span",{className:S(d(),d(`stage-${n}`),a&&d(`status-${a}`),o),ref:m,...c,children:[f&&s.jsx(f,{className:d("icon"),size:1,"aria-hidden":!0}),s.jsx(w,{as:"span",styleAs:"inherit",fontWeight:"bolder",className:d("label"),children:e}),x&&s.jsx("span",{className:d("state"),children:`, ${x}`})]})});var z=`.saltCompactStepper {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: var(--salt-spacing-50);
}

.saltCompactStepper-barContainer {
  display: flex;
  align-items: center;
  width: 100%;
  height: var(--salt-size-bar);
}

.saltCompactStepper-bar {
  flex: none;
  align-self: stretch;

  background: var(--salt-sentiment-accent-background);
  border-radius: var(--salt-palette-corner-strongest);
}

.saltCompactStepper-track {
  flex: 1;
  min-width: 0;

  border-top-width: var(--salt-size-fixed-200);
  border-top-style: var(--salt-borderStyle-dotted);
  border-top-color: var(--salt-sentiment-neutral-track);
}

.saltCompactStepper-text {
  display: flex;
  align-items: flex-start;
  text-align: start;
  overflow-wrap: anywhere;
}

.saltCompactStepper-count {
  flex: none;
  margin-inline-end: var(--salt-spacing-100);
}

.saltCompactStepper-separator {
  flex: none;
  font-size: 0;
  line-height: 0;
  white-space: pre;
}
`;function I(t){return t.stage==="active"||t.stage==="locked"}function W(t){const e=t.findIndex(I);if(e!==-1)return e;const n=t.findIndex(a=>a.stage!=="completed");return n!==-1?n:t.length-1}function R(t){return r.isValidElement(t)&&t.type===r.Fragment}function T(t){return r.isValidElement(t)&&t.type===$}function j(t){const e=[];return r.Children.forEach(t,n=>{R(n)?e.push(...j(n.props.children)):n!=null&&typeof n!="boolean"&&e.push(n)}),e}function V(t){const e=j(t),n=e.filter(T),a=n.map(p=>{const{stage:l="pending"}=p.props;return{element:p,stage:l}}),o=W(a),c=o===-1?void 0:a[o],m=c?.stage==="pending"?o:o+1;return{steps:a,currentIndex:o,current:c,progress:c?m/a.length*100:0,currentCount:a.filter(I).length,hasNonStepChild:e.length>n.length}}const i=v("saltCompactStepper"),A=r.forwardRef(function({children:e,className:n,...a},o){const c=C();h({testId:"salt-compact-stepper",css:z,window:c});const{steps:m,currentIndex:p,current:l,progress:u,currentCount:f,hasNonStepChild:x}=V(e),g=m.length;return r.useEffect(()=>{},[g,f,x]),s.jsx(b.Provider,{value:!0,children:s.jsxs("div",{role:"group",className:S(i(),n),ref:o,...a,children:[s.jsxs("div",{className:i("barContainer"),children:[l&&s.jsx("div",{className:i("bar"),style:{width:`${u}%`}}),s.jsx("div",{className:i("track")})]}),l&&s.jsxs(w,{className:i("text"),children:[s.jsx("span",{className:i("count"),children:`Step ${p+1} of ${g}:`}),s.jsx("span",{className:i("separator"),children:" "}),l.element]})]})})});export{A as C,$ as a};
