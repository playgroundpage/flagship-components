import{m as M}from"./makePrefixer-CBS7WdFM.js";import{o as U}from"./ownerDocument-HhNI1QTo.js";import{u as q}from"./useControlled-C4ZDwDBQ.js";import{u as _}from"./useForkRef-BO3eHP28.js";import{r as a,u as $,a as H,e as J,j as E,c as Q}from"./index-DinP48vE.js";import{a as X}from"./ToggleButton-C-FxrHiJ.js";var Y=`.saltToggleButtonGroup {
  --toggleButtonGroup-borderWidth: var(--salt-size-fixed-100);

  display: flex;
  background: var(--salt-container-primary-background);
  border: var(--toggleButtonGroup-borderWidth) var(--salt-borderStyle-solid) var(--salt-container-bold-borderColor);
  border-radius: var(--salt-palette-corner-weak, 0);
  width: fit-content;
  gap: var(--salt-spacing-50);
  padding: calc(var(--salt-spacing-50) - var(--toggleButtonGroup-borderWidth));
  flex-direction: row;
}

.saltToggleButtonGroup-disabled {
  background: var(--salt-container-primary-background-disabled);
  border-color: var(--salt-container-bold-borderColor-disabled);
  cursor: var(--salt-cursor-disabled);
}

.saltToggleButtonGroup-readOnly {
  background: var(--salt-container-primary-background);
  border-color: var(--salt-container-bold-borderColor);
  cursor: var(--salt-cursor-disabled);
}

.saltToggleButtonGroup .saltToggleButton {
  border-radius: var(--salt-palette-corner-weaker, 0);
}

.saltToggleButtonGroup-horizontal .saltToggleButton {
  height: calc(var(--salt-size-base) - var(--salt-spacing-100));
}

.saltToggleButtonGroup-vertical {
  flex-direction: column;
}

.saltToggleButtonGroup-vertical .saltToggleButton {
  justify-content: start;
}
`;const m=M("saltToggleButtonGroup");function h(n,t){return Array.isArray(n)&&Array.isArray(t)?n.length===t.length&&n.every((s,l)=>s===t[l]):n===t}const I=n=>[...n].sort((t,s)=>{const l=t.element.compareDocumentPosition(s.element);return l&Node.DOCUMENT_POSITION_FOLLOWING?-1:l&Node.DOCUMENT_POSITION_PRECEDING?1:0}),Z=(n,t)=>n.length===t.length&&n.every((s,l)=>s===t[l]),lo=a.forwardRef(function(t,s){const{appearance:l,children:k,className:R,value:S,defaultValue:P,disabled:p,onChange:f,onKeyDown:c,orientation:y="horizontal",readOnly:v,sentiment:x,...j}=t,K=$();H({testId:"salt-toggle-button-group",css:Y,window:K});const T=a.useRef(null),W=_(s,T),[g,V]=q({default:P,controlled:S,name:"ToggleButtonGroup",state:"value"}),[i,z]=a.useState(g),[b,w]=a.useState([]),C=a.useCallback((o,e)=>{const r={element:e,value:o};return w(u=>I([...u.filter(d=>d.element!==e),r])),()=>{w(u=>u.includes(r)?u.filter(d=>d!==r):u)}},[]);J(()=>{w(o=>{const e=I(o);return Z(o,e)?o:e})},[k]);const O=a.useCallback((o,...e)=>{const r=e.length===0?o.currentTarget.value:e[0];V(r),h(g,r)||f?.(o)},[f,g]),D=a.useCallback(o=>h(g,o),[g]),N=a.useCallback(o=>{z(o)},[]),A=a.useCallback(o=>b.length===0?i===o||i===void 0||i==="":h(b.some(e=>h(e.value,i))?i:b[0].value,o),[i,b]),F=a.useMemo(()=>({appearance:l,disabled:p,focus:N,isFocused:A,isSelected:D,orientation:y,readOnly:v,registerButton:C,select:O,sentiment:x}),[l,p,N,A,D,y,v,C,O,x]),L=o=>{var e;if(o.altKey||o.ctrlKey||o.metaKey){c?.(o);return}const r=Array.from(((e=T.current)===null||e===void 0?void 0:e.querySelectorAll("button:not([disabled])"))??[]),u=U(T.current),d=r.indexOf(u.activeElement);switch(o.key){case"ArrowDown":case"ArrowRight":if(r.length>0){var B;o.preventDefault(),(B=r[(d+1)%r.length])===null||B===void 0||B.focus()}break;case"ArrowUp":case"ArrowLeft":if(r.length>0){var G;o.preventDefault(),(G=r[(d-1+r.length)%r.length])===null||G===void 0||G.focus()}}c?.(o)};return E.jsx(X.Provider,{value:F,children:E.jsx("div",{"aria-disabled":p,"aria-readonly":v,className:Q(m(),m(y),p&&m("disabled"),v&&m("readOnly"),R),role:"radiogroup",ref:W,onKeyDown:L,...j,children:k})})});export{lo as T};
