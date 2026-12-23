import{m as w}from"./makePrefixer-CBS7WdFM.js";import{r as u,u as y,d as C,a as P,c as h,j as f}from"./index-DinP48vE.js";import{u as I}from"./SidePanelTitle-Cmby6AM0.js";const j=["class","hidden","style"];function H(b){const[l,i]=u.useState(!1);return u.useEffect(()=>{const e=b.current,t=e?.ownerDocument.defaultView;if(!e||!t)return;let n;const o=()=>{n=void 0;const d=e.scrollHeight>e.clientHeight||e.scrollWidth>e.clientWidth;i(c=>c===d?c:d)},r=()=>{n===void 0&&(n=t.requestAnimationFrame(o))};r();const a=t.ResizeObserver?new t.ResizeObserver(r):void 0;a?.observe(e);const s=t.MutationObserver?new t.MutationObserver(r):void 0;return s?.observe(e,{attributeFilter:j,attributes:!0,characterData:!0,childList:!0,subtree:!0}),()=>{n!==void 0&&t.cancelAnimationFrame(n),a?.disconnect(),s?.disconnect()}},[b]),l}var L=`.saltSidePanelContent {
  display: flex;
  flex-direction: column;
  flex: 1;
  min-height: 0;
}

.saltSidePanelContent-body {
  flex: 1;
  min-height: 0;
  overflow: auto;
}
`;const p=w("saltSidePanelContent"),W=u.forwardRef(function(l,i){const{children:e,className:t,"aria-labelledby":n,"aria-label":o,...r}=l,{titleId:a}=I(),s=y(),d=C(),c=u.useRef(null),m=H(c);P({testId:"salt-side-panel-content",css:L,window:s});const x=n,g=o;let v,S;return m&&(x?v=x:a?v=h(a,d)||void 0:S=g??"Content"),f.jsxs("div",{ref:i,className:h(p(),t),...r,children:[m?f.jsx("span",{id:d,hidden:!0,children:"content"}):null,f.jsx("div",{ref:c,className:p("body"),...m&&{role:"region",tabIndex:0,"aria-labelledby":v,"aria-label":S},children:e})]})});var N=`.saltSidePanelHeader {
  display: flex;
  align-items: flex-start;
  flex-shrink: 0;
  gap: var(--salt-spacing-100);
  padding: 0 0 var(--salt-spacing-300);
}
`;const R=w("saltSidePanelHeader"),k=u.forwardRef(function(l,i){const{children:e,className:t,...n}=l,o=y();return P({testId:"salt-side-panel-header",css:N,window:o}),f.jsx("div",{ref:i,className:h(R(),t),...n,children:e})});export{k as S,W as a};
