import{m as b}from"./makePrefixer-CBS7WdFM.js";import{r as t,u as g,a as x,j as y,c as S}from"./index-DinP48vE.js";const h=50,w=({onKeyUp:c,onBlur:r,onClick:a,targetRef:o,targetClass:d})=>{const[n,v]=t.useState(),l=t.useRef(void 0),i=t.useRef(void 0);if(t.useEffect(()=>{o?.current&&v(o.current)},[o]),!n)return{};const k=()=>{const e=n.getAttribute("tabIndex");l.current=e||e==="0",l.current||(i.current=!0,n.setAttribute("tabIndex","-1"))},p=()=>{!l.current&&i.current&&n.removeAttribute("tabIndex")},s=()=>{i.current=!1,n.classList.add(d)},u=()=>{i.current=!0,p(),n.classList.remove(d)};function f(){k(),setTimeout(()=>{n?.focus()},h),n?.addEventListener("focus",s,{once:!0}),n?.addEventListener("blur",u,{once:!0})}return{onBlur:e=>{setTimeout(p,h),r?.(e)},onClick:e=>{f(),a?.(e)},onKeyUp:e=>{(e.key==="Enter"||e.key===" ")&&f(),c?.(e)}}};var T=`/*Styles applied when the link is focused to hide the Skip Link when not in focus*/
.saltSkipLink {
  top: 0;
  left: 0;
  opacity: 0;
  width: 1px;
  height: 1px;
  margin: 0;
  padding: 0;
  overflow: hidden;
  position: absolute;
  display: flex;
  align-items: center;
  box-sizing: border-box;
  color: var(--salt-content-primary-foreground);
  letter-spacing: var(--salt-text-letterSpacing);
  text-decoration: var(--salt-typography-textDecoration-underline);
  font-family: var(--salt-text-fontFamily);
  white-space: nowrap;
  background: var(--saltSkipLink-background, var(--salt-container-primary-background));
  z-index: calc(var(--salt-zIndex-appHeader) + 1);
}

/* Styles applied when the link is focused to display the Skip Link only when in focus*/
.saltSkipLink:focus {
  opacity: 1;
  width: auto;
  height: calc(var(--salt-size-base) + var(--salt-spacing-200));
  padding: var(--salt-spacing-100) var(--salt-spacing-300);
  outline: var(--salt-focused-outline);
  outline-offset: calc(-1 * var(--salt-focused-outlineWidth));
  box-shadow: var(--salt-overlayable-shadow);
}

@keyframes fade-out-back-outline {
  /* required animation to apply an opacity fade-out-back to outline */
  0% {
    outline-color: var(--salt-focused-outlineColor);
  }
  100% {
    outline-color: transparent;
  }
}

.saltSkipLink-target {
  animation: fade-out-back-outline var(--salt-duration-notable) var(--salt-animation-timing-function) both;
  outline: var(--salt-focused-outline);
}
@media (prefers-reduced-motion: reduce) {
  .saltSkipLink-target {
    animation: none;
  }
}
`;const m=b("saltSkipLink"),F=t.forwardRef(function({className:r,targetId:a,children:o,onKeyUp:d,onBlur:n,onClick:v,...l},i){const[k,p]=t.useState(!1),s=g();x({testId:"salt-skip-link",css:T,window:s});const u=t.useRef(null);t.useEffect(()=>{s&&(u.current=s.document.getElementById(a)),p(!!u.current)},[a,s]);const f=w({onKeyUp:d,onBlur:n,onClick:v,targetRef:u,targetClass:m("target")});return k?y.jsx("a",{className:S(m(),r),href:`#${a}`,ref:i,target:"_self",...f,...l,children:o}):null});export{F as S};
