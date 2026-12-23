import{u as V}from"./useButton-C_SH_eJn.js";import{m as C}from"./makePrefixer-CBS7WdFM.js";import{u as w,a as y,j as s,c as I,r,b as F}from"./index-DinP48vE.js";import{a as U,C as $}from"./CheckmarkSolid-60mY7N5Q.js";var q=`/* Styles applied to the root element */
.saltPill {
  --pill-borderWidth: var(--salt-size-fixed-100);

  appearance: none;
  display: inline-flex;
  align-items: center;
  background: var(--saltPill-background, var(--pill-background));
  border-radius: var(--salt-palette-corner-weaker, 0);
  border-style: solid;
  border-width: var(--pill-borderWidth);
  border-color: var(--pill-borderColor);
  height: calc(var(--salt-size-base) - var(--salt-spacing-100));
  min-height: var(--salt-text-minHeight);
  position: relative;
  gap: var(--salt-spacing-50);
  padding: 0 calc(var(--salt-spacing-50) - var(--pill-borderWidth));
  color: var(--saltPill-color, var(--pill-color));
  font-family: var(--salt-text-fontFamily);
  font-size: var(--salt-text-fontSize);
  font-weight: var(--salt-text-fontWeight);
  line-height: var(--salt-text-lineHeight);
  letter-spacing: var(--salt-text-letterSpacing);
  overflow: hidden;
  white-space: nowrap;
}

/* Style applied to Pill if pill is clickable  */
.saltPill-clickable {
  --pill-background: var(--salt-actionable-bold-background);
  --pill-color: var(--salt-actionable-bold-foreground);
  --pill-borderColor: var(--salt-actionable-bold-borderColor);
  cursor: var(--salt-cursor-hover);
}

.saltPill-clickable:hover,
.saltPill-clickable:focus-visible {
  --pill-color: var(--salt-actionable-bold-foreground-hover);
  --pill-background: var(--salt-actionable-bold-background-hover);
  --pill-borderColor: var(--salt-actionable-bold-borderColor-hover);
}

.saltPill-clickable.saltPill-active,
.saltPill-clickable:active {
  --pill-color: var(--salt-actionable-bold-foreground-active);
  --pill-background: var(--salt-actionable-bold-background-active);
  --pill-borderColor: var(--salt-actionable-bold-borderColor-active);
}

/* Style applied to Pill on focus */
.saltPill:focus-visible {
  outline: var(--salt-focused-outline);
}

/* Styles applied when the pill triggers a menu */
.saltPill[aria-expanded="true"][aria-haspopup="menu"] {
  --pill-color: var(--salt-actionable-bold-foreground-active);
  --pill-background: var(--salt-actionable-bold-background-active);
  --pill-borderColor: var(--salt-actionable-bold-borderColor-active);
}

/* Style applied to Pill when disabled */
.saltPill:disabled,
.saltPill:disabled:hover {
  --pill-color: var(--salt-actionable-bold-foreground);
  --pill-background: var(--salt-actionable-bold-background);
  --pill-borderColor: var(--salt-actionable-bold-borderColor);
  cursor: var(--salt-cursor-disabled);

  opacity: 0.4;
}
`,J=`.saltPillCheckIcon {
  --checkbox-size: var(--salt-size-selectable);
  width: var(--checkbox-size);
  min-width: var(--checkbox-size);
  height: var(--checkbox-size);
  min-height: var(--checkbox-size);
  border: var(--salt-size-fixed-100) var(--salt-borderStyle-solid);
  border-radius: var(--salt-palette-corner-weaker, 0);
  position: relative;
  --saltIcon-size: 100%;
  display: flex;
  pointer-events: none;
  /* Using overflow:hidden here causes a thin white line */
  clip-path: border-box;
  box-sizing: border-box;
}

.saltPillCheckIcon > svg {
  pointer-events: none;
  position: absolute;
  /* Ensure a gap doesn't appear when device scaling is used */
  transform: scale(1.01);
}
`;const n=C("saltPillCheckIcon"),K=({className:f,checked:c=!1,disabled:b=!1,active:t=!1})=>{const o=w();return y({testId:"salt-pill-check-icon",css:J,window:o}),s.jsx("div",{"aria-hidden":"true",className:I(n(),{[n("checked")]:c,[n("disabled")]:b,[n("active")]:t},f),children:c&&(t?s.jsx(U,{className:n("icon")}):s.jsx($,{className:n("solidIcon")}))})},M=F("PillGroupContext",{selected:[],select:()=>{},selectionVariant:"none"});function O(){return r.useContext(M)}const h=C("saltPill"),ee=r.forwardRef(function({children:c,className:b,disabled:t,onKeyUp:o,onKeyDown:p,onClick:v,onBlur:z,onPointerDown:u,value:i,...S},E){const[g,k]=r.useState(!1),[j,x]=r.useState(!1),d=O(),a=w();y({testId:"salt-pill",css:q,window:a});const l=d.selectionVariant==="multiple",W=e=>{l&&i&&d.select(e,i),v?.(e)},N=e=>{u?.(e),!t&&k(!0)},A=e=>{if(p?.(e),e.key==="Enter"&&l){e.preventDefault();return}e.key===" "&&l&&x(!0)},G=e=>{o?.(e),l&&e.key===" "&&x(!1)};r.useEffect(()=>{if(!a)return;const e=()=>k(!1);return a.addEventListener("pointerup",e),a.addEventListener("pointercancel",e),()=>{a.removeEventListener("pointerup",e),a.removeEventListener("pointercancel",e)}},[a]);const{buttonProps:B,active:L}=V({disabled:t,onKeyUp:G,onKeyDown:A,onClick:W,onBlur:z}),{tabIndex:Q,disabled:_,...D}=B,m=!!i&&l&&d.selected.includes(i),H=d.disabled||_,P=l?g||j:g||L,R=l?{"aria-checked":m,role:"checkbox",value:i}:{};return s.jsxs("button",{"data-testid":"pill",ref:E,className:I(h(),h("clickable"),{[h("active")]:P},b),type:"button",onPointerDown:N,disabled:H,...D,...R,...S,children:[l&&s.jsx(K,{checked:m,active:P}),c]})});export{ee as P,M as a};
