import{h as A}from"./hasCardSection-B7O9alnU.js";import{c as R}from"./capitalize-BvaVwY7B.js";import{m as H}from"./makePrefixer-CBS7WdFM.js";import{u as M}from"./useControlled-C4ZDwDBQ.js";import{u as O}from"./useForkRef-BO3eHP28.js";import{r as c,b as V,u as _,a as q,e as J,j as Q,c as X}from"./index-DinP48vE.js";const Y=V("InteractableCardGroupContext",void 0);function Z(){return c.useContext(Y)}var aa=`/* Styles applied to InteractableCard */
.saltInteractableCard {
  border-width: var(--saltInteractableCard-borderWidth, var(--salt-size-fixed-100));
  border-style: var(--saltInteractableCard-borderStyle, var(--salt-borderStyle-solid));
  border-color: var(--saltInteractableCard-borderColor, var(--interactableCard-borderColor));
  border-radius: var(--saltInteractableCard-borderRadius, var(--salt-palette-corner, 0));
  display: block;
  padding: var(--saltInteractableCard-padding, var(--card-padding));
  position: relative;
  text-align: start;
  transition: box-shadow var(--salt-duration-instant) ease-in-out;
  overflow: hidden;
  --card-accent-color: var(--salt-sentiment-accent-background);
  --interactableCard-borderColor: var(--salt-container-borderColor);
  --card-padding: var(--salt-spacing-200);
}

.saltInteractableCard.saltInteractableCard-sectioned {
  padding: 0;
  display: flex;
  flex-direction: column;
}

@supports selector(:has(*)) {
  .saltInteractableCard:has(> .saltCardHeader, > .saltCardContent, > .saltCardFooter) {
    padding: 0;
    display: flex;
    flex-direction: column;
  }
}

/* Styles applied to InteractableCard when variant="primary" */
.saltInteractableCard-primary {
  background: var(--saltInteractableCard-background, var(--salt-container-primary-background));
}

/* Styles applied to InteractableCard when variant="secondary" */
.saltInteractableCard-secondary {
  background: var(--saltInteractableCard-background, var(--salt-container-secondary-background));
}

/* Styles applied to InteractableCard when variant="tertiary" */
.saltInteractableCard-tertiary {
  background: var(--saltInteractableCard-background, var(--salt-container-tertiary-background));
}

/* Styles applied when elevation="flat" */
.saltInteractableCard-flat {
  box-shadow: var(--saltInteractableCard-boxShadow-flat, none);
}

/* Styles applied when elevation="raised" */
.saltInteractableCard-raised {
  box-shadow: var(--saltInteractableCard-boxShadow, var(--salt-overlayable-shadow));
}

/* Styles applied when borderColor="strong" */
.saltInteractableCard-borderColorStrong {
  --interactableCard-borderColor: var(--salt-container-bold-borderColor);
}

/* Styles applied when borderColor="subtle" */
.saltInteractableCard-borderColorSubtle {
  --interactableCard-borderColor: var(--salt-container-subtle-borderColor);
}

/* Styles applied when borderColor="none" */
.saltInteractableCard-borderColorNone {
  --interactableCard-borderColor: transparent;
}

/* Styles applied to create accent */
.saltInteractableCard-accent::after {
  content: "";
  position: absolute;
  background-color: var(--saltInteractableCard-accent-color, var(--card-accent-color));
}

/* Styles applied to InteractableCard if \`accent="bottom"\` */
.saltInteractableCard-accentBottom::after {
  left: calc(-1 * var(--salt-size-fixed-100));
  bottom: calc(-1 * var(--salt-size-fixed-100));
  height: var(--salt-size-bar);
  width: calc(100% + var(--salt-size-fixed-200));
}

/* Styles applied to InteractableCard if \`accent="left"\` */
.saltInteractableCard-accentLeft::after {
  left: calc(-1 * var(--salt-size-fixed-100));
  top: calc(-1 * var(--salt-size-fixed-100));
  height: calc(100% + var(--salt-size-fixed-200));
  width: var(--salt-size-bar);
}

/* Styles applied to InteractableCard if \`accent="top"\` */
.saltInteractableCard-accentTop::after {
  left: calc(-1 * var(--salt-size-fixed-100));
  top: calc(-1 * var(--salt-size-fixed-100));
  height: var(--salt-size-bar);
  width: calc(100% + var(--salt-size-fixed-200));
}

/* Styles applied to InteractableCard if \`accent="right"\` */
.saltInteractableCard-accentRight::after {
  right: calc(-1 * var(--salt-size-fixed-100));
  top: calc(-1 * var(--salt-size-fixed-100));
  height: calc(100% + var(--salt-size-fixed-200));
  width: var(--salt-size-bar);
}

/* Styles applied to InteractableCard on focus */
.saltInteractableCard:focus-visible {
  cursor: var(--salt-cursor-hover);
  box-shadow: var(--salt-overlayable-shadow-hover);
  color: var(--saltInteractableCard-color-focus, var(--salt-content-primary-foreground));
  outline-color: var(--salt-focused-outlineColor);
  outline-style: var(--salt-focused-outlineStyle);
  outline-width: var(--salt-focused-outlineWidth);
  outline-offset: var(--salt-focused-outlineOffset);
}

/* Styles applied on hover state to InteractableCard */
@media (hover: hover) {
  .saltInteractableCard:hover {
    cursor: var(--salt-cursor-hover);
    box-shadow: var(--salt-overlayable-shadow-hover);
    border-color: var(--salt-actionable-accented-borderColor-hover);
  }
}

/* Styles applied on active state to InteractableCard and if \`selected={true}\` */
.saltInteractableCard-selected,
.saltInteractableCard:active,
.saltInteractableCard-active {
  cursor: var(--salt-cursor-hover);
  box-shadow: var(--salt-overlayable-shadow);
  border-color: var(--salt-actionable-accented-borderColor-active);
}

/* Styles applied to InteractableCard if \`disabled={true}\` */
.saltInteractableCard-disabled,
.saltInteractableCard-disabled:hover,
.saltInteractableCard-disabled:active {
  border-color: var(--saltInteractableCard-borderColor, var(--interactableCard-borderColor));
  box-shadow: none;
  cursor: var(--salt-cursor-disabled);
  opacity: 0.4;
}

/* Preserve selection while suppressing disabled hover and pressed styles. */
.saltInteractableCard-disabled.saltInteractableCard-selected,
.saltInteractableCard-disabled.saltInteractableCard-selected:hover,
.saltInteractableCard-disabled.saltInteractableCard-selected:active {
  border-color: var(--salt-actionable-accented-borderColor-active);
}

/* Styles applied to nested divs in InteractableCard if \`disabled={true}\` */
.saltInteractableCard-disabled div {
  pointer-events: none;
}
`;const ea=({disabled:i,onKeyUp:b,onKeyDown:v,onClick:r,onBlur:C})=>{const[d,u]=c.useState(""),[p,n]=c.useState(!1),f="Enter",I=" ";return c.useEffect(()=>{const e=setTimeout(()=>{d!==f&&d!==I&&p&&n(!1)},0);return()=>{clearTimeout(e)}},[p,d]),{active:p,cardProps:{"aria-disabled":i?!0:void 0,tabIndex:i?void 0:0,onBlur:e=>{n(!1),C?.(e)},onClick:i?void 0:e=>{n(!0),r?.(e)},onKeyDown:e=>{!i&&(e.key===f||e.key===I)&&(u(e.key),e.preventDefault(),n(!0),r?.(e)),v?.(e)},onKeyUp:e=>{u(""),n(!1),b?.(e)}}}},t=H("saltInteractableCard"),sa=c.forwardRef(function(b,v){const{accent:r,accentPlacement:C,borderColor:d,children:u,className:p,disabled:n,elevation:f="raised",variant:I="primary",value:l,onBlur:z,onChange:y,onClick:h,onKeyUp:e,onKeyDown:P,tabIndex:B,...E}=b,D=_();q({testId:"salt-interactable-card",css:aa,window:D});const a=Z(),G=a?.isSelected(l),o=a?.disabled||n,[x,j]=M({controlled:G,default:!1,name:"InteractableCard",state:"selected"}),w=a?a.multiSelect?"checkbox":"radio":"button",F=a?.multiSelect,K=a?.isFirstChild(l),N=w==="radio"||w==="checkbox"?x:void 0,m=r||C,W=k=>{o||(a&&(a.select(k,l),j(!x)),y?.(k),h?.(k))};let s;o?s=void 0:a?F?s=0:(s=x?0:-1,!(a.hasEnabledSelection??!!a.value)&&K&&(s=0)):s=0;const S=c.useRef(null),T=O(v,S),g=a?.registerCard;J(()=>{if(!o&&S.current&&g)return g(l,S.current)},[o,g,l]);const{active:L,cardProps:U}=ea({disabled:o,onKeyUp:e,onKeyDown:P,onBlur:z,onClick:h}),$=A(u);return Q.jsx("div",{...U,role:w,"aria-checked":N,"aria-disabled":o,"data-value":l,className:X(t(),t(I),d&&t(`borderColor${R(d)}`),{[t("accent")]:m,[t(`accent${R(m??"")}`)]:m,[t(f||"")]:f,[t("active")]:w==="button"&&L,[t("disabled")]:o,[t("selected")]:x,[t("sectioned")]:$},p),...E,onClick:W,ref:T,tabIndex:B??s,children:u})});export{sa as I,Y as a};
