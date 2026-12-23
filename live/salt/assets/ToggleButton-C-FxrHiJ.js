import{b as G,r as s,u as I,a as N,e as E,c as A,j as L}from"./index-DinP48vE.js";import{m as _}from"./makePrefixer-CBS7WdFM.js";import{u as q}from"./useControlled-C4ZDwDBQ.js";import{u as D}from"./useForkRef-BO3eHP28.js";import{u as J}from"./useClassNameInjection-CbDKGic9.js";const K=G("ToggleButtonGroupContext",void 0);function M(){return s.useContext(K)}var Q=`.saltToggleButton {
  --toggleButton-borderWidth: var(--salt-size-fixed-100);

  align-items: center;
  appearance: none;
  background: var(--toggleButton-background);
  border-color: var(--toggleButton-borderColor, transparent);
  border-style: solid;
  border-width: var(--toggleButton-borderWidth);
  border-radius: var(--salt-palette-corner-weak, 0);
  box-sizing: border-box;
  color: var(--toggleButton-text-color);
  cursor: var(--salt-cursor-hover);
  display: inline-flex;
  gap: var(--salt-spacing-50);
  height: var(--salt-size-base);
  justify-content: center;
  line-height: var(--salt-text-lineHeight);
  font-size: var(--salt-text-fontSize);
  font-weight: var(--salt-text-action-fontWeight);
  font-family: var(--salt-text-action-fontFamily);
  letter-spacing: var(--salt-text-action-letterSpacing);
  text-transform: var(--salt-text-action-textTransform);
  padding: 0 calc(var(--salt-spacing-100) - var(--toggleButton-borderWidth));
  margin: 0;
  min-width: unset;
  position: relative;
  text-align: var(--salt-text-action-textAlign);
  text-decoration: none;
  transition: none;
  width: auto;
  -webkit-appearance: none;
  -webkit-tap-highlight-color: transparent;
}

.saltToggleButton:focus-visible {
  outline-style: var(--salt-focused-outlineStyle);
  outline-width: var(--salt-focused-outlineWidth);
  outline-color: var(--salt-focused-outlineColor);
  outline-offset: var(--salt-focused-outlineOffset);
  background: var(--toggleButton-background-hover);
  color: var(--toggleButton-text-color-hover);
  border-color: var(--toggleButton-borderColor-hover);
}

@media (hover: hover) {
  .saltToggleButton:hover {
    background: var(--toggleButton-background-hover);
    color: var(--toggleButton-text-color-hover);
    border-color: var(--toggleButton-borderColor-hover);
  }
}

.saltToggleButton:active {
  background: var(--toggleButton-background-active);
  color: var(--toggleButton-text-color-active);
  border-color: var(--toggleButton-borderColor-active);
}

.saltToggleButton[aria-checked="true"],
.saltToggleButton[aria-pressed="true"] {
  background: var(--toggleButton-background-selected);
  color: var(--toggleButton-text-color-selected);
  cursor: var(--salt-cursor-active);
  border-color: var(--toggleButton-borderColor-selected);
}

.saltToggleButton[aria-checked="true"]:hover {
  cursor: unset;
}

.saltToggleButton[aria-pressed="true"]:hover {
  background: var(--toggleButton-background-selectedHover);
  color: var(--toggleButton-text-color-selectedHover);
  border-color: var(--toggleButton-borderColor-selectedHover);
}

.saltToggleButton[aria-disabled="true"] {
  background: var(--toggleButton-background);
  color: var(--toggleButton-text-color);
  cursor: var(--salt-cursor-disabled);
  border-color: var(--toggleButton-borderColor);

  opacity: 0.4;
}

.saltToggleButton[aria-checked="true"].saltToggleButton[aria-disabled="true"],
.saltToggleButton[aria-pressed="true"].saltToggleButton[aria-disabled="true"] {
  background: var(--toggleButton-background-selected);
  color: var(--toggleButton-text-color-selected);
  border-color: var(--toggleButton-borderColor-selected);
}

.saltToggleButton.saltToggleButton-readOnly {
  background: var(--toggleButton-background);
  color: var(--toggleButton-text-color);
  cursor: var(--salt-cursor-disabled);
  border-color: var(--toggleButton-borderColor);

  opacity: 0.4;
}

.saltToggleButton[aria-checked="true"].saltToggleButton-readOnly,
.saltToggleButton[aria-pressed="true"].saltToggleButton-readOnly {
  background: var(--toggleButton-background-selected);
  color: var(--toggleButton-text-color-selected);
  border-color: var(--toggleButton-borderColor-selected);

  opacity: unset;
}

.saltToggleButton-neutral.saltToggleButton-solid {
  --toggleButton-text-color: var(--salt-actionable-subtle-foreground);
  --toggleButton-text-color-hover: var(--salt-actionable-subtle-foreground-hover);
  --toggleButton-text-color-active: var(--salt-actionable-subtle-foreground-active);
  --toggleButton-text-color-selected: var(--salt-actionable-foreground-selected);
  --toggleButton-text-color-selectedHover: var(--salt-actionable-bold-foreground-hover);
  --toggleButton-background: var(--salt-actionable-subtle-background);
  --toggleButton-background-hover: var(--salt-actionable-subtle-background-hover);
  --toggleButton-background-active: var(--salt-actionable-subtle-background-active);
  --toggleButton-background-selected: var(--salt-actionable-background-selected);
  --toggleButton-borderColor: var(--salt-actionable-subtle-borderColor);
  --toggleButton-borderColor-hover: var(--salt-actionable-subtle-borderColor-hover);
  --toggleButton-borderColor-active: var(--salt-actionable-subtle-borderColor-active);
  --toggleButton-borderColor-selected: var(--salt-actionable-borderColor-selected);
  --toggleButton-borderColor-selectedHover: var(--salt-actionable-bold-borderColor-hover);
  --toggleButton-background-selectedHover: var(--salt-actionable-bold-background-hover);
}

.saltToggleButton-accented.saltToggleButton-solid {
  --toggleButton-text-color: var(--salt-actionable-accented-subtle-foreground);
  --toggleButton-text-color-hover: var(--salt-actionable-accented-subtle-foreground-hover);
  --toggleButton-text-color-active: var(--salt-actionable-accented-subtle-foreground-active);
  --toggleButton-text-color-selected: var(--salt-actionable-accented-foreground-selected);
  --toggleButton-text-color-selectedHover: var(--salt-actionable-accented-bold-foreground-hover);
  --toggleButton-background: var(--salt-actionable-accented-subtle-background);
  --toggleButton-background-hover: var(--salt-actionable-accented-subtle-background-hover);
  --toggleButton-background-active: var(--salt-actionable-accented-subtle-background-active);
  --toggleButton-background-selected: var(--salt-actionable-accented-background-selected);
  --toggleButton-borderColor: var(--salt-actionable-accented-subtle-borderColor);
  --toggleButton-borderColor-hover: var(--salt-actionable-accented-subtle-borderColor-hover);
  --toggleButton-borderColor-active: var(--salt-actionable-accented-subtle-borderColor-active);
  --toggleButton-borderColor-selected: var(--salt-actionable-accented-borderColor-selected);
  --toggleButton-borderColor-selectedHover: var(--salt-actionable-accented-bold-borderColor-hover);
  --toggleButton-background-selectedHover: var(--salt-actionable-accented-bold-background-hover);
}

.saltToggleButton-positive.saltToggleButton-solid {
  --toggleButton-text-color: var(--salt-actionable-positive-subtle-foreground);
  --toggleButton-text-color-hover: var(--salt-actionable-positive-subtle-foreground-hover);
  --toggleButton-text-color-active: var(--salt-actionable-positive-subtle-foreground-active);
  --toggleButton-text-color-selected: var(--salt-actionable-positive-foreground-selected);
  --toggleButton-text-color-selectedHover: var(--salt-actionable-positive-bold-foreground-hover);
  --toggleButton-background: var(--salt-actionable-positive-subtle-background);
  --toggleButton-background-hover: var(--salt-actionable-positive-subtle-background-hover);
  --toggleButton-background-active: var(--salt-actionable-positive-subtle-background-active);
  --toggleButton-background-selected: var(--salt-actionable-positive-background-selected);
  --toggleButton-borderColor: var(--salt-actionable-positive-subtle-borderColor);
  --toggleButton-borderColor-hover: var(--salt-actionable-positive-subtle-borderColor-hover);
  --toggleButton-borderColor-active: var(--salt-actionable-positive-subtle-borderColor-active);
  --toggleButton-borderColor-selected: var(--salt-actionable-positive-borderColor-selected);
  --toggleButton-borderColor-selectedHover: var(--salt-actionable-positive-bold-borderColor-hover);
  --toggleButton-background-selectedHover: var(--salt-actionable-positive-bold-background-hover);
}

.saltToggleButton-negative.saltToggleButton-solid {
  --toggleButton-text-color: var(--salt-actionable-negative-subtle-foreground);
  --toggleButton-text-color-hover: var(--salt-actionable-negative-subtle-foreground-hover);
  --toggleButton-text-color-active: var(--salt-actionable-negative-subtle-foreground-active);
  --toggleButton-text-color-selected: var(--salt-actionable-negative-foreground-selected);
  --toggleButton-text-color-selectedHover: var(--salt-actionable-negative-bold-foreground-hover);
  --toggleButton-background: var(--salt-actionable-negative-subtle-background);
  --toggleButton-background-hover: var(--salt-actionable-negative-subtle-background-hover);
  --toggleButton-background-active: var(--salt-actionable-negative-subtle-background-active);
  --toggleButton-background-selected: var(--salt-actionable-negative-background-selected);
  --toggleButton-borderColor: var(--salt-actionable-negative-subtle-borderColor);
  --toggleButton-borderColor-hover: var(--salt-actionable-negative-subtle-borderColor-hover);
  --toggleButton-borderColor-active: var(--salt-actionable-negative-subtle-borderColor-active);
  --toggleButton-borderColor-selected: var(--salt-actionable-negative-borderColor-selected);
  --toggleButton-borderColor-selectedHover: var(--salt-actionable-negative-bold-borderColor-hover);
  --toggleButton-background-selectedHover: var(--salt-actionable-negative-bold-background-hover);
}

.saltToggleButton-caution.saltToggleButton-solid {
  --toggleButton-text-color: var(--salt-actionable-caution-subtle-foreground);
  --toggleButton-text-color-hover: var(--salt-actionable-caution-subtle-foreground-hover);
  --toggleButton-text-color-active: var(--salt-actionable-caution-subtle-foreground-active);
  --toggleButton-text-color-selected: var(--salt-actionable-caution-foreground-selected);
  --toggleButton-text-color-selectedHover: var(--salt-actionable-caution-bold-foreground-hover);
  --toggleButton-background: var(--salt-actionable-caution-subtle-background);
  --toggleButton-background-hover: var(--salt-actionable-caution-subtle-background-hover);
  --toggleButton-background-active: var(--salt-actionable-caution-subtle-background-active);
  --toggleButton-background-selected: var(--salt-actionable-caution-background-selected);
  --toggleButton-borderColor: var(--salt-actionable-caution-subtle-borderColor);
  --toggleButton-borderColor-hover: var(--salt-actionable-caution-subtle-borderColor-hover);
  --toggleButton-borderColor-active: var(--salt-actionable-caution-subtle-borderColor-active);
  --toggleButton-borderColor-selected: var(--salt-actionable-caution-borderColor-selected);
  --toggleButton-borderColor-selectedHover: var(--salt-actionable-caution-bold-borderColor-hover);
  --toggleButton-background-selectedHover: var(--salt-actionable-caution-bold-background-hover);
}

.saltToggleButton-neutral.saltToggleButton-bordered {
  --toggleButton-text-color: var(--salt-actionable-foreground);
  --toggleButton-text-color-hover: var(--salt-actionable-foreground-hover);
  --toggleButton-text-color-active: var(--salt-actionable-foreground-active);
  --toggleButton-text-color-selected: var(--salt-actionable-foreground-selected);
  --toggleButton-text-color-selectedHover: var(--salt-actionable-bold-foreground-hover);
  --toggleButton-background: var(--salt-actionable-background);
  --toggleButton-background-hover: var(--salt-actionable-background-hover);
  --toggleButton-background-active: var(--salt-actionable-background-active);
  --toggleButton-background-selected: var(--salt-actionable-background-selected);
  --toggleButton-borderColor: var(--salt-actionable-borderColor);
  --toggleButton-borderColor-hover: var(--salt-actionable-borderColor-hover);
  --toggleButton-borderColor-active: var(--salt-actionable-borderColor-active);
  --toggleButton-borderColor-selected: var(--salt-actionable-borderColor-selected);
  --toggleButton-borderColor-selectedHover: var(--salt-actionable-bold-borderColor-hover);
  --toggleButton-background-selectedHover: var(--salt-actionable-bold-background-hover);
}

.saltToggleButton-accented.saltToggleButton-bordered {
  --toggleButton-text-color: var(--salt-actionable-accented-foreground);
  --toggleButton-text-color-hover: var(--salt-actionable-accented-foreground-hover);
  --toggleButton-text-color-active: var(--salt-actionable-accented-foreground-active);
  --toggleButton-text-color-selected: var(--salt-actionable-accented-foreground-selected);
  --toggleButton-text-color-selectedHover: var(--salt-actionable-accented-bold-foreground-hover);
  --toggleButton-background: var(--salt-actionable-accented-background);
  --toggleButton-background-hover: var(--salt-actionable-accented-background-hover);
  --toggleButton-background-active: var(--salt-actionable-accented-background-active);
  --toggleButton-background-selected: var(--salt-actionable-accented-background-selected);
  --toggleButton-borderColor: var(--salt-actionable-accented-borderColor);
  --toggleButton-borderColor-hover: var(--salt-actionable-accented-borderColor-hover);
  --toggleButton-borderColor-active: var(--salt-actionable-accented-borderColor-active);
  --toggleButton-borderColor-selected: var(--salt-actionable-accented-borderColor-selected);
  --toggleButton-borderColor-selectedHover: var(--salt-actionable-accented-bold-borderColor-hover);
  --toggleButton-background-selectedHover: var(--salt-actionable-accented-bold-background-hover);
}

.saltToggleButton-positive.saltToggleButton-bordered {
  --toggleButton-text-color: var(--salt-actionable-positive-foreground);
  --toggleButton-text-color-hover: var(--salt-actionable-positive-foreground-hover);
  --toggleButton-text-color-active: var(--salt-actionable-positive-foreground-active);
  --toggleButton-text-color-selected: var(--salt-actionable-positive-foreground-selected);
  --toggleButton-text-color-selectedHover: var(--salt-actionable-positive-bold-foreground-hover);
  --toggleButton-background: var(--salt-actionable-positive-background);
  --toggleButton-background-hover: var(--salt-actionable-positive-background-hover);
  --toggleButton-background-active: var(--salt-actionable-positive-background-active);
  --toggleButton-background-selected: var(--salt-actionable-positive-background-selected);
  --toggleButton-borderColor: var(--salt-actionable-positive-borderColor);
  --toggleButton-borderColor-hover: var(--salt-actionable-positive-borderColor-hover);
  --toggleButton-borderColor-active: var(--salt-actionable-positive-borderColor-active);
  --toggleButton-borderColor-selected: var(--salt-actionable-positive-borderColor-selected);
  --toggleButton-borderColor-selectedHover: var(--salt-actionable-positive-bold-borderColor-hover);
  --toggleButton-background-selectedHover: var(--salt-actionable-positive-bold-background-hover);
}

.saltToggleButton-negative.saltToggleButton-bordered {
  --toggleButton-text-color: var(--salt-actionable-negative-foreground);
  --toggleButton-text-color-hover: var(--salt-actionable-negative-foreground-hover);
  --toggleButton-text-color-active: var(--salt-actionable-negative-foreground-active);
  --toggleButton-text-color-selected: var(--salt-actionable-negative-foreground-selected);
  --toggleButton-text-color-selectedHover: var(--salt-actionable-negative-bold-foreground-hover);
  --toggleButton-background: var(--salt-actionable-negative-background);
  --toggleButton-background-hover: var(--salt-actionable-negative-background-hover);
  --toggleButton-background-active: var(--salt-actionable-negative-background-active);
  --toggleButton-background-selected: var(--salt-actionable-negative-background-selected);
  --toggleButton-borderColor: var(--salt-actionable-negative-borderColor);
  --toggleButton-borderColor-hover: var(--salt-actionable-negative-borderColor-hover);
  --toggleButton-borderColor-active: var(--salt-actionable-negative-borderColor-active);
  --toggleButton-borderColor-selected: var(--salt-actionable-negative-borderColor-selected);
  --toggleButton-borderColor-selectedHover: var(--salt-actionable-negative-bold-borderColor-hover);
  --toggleButton-background-selectedHover: var(--salt-actionable-negative-bold-background-hover);
}

.saltToggleButton-caution.saltToggleButton-bordered {
  --toggleButton-text-color: var(--salt-actionable-caution-foreground);
  --toggleButton-text-color-hover: var(--salt-actionable-caution-foreground-hover);
  --toggleButton-text-color-active: var(--salt-actionable-caution-foreground-active);
  --toggleButton-text-color-selected: var(--salt-actionable-caution-foreground-selected);
  --toggleButton-text-color-selectedHover: var(--salt-actionable-caution-bold-foreground-hover);
  --toggleButton-background: var(--salt-actionable-caution-background);
  --toggleButton-background-hover: var(--salt-actionable-caution-background-hover);
  --toggleButton-background-active: var(--salt-actionable-caution-background-active);
  --toggleButton-background-selected: var(--salt-actionable-caution-background-selected);
  --toggleButton-borderColor: var(--salt-actionable-caution-borderColor);
  --toggleButton-borderColor-hover: var(--salt-actionable-caution-borderColor-hover);
  --toggleButton-borderColor-active: var(--salt-actionable-caution-borderColor-active);
  --toggleButton-borderColor-selected: var(--salt-actionable-caution-borderColor-selected);
  --toggleButton-borderColor-selectedHover: var(--salt-actionable-caution-bold-borderColor-hover);
  --toggleButton-background-selectedHover: var(--salt-actionable-caution-bold-background-hover);
}
`;const a=_("saltToggleButton"),oo=s.forwardRef(function(v,B){const{className:k,props:h}=J("saltToggleButton",v),{appearance:C,children:f,disabled:p,value:t,onClick:n,onFocus:l,onChange:c,readOnly:b,selected:x,defaultSelected:T,sentiment:H,...m}=h,y=I();N({testId:"salt-toggle-button",css:Q,window:y});const g=s.useRef(null),w=D(B,g),o=M(),O=o?o.isSelected(t):x,P=o?o?.isFocused(t):!0,S=H||o?.sentiment||"neutral",W=C||o?.appearance||"solid",e=o?.disabled||p,i=o?.readOnly||b,d=o?.registerButton;E(()=>{if(!e&&g.current&&d)return d(t,g.current)},[e,d,t]);const[u,j]=q({controlled:O,default:!!T,name:"ToggleButton",state:"selected"}),F=r=>{e||i||(o?.select(r,t),j(!u),c?.(r),n?.(r))},R=r=>{o?.focus(t),l?.(r)},z={"aria-readonly":b,"aria-pressed":o?void 0:u,"aria-checked":o?u:void 0,"aria-disabled":e,role:o?"radio":void 0,className:A(a(),a(S),a(W),i&&a("readOnly"),k),onClick:F,onFocus:R,tabIndex:P?0:-1,value:t,type:"button",disabled:e,...m};return L.jsx("button",{ref:w,...z,children:f})});export{oo as T,K as a};
