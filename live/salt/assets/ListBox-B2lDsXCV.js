import{d as Y,u as Z,L as $,i as ee,a as te,g as oe}from"./Option-DKycd2qg.js";import{m as ne}from"./makePrefixer-CBS7WdFM.js";import{u as ie}from"./useForkRef-BO3eHP28.js";import{r as l,u as ae,a as se,j as h,c as re}from"./index-DinP48vE.js";var le=`.saltListBox {
  display: flex;
  flex-direction: column;
  gap: var(--salt-spacing-fixed-100);
  background: var(--salt-container-primary-background);
  overflow: auto;
  padding-top: 1px;
  padding-bottom: 1px;
  box-sizing: border-box;
  isolation: isolate;
  position: relative;
  max-height: inherit;
}

.saltListBox-bordered {
  border: var(--salt-size-fixed-100) var(--salt-borderStyle-solid) var(--salt-container-bold-borderColor);
  border-radius: var(--salt-palette-corner, 0);
}

.saltListBox:focus-visible {
  outline: none;
}
`;const w=ne("saltListBox"),ge=l.forwardRef(function(y,L){const{bordered:O,className:B,children:S,defaultSelected:k,disabled:d,selected:C,onSelectionChange:D,multiselect:g,valueToString:K=Y,onKeyDown:u,onFocus:c,onBlur:f,...F}=y,R=ae();se({testId:"salt-list-box",css:le,window:R});const v=Z({multiselect:g,defaultSelected:k,selected:C,onSelectionChange:D,valueToString:K,disabled:d}),{activeState:t,setActive:i,getOptionAtIndex:M,getIndexOfOption:N,getOptionsMatching:T,getOptionFromSearch:A,getFirstOption:x,getLastOption:I,getOptionAfter:j,getOptionBefore:P,getOptionPageAbove:E,getOptionPageBelow:z,selectedState:m,select:V,setFocusVisibleState:a,setFocusedState:b,setListRef:W}=v,s=l.useRef(""),p=l.useRef(void 0),_=e=>{p.current&&clearTimeout(p.current),s.current+=e.key,p.current=window.setTimeout(()=>{s.current=""},500);const n=A(s.current,t);n&&(i(n),a(!0))},q=e=>{if(u?.(e),ee(e)||(e.key.length===1&&!e.ctrlKey&&!e.metaKey&&!e.altKey&&(e.preventDefault(),e.stopPropagation(),_(e)),!t&&!x()))return;const n=te(e.key);n&&e.preventDefault();const o=n?oe(e.key,t,{getFirstOption:x,getLastOption:I,getOptionAfter:j,getOptionBefore:P,getOptionPageAbove:E,getOptionPageBelow:z}):void 0;switch(e.key){case"Enter":case" ":if(t?.disabled||s.current.trim().length>0&&e.key===" "){e.preventDefault();return}if(!t)return;e.preventDefault(),V(e,t)}o&&o.data.id!==t?.id&&(i(o.data),a(!0))},r=l.useRef(!1),G=()=>{r.current=!0},H=e=>{if(r.current){r.current=!1;return}a(!0),r.current=!1;const n=t?N(t):-1;let o;n>0||(m.length>0&&(o=T(X=>X.value===m[0]).pop()),o||(o=M(0)),i(o?.data),b(!0),c?.(e))},J=e=>{b(!1),i(void 0),f?.(e)},Q=()=>{a(!1),i(void 0)},U=ie(W,L);return h.jsx($,{value:v,children:h.jsx("div",{className:re(w(),{[w("bordered")]:O},B),role:"listbox","aria-activedescendant":t?.id,"aria-disabled":d||void 0,"aria-multiselectable":g,tabIndex:d?-1:0,onKeyDown:q,onBlur:J,onFocus:H,onMouseOver:Q,onMouseDown:G,ref:U,...F,children:S})})});export{ge as L};
