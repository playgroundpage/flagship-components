import{m as N}from"./makePrefixer-CBS7WdFM.js";import{r as e,j as t,b as B,u as C,a as y,c as I,d as H}from"./index-DinP48vE.js";import{u as q}from"./useForkRef-BO3eHP28.js";import{r as O}from"./renderProps-JItLlL_r.js";import{J as z,H as R,L as F,G as L}from"./Lightbulb-ChMLhURT.js";import{H as T}from"./Home-LhR3ZJbt.js";import{M as _}from"./lib-CddjOCgY.js";const E=B("SubMenuContext",{depth:-1,iconPaddingCount:0}),M=()=>e.useContext(E);function $({children:g,directIcons:n,setDirectIcons:a}){const{depth:s,iconPaddingCount:o}=M(),r=e.useMemo(()=>({depth:s+1,iconPaddingCount:o+(n.length>0?1:0),setDirectIcons:a}),[s,o,n,a]);return t.jsx(E.Provider,{value:r,children:g})}var G=`.saltVerticalNavigation ol {
  display: flex;
  flex-direction: column;
  gap: var(--salt-spacing-fixed-100);
  list-style: none;
  padding: 0;
  margin: 0;
  position: relative;
}

.saltVerticalNavigationSubMenu > .saltDivider-horizontal,
.saltVerticalNavigationItem > .saltDivider-horizontal,
.saltVerticalNavigation ol > .saltDivider-horizontal {
  margin-bottom: calc(var(--salt-size-fixed-100) * -1);
}

.saltVerticalNavigation [data-has-direct-icons="false"] .saltCollapsiblePanel-inner {
  margin-bottom: calc(var(--salt-size-fixed-100) * -1);
}

.saltVerticalNavigation [data-has-direct-icons="false"] .saltCollapsiblePanel-inner .saltVerticalNavigationSubMenu {
  border-bottom: var(--salt-size-fixed-100) var(--salt-borderStyle-solid) var(--salt-separable-tertiary-borderColor);
}

/* Only show border at the top-level */

.saltVerticalNavigation .saltCollapsiblePanel-inner .saltCollapsiblePanel-inner,
.saltVerticalNavigation .saltCollapsiblePanel[aria-hidden="true"] .saltCollapsiblePanel-inner {
  margin-bottom: 0;
}

.saltVerticalNavigation .saltCollapsiblePanel-inner .saltCollapsiblePanel-inner .saltVerticalNavigationSubMenu,
.saltVerticalNavigation .saltCollapsiblePanel[aria-hidden="true"] .saltCollapsiblePanel-inner .saltVerticalNavigationSubMenu {
  border-bottom: none;
}
`;const j=N("saltVerticalNavigation"),rt=e.forwardRef(function(n,a){const{appearance:s="bordered",children:o,className:r,...l}=n,v=C();y({testId:"salt-vertical-navigation",css:G,window:v});const[i,c]=e.useState([]);return t.jsx($,{directIcons:i,setDirectIcons:c,children:t.jsx("nav",{ref:a,className:I(j(),j(s),r),...l,children:t.jsx("ol",{"data-has-direct-icons":i.length>0,children:o})})})}),J=N("saltVerticalNavigationItem"),W=B("saltVerticalNavigationItemContext",{active:!1,focusVisible:!1,setFocusVisible:()=>{}});function D(){return e.useContext(W)}const lt=e.forwardRef(function(n,a){const{children:s,className:o,active:r=!1,style:l,...v}=n,{depth:i}=M(),[c,h]=e.useState(!1),f=e.useMemo(()=>({active:r,focusVisible:c,setFocusVisible:h}),[r,c]);return t.jsx(W.Provider,{value:f,children:t.jsx("li",{ref:a,className:I(J(),o),style:{"--verticalNavigationItem-depth":i,...l},...v,children:s})})});var U=`.saltVerticalNavigationItemContent {
  --verticalNavigationItem-iconPadding: calc(var(--saltVerticalNavigationItem-iconPaddingMultiplier, 0) * (var(--salt-size-icon) + var(--salt-spacing-100)));
  --verticalNavigationItem-depthPadding: calc(var(--salt-spacing-100) * max(0, calc(var(--verticalNavigationItem-depth, 0) - 1)));
}

.saltVerticalNavigation-indicator .saltVerticalNavigationItemContent {
  --verticalNavigationItem-paddingLeft: calc(var(--salt-spacing-150) + var(--salt-size-indicator) + var(--verticalNavigationItem-depthPadding) + var(--verticalNavigationItem-iconPadding));
  --verticalNavigationItem-paddingBlock: var(--salt-spacing-50);
}

.saltVerticalNavigation-bordered .saltVerticalNavigationItemContent {
  --verticalNavigationItem-paddingLeft: calc(var(--salt-spacing-100) + var(--verticalNavigationItem-depthPadding) + var(--verticalNavigationItem-iconPadding));
  --verticalNavigationItem-paddingBlock: calc(var(--salt-spacing-50) - var(--salt-size-fixed-100));
}

.saltVerticalNavigationItemContent {
  display: flex;
  flex-direction: row;
  gap: var(--salt-spacing-100);
  appearance: none;
  -webkit-appearance: none;
  min-height: calc(var(--salt-size-base) + var(--salt-spacing-100));
  min-width: 4em;
  padding: var(--verticalNavigationItem-paddingBlock) var(--salt-spacing-100) var(--verticalNavigationItem-paddingBlock) var(--verticalNavigationItem-paddingLeft);
  position: relative;
  flex-shrink: 0;
  box-sizing: border-box;
  border-radius: var(--salt-palette-corner-weak, 0);
  overflow: hidden;

  cursor: var(--salt-cursor-hover);
  color: var(--salt-content-primary-foreground);
  font-weight: var(--salt-text-heading-fontWeight);
  font-family: var(--salt-text-heading-fontFamily);
  text-align: var(--salt-text-textAlign);
  letter-spacing: var(--salt-text-letterSpacing);
  line-height: var(--salt-text-h4-lineHeight);
  font-size: var(--salt-text-h4-fontSize);
}

.saltVerticalNavigation-indicator .saltVerticalNavigationItemContent-active,
.saltVerticalNavigation-indicator .saltVerticalNavigationItemContent-active:hover {
  background: var(--salt-navigable-accent-background-active);
}

.saltVerticalNavigation-indicator .saltVerticalNavigationItemContent::before {
  left: var(--salt-spacing-50);
  content: "";
  position: absolute;
  top: var(--salt-spacing-50);
  bottom: var(--salt-spacing-50);
  border-radius: var(--salt-palette-corner-strongest);
  width: var(--salt-size-indicator);
}

.saltVerticalNavigation-indicator .saltVerticalNavigationItemContent-active::before {
  background: var(--salt-navigable-accent-indicator-active);
}

.saltVerticalNavigation-bordered .saltVerticalNavigationItemContent {
  border: var(--salt-size-fixed-100) var(--salt-borderStyle-solid) transparent;
}

.saltVerticalNavigation-bordered .saltVerticalNavigationItemContent-active,
.saltVerticalNavigation-bordered .saltVerticalNavigationItemContent-active:hover {
  background: var(--salt-navigable-accent-background-active);
  border-color: var(--salt-navigable-accent-borderColor-active);
}

.saltVerticalNavigationItemContent .saltIcon,
.saltVerticalNavigationItemContent .saltBadge {
  min-height: var(--salt-text-lineHeight);
}

.saltVerticalNavigationItemContent-focused {
  outline: var(--salt-focused-outline);
  outline-offset: calc(var(--salt-size-fixed-100) * -2);
  z-index: 1;
}

.saltVerticalNavigationItemContent:hover {
  background: var(--salt-overlayable-background-hover);
}

.saltVerticalNavigation .saltVerticalNavigationItemContent-active,
.saltVerticalNavigation .saltVerticalNavigationSubMenu .saltVerticalNavigationItemContent-active {
  font-weight: var(--salt-text-heading-fontWeight);
}

@supports selector(:has(*)) {
  .saltVerticalNavigationItemContent-active:hover:has(.saltVerticalNavigationItemTrigger[aria-controls]) {
    background: linear-gradient(var(--salt-overlayable-background-hover), var(--salt-overlayable-background-hover)) var(--salt-navigable-accent-background-active);
  }
}
`;const S=N("saltVerticalNavigationItemContent"),ct=e.forwardRef(function(n,a){const{children:s,className:o,style:r,...l}=n,v=C();y({testId:"salt-vertical-navigation-item-content",css:U,window:v});const i=e.useRef(null),c=q(a,i),{active:h,focusVisible:f}=D(),{setDirectIcons:m,iconPaddingCount:V}=M(),[x,b]=e.useState(!1),u=H();return e.useEffect(()=>{const w=()=>{var d;const P=(d=i.current)===null||d===void 0?void 0:d.querySelector(".saltIcon ~ .saltVerticalNavigationItemLabel");b(!!P),P&&u&&m?m(p=>p.includes(u)?p:p.concat(u)):!P&&u&&m&&m(p=>p.filter(A=>A!==u))},k=new MutationObserver(()=>{w()});return w(),i.current&&k.observe(i.current,{childList:!0,subtree:!0}),()=>{k.disconnect()}},[u,m]),t.jsx("span",{ref:c,className:I(S(),{[S("active")]:h,[S("focused")]:f},o),style:{"--saltVerticalNavigationItem-iconPaddingMultiplier":x?V-1:V,...r},...l,children:s})});var K=`.saltVerticalNavigationItemLabel {
  flex: 1;
}

.saltVerticalNavigationItemLabel + .saltVerticalNavigationItemExpansionIcon {
  padding: 0 var(--salt-spacing-100);
}
`;const Q=N("saltVerticalNavigationItemLabel"),gt=e.forwardRef(function(n,a){const{children:s,className:o,...r}=n,l=C();return y({testId:"salt-vertical-navigation-item-label",css:K,window:l}),t.jsx("span",{className:I(Q(),o),ref:a,...r,children:s})});var X=`.saltVerticalNavigationItemTrigger {
  all: unset;
  padding: var(--salt-spacing-75) 0;
  display: flex;
  gap: var(--salt-spacing-100);
  width: 100%;
}

.saltVerticalNavigationItemTrigger::before {
  content: "";
  display: block;
  width: 100%;
  position: absolute;
  height: 100%;
  left: 0;
  top: 0;
}

.saltVerticalNavigationItemTrigger:focus-visible {
  outline: none;
}
`;const Y=e.forwardRef(function(n,a){return O("a",{...n,ref:a})}),Z=N("saltVerticalNavigationItemTrigger"),vt=e.forwardRef(function(n,a){const{className:s,children:o,render:r,href:l,onFocus:v,onBlur:i,onMouseDown:c,...h}=n,f=C();y({testId:"salt-vertical-navigation-item-trigger",css:X,window:f});const m=l!=null,{active:V,setFocusVisible:x}=D(),b=e.useRef(!1),u=d=>{b.current||x(!0),b.current=!1,v?.(d)},w=d=>{x(!1),i?.(d)},k=d=>{b.current=!0,c?.(d)};return t.jsx(Y,{className:I(Z(),s),href:l,"aria-current":V?"page":void 0,render:r??(m?void 0:t.jsx("button",{type:"button"})),ref:a,onFocus:u,onBlur:w,onMouseDown:k,...h,children:o})}),dt=[{title:"Home",href:"/",status:"New",icon:t.jsx(T,{"aria-hidden":!0})},{title:"Solutions",href:"/solutions",icon:t.jsx(z,{"aria-hidden":!0}),children:[{title:"Commercial Banking",href:"/solutions/commercial-banking",children:[{title:"Innovation Economy",href:"/solutions/commercial-banking/innovation-economy"},{title:"Midsize Businesses",href:"/solutions/commercial-banking/midsize-businesses"},{title:"Large Corporations",href:"/solutions/commercial-banking/large-corporations"},{title:"Commercial Real Estate",href:"/solutions/commercial-banking/commercial-real-estate"},{title:"Community Impact Banking",href:"/solutions/commercial-banking/community-impact-banking"},{title:"International Banking",href:"/solutions/commercial-banking/international-banking"}]},{title:"Credit and Financing",href:"/solutions/credit-and-financing",children:[{title:"Asset Based Lending",href:"/solutions/credit-and-financing/asset-based-lending"},{title:"Equipment Financing",href:"/solutions/credit-and-financing/equipment-financing"},{title:"Trade & Working Capital",href:"/solutions/credit-and-financing/trade-working-capital"},{title:"Syndicated Financing",href:"/solutions/credit-and-financing/syndicated-financing"},{title:"Commercial Real Estate",href:"/solutions/credit-and-financing/commercial-real-estate"},{title:"Employee Stock Ownership Plans",href:"/solutions/credit-and-financing/employee-stock-ownership-plans"}]},{title:"Institutional Investing",href:"/solutions/institutional-investing",children:[{title:"Institutional Investors",href:"/solutions/institutional-investing/institutional-investors"},{title:"Markets",href:"/solutions/institutional-investing/markets"},{title:"Prime Services",href:"/solutions/institutional-investing/prime-services"},{title:"Global Research",href:"/solutions/institutional-investing/global-research"},{title:"Securities Services Solutions",href:"/solutions/institutional-investing/securities-services-solutions"}]},{title:"Investment Banking",href:"/solutions/investment-banking",children:[{title:"Center for Carbon Transition",href:"/solutions/investment-banking/center-for-carbon-transition"},{title:"Corporate Finance Advisory",href:"/solutions/investment-banking/corporate-finance-advisory"},{title:"Development Finance Institution",href:"/solutions/investment-banking/development-finance-institution"},{title:"Sustainable Solutions",href:"/solutions/investment-banking/sustainable-solutions"},{title:"Mergers and Acquisitions",href:"/solutions/investment-banking/mergers-and-acquisitions"},{title:"Capital Markets",href:"/solutions/investment-banking/capital-markets"}]},{title:"Payments",href:"/solutions/payments",children:[{title:"Accept Payments",href:"/solutions/payments/accept-payments"},{title:"Process Payments",href:"/solutions/payments/process-payments"},{title:"Banking-as-a-service",href:"/solutions/payments/banking-as-a-service"},{title:"Manage Funds",href:"/solutions/payments/manage-funds"},{title:"Send Payments",href:"/solutions/payments/send-payments"},{title:"Explore Blockchain",href:"/solutions/payments/explore-blockchain"},{title:"Client Service",href:"/solutions/payments/client-service"},{title:"Safeguard Information",href:"/solutions/payments/safeguard-information"}]},{title:"Private Bank",href:"/solutions/private-bank",children:[{title:"Banking",href:"/solutions/private-bank/banking"},{title:"Investing",href:"/solutions/private-bank/investing"},{title:"Lending",href:"/solutions/private-bank/lending"},{title:"Planning",href:"/solutions/private-bank/planning"}]},{title:"Wealth Management",href:"/solutions/wealth-management",children:[{title:"Invest on your own",href:"/solutions/wealth-management/invest-on-your-own"},{title:"Work with our advisors",href:"/solutions/wealth-management/work-with-our-advisors"},{title:"Expertise for Substantial Wealth",href:"/solutions/wealth-management/expertise-for-substantial-wealth"}]}]},{title:"Who we serve",href:"/who-we-serve",icon:t.jsx(R,{"aria-hidden":!0}),children:[{title:"Financial",href:"/who-we-serve/financial"},{title:"Technology",href:"/who-we-serve/technology"}]},{title:"Insights",href:"/insights",icon:t.jsx(F,{"aria-hidden":!0}),children:[{title:"All Insights",href:"/insights/all-insights"},{title:"Insights by Topic",href:"/insights/insights-by-topic"},{title:"Insights by Type",href:"/insights/insights-by-type"}]},{title:"About us",href:"/about-us",icon:t.jsx(L,{"aria-hidden":!0}),children:[{title:"Contact Us",href:"/about-us/contact-us"},{title:"News and Stories",href:"/about-us/news-and-stories"},{title:"Media Center",href:"/about-us/media-center"},{title:"Events and Conferences",href:"/about-us/events-and-conferences"},{title:"Impact",href:"/about-us/impact"},{title:"Technology at Our Firm",href:"/about-us/technology-at-our-firm"}]}],ut=[{title:"Home",href:"/",icon:t.jsx(T,{"aria-hidden":!0})},{title:"Solutions",href:"/solutions",icon:t.jsx(z,{"aria-hidden":!0})},{title:"Who we serve",href:"/who-we-serve",icon:t.jsx(R,{"aria-hidden":!0})},{title:"Insights",href:"/insights",icon:t.jsx(F,{"aria-hidden":!0})},{title:"About us",href:"/about-us",icon:t.jsx(L,{"aria-hidden":!0})}];function mt({children:g}){return t.jsx(_,{children:g})}export{mt as M,$ as S,rt as V,lt as a,ct as b,vt as c,gt as d,ut as f,dt as n};
