import{m as X}from"./makePrefixer-CBS7WdFM.js";import{u as ie}from"./useForkRef-BO3eHP28.js";import{u as fe}from"./useControlled-C4ZDwDBQ.js";import{b as Te,r as t,u as re,a as se,j as z,c as te,a8 as Ne}from"./index-DinP48vE.js";import{C as me}from"./CheckboxIcon-X27JsQIf.js";import{u as we}from"./SemanticIconProvider-Co3YmJPe.js";var Ce=`.saltTree {
  display: flex;
  flex-direction: column;
  gap: var(--salt-spacing-fixed-100);
  list-style: none;
  margin: 0;
  padding: 0;
  outline: none;
  width: 100%;
  box-sizing: border-box;
}

.saltTree-disabled {
  cursor: var(--salt-cursor-disabled);
}
`;const ve=Te("Tree Context",void 0),ke=ve.Provider;function de(){const c=t.useContext(ve);if(!c)throw new Error("useTreeContext must be used within a TreeProvider");return c}const be=Te("TreeNodeContext",void 0),Se=be.Provider;function ce(){return t.useContext(be)}function ye(c){return t.isValidElement(c)&&c.type===t.Fragment}function ue(c){return t.isValidElement(c)&&typeof c.props.value=="string"}function ae(c){const u=[];return t.Children.forEach(c,d=>{ye(d)?u.push(...ae(d.props.children)):d!=null&&typeof d!="boolean"&&u.push(d)}),u}function ge(c){return ae(c).filter(ue)}function Ee(c){const u=new Map,d=[],o=new Map;function g(x,v,l=!1){const R=ge(x),S=[];for(const C of R){const y=C.props.value,s=ge(C.props.children).length>0,E=l||!!C.props.disabled;u.set(y,{value:y,parentValue:v,hasChildren:s,disabled:E}),S.push(y),s&&g(C.props.children,y,E)}v!==void 0?o.set(v,S):d.push(...S)}return g(c),{nodes:u,rootValues:d,childrenOf:o}}function Ie(c,u){return c.length!==u.length?!1:c.every((d,o)=>d===u[o])}function he(c,u,d){const o=new Set(c);function g(x){const v=u.childrenOf.get(x)??[];for(const l of v)d.has(l)||(o.add(l),g(l))}for(const x of c)g(x);return Array.from(o)}function pe(c,u,d){const o=new Set(c);for(const[g,x]of u.nodes)if(x.hasChildren&&!o.has(g)&&!d.has(g)){const v=(u.childrenOf.get(g)??[]).filter(l=>!d.has(l));v.length>0&&v.every(l=>o.has(l))&&o.add(g)}return Array.from(o)}function ze(c){const{defaultExpanded:u=[],expanded:d,onExpandedChange:o,defaultSelected:g=[],selected:x,onSelectionChange:v,multiselect:l=!1,disabled:R=!1,children:S}=c,C=l?g:g.slice(0,1),y=x&&!l?x.slice(0,1):x,s=t.useMemo(()=>Ee(S),[S]),E=t.useRef(new Map),k=t.useRef(!1),f=t.useMemo(()=>{const e=new Set;for(const[n,r]of s.nodes)r.disabled&&e.add(n);return e},[s]),[N,M]=fe({controlled:d,default:u,name:"Tree",state:"expanded"}),i=t.useMemo(()=>new Set(N),[N]),F=t.useMemo(()=>{if(!l||C.length===0)return C;let e=he(C,s,f);return e=pe(e,s,f),e},[C,s,f,l]),[m,j,D]=fe({controlled:y,default:F,name:"Tree",state:"selected"}),P=t.useCallback(e=>{k.current=!0,j(e)},[]),O=t.useMemo(()=>new Set(m),[m]),[V,H]=t.useState(void 0),h=t.useCallback((e,n)=>(E.current.set(e,n),()=>{E.current.get(e)===n&&E.current.delete(e)}),[]),U=t.useCallback(e=>E.current.get(e),[]),$=t.useCallback(e=>s.nodes.get(e),[s]),B=t.useCallback(e=>{var n;return(n=s.nodes.get(e))===null||n===void 0?void 0:n.parentValue},[s]),J=t.useCallback(e=>s.childrenOf.get(e)??[],[s]),G=t.useCallback(e=>{const n=[];function r(a){const p=s.childrenOf.get(a)??[];for(const I of p)f.has(I)||(n.push(I),r(I))}return r(e),n},[s,f]),K=t.useCallback(e=>{var n;const r=[];let a=(n=s.nodes.get(e))===null||n===void 0?void 0:n.parentValue;for(;a;){var p;r.push(a),a=(p=s.nodes.get(a))===null||p===void 0?void 0:p.parentValue}return r},[s]),_=t.useCallback((e,n)=>{const r=i.has(n)?N.filter(a=>a!==n):[...N,n];M(r),o?.(e,r)},[N,i,o]),L=t.useCallback(e=>{const n=new Set,r=new Set(e);for(const a of e){let p=B(a);for(;p;){const I=J(p).filter(b=>!f.has(b));if(I.length===0){p=B(p);continue}const T=I.filter(b=>r.has(b)),A=T.length===I.length,w=T.length>0;(I.some(b=>n.has(b))||w&&!A)&&n.add(p),p=B(p)}}return n},[B,J,f]),Q=t.useMemo(()=>l?L(m):new Set,[l,m,L]);t.useEffect(()=>{if(k.current){k.current=!1;return}if(D||!l||m.length===0)return;let e=he(m,s,f);e=pe(e,s,f),Ie(m,e)||j(e)},[D,l,m,s,f]);const Z=(e,n)=>{const r=K(n);for(const a of r){const p=(s.childrenOf.get(a)??[]).filter(I=>!f.has(I));p.length!==0&&(p.every(I=>e.has(I))?e.add(a):e.delete(a))}return Array.from(e)},ee=e=>{const n=new Set(m),r=G(e);if(n.has(e)){n.delete(e);const a=new Set(r);for(const p of a)n.delete(p)}else{n.add(e);for(const a of r)n.has(a)||n.add(a)}return Z(n,e)},ne=t.useCallback((e,n)=>{if(R||f.has(n))return;let r;l?r=ee(n):r=O.has(n)?[]:[n],j(r),v?.(e,r)},[R,f,l,m,v]),q=t.useMemo(()=>{const e=[];function n(r){for(const a of r){e.push(a);const p=s.nodes.get(a);p?.hasChildren&&i.has(a)&&n(s.childrenOf.get(a)??[])}}return n(s.rootValues),e},[s,i]);return{expandedArray:N,setExpandedArray:M,expandedState:i,toggleExpanded:_,selectedState:m,selectedSet:O,setSelectedState:j,setVisibleSelectionState:P,select:ne,multiselect:l,disabled:R,disabledIdsSet:f,treeModel:s,getNodeMeta:$,getParent:B,getChildren:J,getDescendants:G,getAncestors:K,visibleNodes:q,tabbableNodeId:t.useMemo(()=>{if(V)return V;const e=q.find(n=>O.has(n));return e!==void 0?e:q[0]},[V,O,q]),registerElement:h,getElement:U,activeNode:V,setActiveNode:H,indeterminateState:Q}}const le=X("saltTree"),_e=t.forwardRef(function(u,d){const{children:o,className:g,defaultExpanded:x,expanded:v,onExpandedChange:l,defaultSelected:R,selected:S,onSelectionChange:C,multiselect:y=!1,disabled:s=!1,onKeyDown:E,onBlur:k,...f}=u,N=re();se({testId:"salt-tree",css:Ce,window:N});const M=ze({defaultExpanded:x,expanded:v,onExpandedChange:l,defaultSelected:R,selected:S,onSelectionChange:C,multiselect:y,disabled:s,children:o}),{activeNode:i,setActiveNode:F,expandedArray:m,setExpandedArray:j,expandedState:D,toggleExpanded:P,select:O,selectedSet:V,setVisibleSelectionState:H,visibleNodes:h,getNodeMeta:U,getElement:$,getParent:B,getChildren:J,treeModel:G,disabledIdsSet:K}=M,_=t.useRef(""),L=t.useRef(null),Q=t.useRef(null);t.useEffect(()=>()=>{L.current&&clearTimeout(L.current)},[]);const Z=e=>{var n;k?.(e);const r=e.relatedTarget;!((n=Q.current)===null||n===void 0)&&n.contains(r)||F(void 0)},ee=e=>{const n=$(e);return n?N?.document.activeElement===n?"already-focused":(n.focus(),n.scrollIntoView({block:"nearest",inline:"nearest"}),"focused"):"missing"},ne=e=>{if(E?.(e),s||h.length===0)return;const n=i?h.indexOf(i):-1;let r,a=!1;switch(e.key){case"ArrowDown":{a=!0;const T=n+1;T<h.length&&(r=h[T]);break}case"ArrowUp":{a=!0;const T=n-1;T>=0&&(r=h[T]);break}case"ArrowRight":if(a=!0,i){const T=U(i),A=K.has(i),w=!!T?.hasChildren,b=D.has(i);if(!A&&w)if(!b)P(e,i);else{const W=h.find(xe=>B(xe)===i);W&&(r=W)}}break;case"ArrowLeft":if(a=!0,i&&!K.has(i))if(D.has(i))P(e,i);else{const T=B(i);T&&(r=T)}break;case"Home":a=!0,r=h[0];break;case"End":a=!0,r=h[h.length-1];break;case"Enter":a=!0,i&&O(e,i);break;case" ":a=!0,i&&O(e,i);break;case"*":if(a=!0,i){const T=B(i),A=(T?J(T):G.rootValues).filter(w=>{const b=U(w);return b?.hasChildren&&!D.has(w)&&!K.has(w)});if(A.length>0){const w=[...m,...A];j(w),l?.(e,w)}}break;default:if(e.key.length===1&&!e.ctrlKey&&!e.metaKey&&!e.altKey){a=!0,L.current&&clearTimeout(L.current),_.current+=e.key.toLowerCase();const T=_.current;L.current=setTimeout(()=>{_.current=""},500);const A=i?h.indexOf(i):-1;let w=!1;for(let b=A+1;b<h.length;b++){var p;const W=$(h[b]);if(!(W==null||(p=W.textContent)===null||p===void 0)&&p.toLowerCase().startsWith(T)){r=h[b],w=!0;break}}if(!w)for(let b=0;b<=A;b++){var I;const W=$(h[b]);if(!(W==null||(I=W.textContent)===null||I===void 0)&&I.toLowerCase().startsWith(T)){r=h[b];break}}}}if((e.ctrlKey||e.metaKey)&&e.key==="a"&&y){a=!0,e.preventDefault();const T=h.filter(w=>!K.has(w)),A=T.every(w=>V.has(w))?[]:T;H(A),C?.(e,A);return}if(e.shiftKey&&(e.key==="ArrowUp"||e.key==="ArrowDown")&&y){a=!0;const T=e.key==="ArrowDown",A=i?h.indexOf(i):-1,w=T?A+1:A-1;if(w>=0&&w<h.length){const b=h[w];K.has(b)||(O(e,b),r=b)}}a&&(e.preventDefault(),e.stopPropagation()),r!==void 0&&ee(r)!=="focused"&&F(r)},q=ie(Q,d);return z.jsx(ke,{value:M,children:z.jsx("ul",{ref:q,role:"tree","aria-multiselectable":y?!0:void 0,"aria-disabled":s||void 0,className:te(le(),{[le("disabled")]:s,[le("multiselect")]:y},g),onKeyDown:ne,onBlur:Z,...f,children:o})})});var Re=`.saltTreeNodeLabel {
  flex: 1;
  font-family: var(--salt-text-fontFamily);
  font-size: var(--salt-text-fontSize);
  font-weight: var(--salt-text-fontWeight);
  line-height: var(--salt-text-lineHeight);
  letter-spacing: var(--salt-text-letterSpacing);
  word-break: break-word;
}
`;const Me=X("saltTreeNodeLabel"),Ae=t.forwardRef(function(u,d){const{children:o,className:g,...x}=u,v=re();return se({testId:"salt-tree-node-label",css:Re,window:v}),z.jsx("span",{ref:d,className:te(Me(),g),...x,children:o})});var Ve=`.saltTreeNodeExpansionIcon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--saltTreeNodeTrigger-iconSize);
  min-width: var(--saltTreeNodeTrigger-iconSize);
  height: var(--saltTreeNodeTrigger-iconSize);
  flex-shrink: 0;
  position: relative;
}

.saltTreeNodeExpansionIcon-icon {
  color: var(--salt-content-primary-foreground);
}

.saltTreeNodeExpansionIcon::before {
  content: "";
  display: block;
  position: absolute;
  width: var(--salt-size-base);
  height: var(--salt-size-base);
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}
`;const oe=X("saltTreeNodeExpansionIcon"),je=t.forwardRef(function(u,d){const{className:o,onClick:g,...x}=u,v=re();se({testId:"salt-tree-node-expansion-icon",css:Ve,window:v});const l=ce();if(!l)throw new Error("TreeNodeExpansionIcon must be used within a TreeNode");const{value:R,hasChildren:S,expanded:C,disabled:y}=l,{toggleExpanded:s}=de(),{ExpandGroupIcon:E,CollapseGroupIcon:k}=we(),f=M=>{g?.(M),!(y||!S)&&s(M,R)};if(!S)return z.jsx("span",{ref:d,className:te(oe(),oe("placeholder"),o),"aria-hidden":!0,...x});const N=C?k:E;return z.jsx("span",{ref:d,className:te(oe(),o),onClick:f,"aria-hidden":!0,...x,children:z.jsx(N,{className:oe("icon")})})});var De=`.saltTreeNodeTrigger {
  box-sizing: border-box;
  display: flex;
  align-items: flex-start;
  gap: var(--salt-spacing-100);
  width: 100%;

  padding-top: calc(var(--salt-spacing-75) + var(--salt-spacing-50));
  padding-bottom: calc(var(--salt-spacing-75) + var(--salt-spacing-50));
  padding-right: var(--salt-spacing-100);
  /* Keep a fixed spacing-100 outer left padding for all nodes, then add one
   indent step per additional level. Each indent step = (icon column width +
   inter-item gap).
   Level-1 nodes get no extra indent; level-2 gets 1 step, level-3 gets 2, etc.
   */
  --saltTreeNodeTrigger-iconSize: max(var(--salt-size-icon), 12px);
  --saltTreeNodeTrigger-indentStep: calc(var(--saltTreeNodeTrigger-iconSize) + var(--salt-spacing-100));
  --saltTreeNodeTrigger-iconOffsetY: calc((var(--salt-text-lineHeight) - var(--saltTreeNodeTrigger-iconSize)) / 2);
  --saltTreeNodeTrigger-checkboxOffsetY: calc((var(--salt-text-lineHeight) - var(--salt-size-selectable)) / 2);
  padding-left: calc(var(--salt-spacing-100) + (var(--saltTreeNodeTrigger-indentStep) * (var(--saltTreeNode-level, 1) - 1)));
  background: var(--salt-selectable-background);
  color: var(--salt-content-primary-foreground);
}

/* Account for selectable and icon token size differences */
.saltTree-multiselect .saltTreeNodeTrigger {
  --saltTreeNodeTrigger-indentStep: calc(((var(--saltTreeNodeTrigger-iconSize) + var(--salt-size-selectable)) / 2) + var(--salt-spacing-100));
}

.saltTreeNodeTrigger:hover {
  background: var(--salt-selectable-background-hover);
}

.saltTreeNode:focus-visible > .saltTreeNodeTrigger,
.saltTreeNode-focusVisible > .saltTreeNodeTrigger {
  background: var(--salt-selectable-background-hover);
}

.saltTreeNode-selected > .saltTreeNodeTrigger {
  background: var(--salt-selectable-background-selected);
  box-shadow:
    0 calc(var(--salt-size-fixed-100) * -1) 0 0 var(--salt-selectable-borderColor-selected),
    0 var(--salt-size-fixed-100) 0 0 var(--salt-selectable-borderColor-selected);
  position: relative;
  z-index: var(--salt-zIndex-default);
}

.saltTreeNode-selected:focus-visible > .saltTreeNodeTrigger,
.saltTreeNode-selected.saltTreeNode-focusVisible > .saltTreeNodeTrigger {
  background: var(--salt-selectable-background-selected);
}

.saltTreeNode-disabled > .saltTreeNodeTrigger,
.saltTreeNode-disabled:hover > .saltTreeNodeTrigger {
  opacity: 0.4;
  cursor: var(--salt-cursor-disabled);

  background: var(--salt-selectable-background);
  color: var(--salt-content-primary-foreground);
}

.saltTreeNode-selected.saltTreeNode-disabled > .saltTreeNodeTrigger {
  background: var(--salt-selectable-background-selected);
}

.saltTreeNodeTrigger > .saltTreeNode-checkbox {
  margin-top: var(--saltTreeNodeTrigger-checkboxOffsetY);
  margin-bottom: 0;
}

.saltTreeNodeTrigger > .saltTreeNodeExpansionIcon,
.saltTreeNodeTrigger > .saltTreeNode-icon {
  margin-top: var(--saltTreeNodeTrigger-iconOffsetY);
}

.saltTreeNodeTrigger > .saltIcon {
  margin-top: var(--saltTreeNodeTrigger-iconOffsetY);
  flex-shrink: 0;
  color: var(--salt-content-primary-foreground);
}
`;const Oe=X("saltTreeNodeTrigger"),Y=X("saltTreeNode"),Be=t.forwardRef(function(u,d){const{className:o,children:g,style:x,onClick:v,onFocus:l,onBlur:R,onMouseDown:S,onKeyDown:C,...y}=u,s=re();se({testId:"salt-tree-node-trigger",css:De,window:s});const E=ce();if(!E)throw new Error("TreeNodeTrigger must be used within a TreeNode");const{value:k,level:f,hasChildren:N,expanded:M,disabled:i,id:F,nodeRef:m,setNodeRef:j,selected:D,indeterminate:P,nodeChildren:O}=E,{multiselect:V,activeNode:H,setActiveNode:h,select:U,tabbableNodeId:$,registerElement:B}=de(),J=ie(t.useRef(null),d),G=t.useRef(!1),[K,_]=t.useState(!1),L=H===k,Q=$===k;t.useEffect(()=>{if(m.current)return B(k,m.current)},[k,B,m]);const Z=e=>{if(v?.(e),i)return;const n=e.target;if(N&&n.closest(".saltTreeNodeExpansionIcon"))return;const r=n.closest('[role="treeitem"]');r&&r!==m.current||(h(k),U(e,k))},ee=e=>{e.target===e.currentTarget&&(l?.(e),G.current||_(!0),G.current=!1,h(k))},ne=e=>{e.target===e.currentTarget&&(R?.(e),_(!1))},q=e=>{G.current=!0,S?.(e)};return z.jsxs("li",{ref:j,id:F,role:"treeitem","aria-expanded":N?M:void 0,"aria-selected":V?void 0:D,"aria-checked":V?P?"mixed":D:void 0,"aria-level":f,"aria-disabled":i||void 0,tabIndex:Q?0:-1,className:te(Y(),{[Y("expanded")]:M,[Y("selected")]:D&&!V,[Y("active")]:L,[Y("disabled")]:i,[Y("hasChildren")]:N,[Y("focusVisible")]:K},o),style:{"--saltTreeNode-level":f,...x},onClick:Z,onFocus:ee,onBlur:ne,onMouseDown:q,onKeyDown:C,...y,children:[z.jsxs("span",{ref:J,className:Oe(),children:[z.jsx(je,{}),V&&z.jsx(me,{checked:D,indeterminate:P,className:Y("checkbox")}),g]}),N&&M&&z.jsx("ul",{role:"group",className:Y("group"),children:O})]})});var Pe=`.saltTreeNode {
  list-style: none;
  position: relative;
  cursor: var(--salt-cursor-hover);
}

.saltTreeNode:focus {
  outline: none;
}

/* Focus visible styles - applied when keyboard navigation is used */
.saltTreeNode:focus-visible > .saltTreeNodeTrigger,
.saltTreeNode-focusVisible > .saltTreeNodeTrigger {
  outline: var(--salt-focused-outline);
  outline-offset: calc(var(--salt-size-fixed-100) * -2);
  position: relative;
  z-index: calc(var(--salt-zIndex-default) + 1);
}

/* Selected + focus visible */
.saltTreeNode-selected:focus-visible > .saltTreeNodeTrigger,
.saltTreeNode-selected.saltTreeNode-focusVisible > .saltTreeNodeTrigger {
  outline: var(--salt-focused-outline);
  outline-offset: calc(var(--salt-size-fixed-100) * -2);
  z-index: calc(var(--salt-zIndex-default) + 1);
}

.saltTreeNode-group {
  display: flex;
  flex-direction: column;
  gap: var(--salt-spacing-fixed-100);
  list-style: none;
  margin: 0;
  padding: 0;
  padding-top: var(--salt-spacing-fixed-100);
}

.saltTreeNode-checkbox {
  flex-shrink: 0;
  height: var(--salt-size-selectable);
}

.saltTreeNode-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: var(--saltTreeNodeTrigger-iconSize);
  min-width: var(--saltTreeNodeTrigger-iconSize);
  height: var(--saltTreeNodeTrigger-iconSize);
  flex-shrink: 0;
}

.saltTreeNode-icon > * {
  color: var(--salt-content-primary-foreground);
}
`;const Ke=X("saltTreeNode");function Le(c){const u=[],d=[];for(const o of ae(c))ue(o)?d.push(o):u.push(o);return{contentChildren:u,nodeChildren:d}}const qe=t.forwardRef(function(u,d){const{value:o,label:g,icon:x,disabled:v,children:l}=u,R=re();se({testId:"salt-tree-node",css:Pe,window:R});const S=Ne(),{expandedState:C,selectedSet:y,disabled:s,disabledIdsSet:E,indeterminateState:k}=de(),f=ce(),N=(f?.level??0)+1,M=s||f?.disabled||v||E.has(o),i=C.has(o),F=y.has(o),m=k.has(o),j=g!==void 0,{contentChildren:D,nodeChildren:P}=t.useMemo(()=>j?{contentChildren:[],nodeChildren:ae(l)}:Le(l),[l,j]),O=P.some(ue),V=t.useRef(null),H=ie(V,d),h=t.useMemo(()=>({value:o,level:N,hasChildren:O,expanded:i,disabled:M,id:S,nodeRef:V,setNodeRef:H,selected:F,indeterminate:m,nodeChildren:P}),[o,N,O,i,M,S,H,F,m,P]),U=j?z.jsxs(Be,{children:[x?z.jsx("span",{className:Ke("icon"),children:z.jsx(x,{"aria-hidden":!0})}):null,z.jsx(Ae,{children:g})]}):null;return z.jsx(Se,{value:h,children:j?U:D})});export{_e as T,qe as a,Be as b,Ae as c};
