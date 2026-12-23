import{u as D,g as W,e as F}from"./index.module-C_MGF9dr.js";import{m as y}from"./makePrefixer-CBS7WdFM.js";import{r,u as I,a as L,j as C,c as j}from"./index-DinP48vE.js";import{r as M}from"./renderProps-JItLlL_r.js";var P=`.saltCarouselTab {
  position: relative;
  width: var(--salt-size-selectable);
  height: var(--salt-size-selectable);
  border: none;
  box-shadow: inset 0 0 0 var(--salt-size-fixed-100) var(--salt-selectable-borderColor);
  -webkit-tap-highlight-color: var(--salt-selectable-borderColor-hover);
  -webkit-appearance: none;
  appearance: none;
  background-color: transparent;
  touch-action: manipulation;
  display: inline-flex;
  text-decoration: none;
  cursor: pointer;
  padding: 0;
  margin: 0;
  align-items: center;
  justify-content: center;
  border-radius: var(--salt-palette-corner-strongest);
  transition: box-shadow var(--salt-duration-perceptible) ease-in-out;
}

.saltCarouselTab:after {
  content: "";
  position: absolute;
  width: var(--salt-size-selectable);
  height: var(--salt-size-selectable);
  border-radius: 50%;
  background-color: transparent;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
}

.saltCarouselTab:focus-visible {
  outline: var(--saltRadioButton-outline, var(--salt-focused-outline));
  outline-offset: var(--salt-spacing-fixed-100);
}

.saltCarouselTab-selected {
  box-shadow: inset 0 0 0 var(--salt-size-selectable) var(--salt-selectable-borderColor-selected);
}
`;const k=y("saltCarouselTab"),V=s=>{const[l,i]=r.useState(0),[c,f]=r.useState([]);return r.useEffect(()=>{const a=t=>{f(t.scrollSnapList())},u=t=>{i(t.selectedScrollSnap())};if(s)return a(s),u(s),s.on("init",a).on("reInit",a).on("select",u),()=>{s.off("init",a),s.off("reInit",a),s.off("select",u)}},[s]),{selectedIndex:l,scrollSnaps:c}},$=r.forwardRef(function({children:l,className:i,selected:c=!1,...f},a){const u=I();return L({testId:"salt-carousel-tab",css:P,window:u}),C.jsx("button",{className:j(k(),{[k("selected")]:c},i),ref:a,...f,children:l})});var H=`.saltCarouselTabList {
  display: flex;
  flex-wrap: wrap;
  justify-content: flex-end;
  align-items: center;
  gap: var(--salt-spacing-200);
}
`;const O=y("saltCarouselTabList"),_=r.forwardRef(function(l,i){return M($,{...l,ref:i})}),Q=r.forwardRef(function({className:l,render:i,onKeyDown:c,...f},a){const u=I();L({testId:"salt-carousel-controls",css:H,window:u});const{emblaApi:t,setAriaVariant:x,setAnnouncementState:N}=D(),{selectedIndex:m,scrollSnaps:b}=V(t),T=r.useRef([]),[p,h]=r.useState(null),R=n=>{let e=p??m;if(n.key==="ArrowLeft"||n.key==="ArrowRight"?(n.preventDefault(),e=Math.max(0,Math.min(e+(n.key==="ArrowLeft"?-1:1),b.length-1))):n.key==="Home"?(n.preventDefault(),e=0):n.key==="End"&&(n.preventDefault(),e=b.length-1),e!==p){var o;(o=T.current[e])===null||o===void 0||o.focus(),h(e)}c?.(n)};return r.useEffect(()=>{x("tabpanel")},[x]),C.jsx("div",{role:"tablist",className:j(O(),l),onKeyDown:R,ref:a,...f,children:b.map((n,e)=>{const o=W(t,e),v=o.length>=1?o[0]:0,S=o.length>1?o[o.length-1]:0,d=t?.slideNodes(),z=d?.length;let g;S>=1?g=`Slide ${v} to ${S} of ${z}`:g=`${F(t,v)}`;const w=m===e,E=d?.length?d[v-1].id:void 0;return C.jsx(_,{ref:B=>{T.current[e]=B},render:i,role:"tab",selected:w,onBlur:()=>{h(null)},onFocus:()=>{h(e),N("tab"),t?.scrollTo(e)},"aria-label":g,"aria-selected":w,tabIndex:w&&p===null?0:-1,"aria-controls":E},`carouselTab-${e}}`)})})});export{Q as C};
