import{u as m}from"./index.module-C_MGF9dr.js";import{m as f}from"./makePrefixer-CBS7WdFM.js";import{r as v,u as g,a as C,j as e,c as o}from"./index-DinP48vE.js";var b=`.saltCarouselCard {
  display: flex;
  transform: translate3d(0, 0, 0);
  flex: 0 0 var(--carousel-slide-size);
  min-width: 0;
  padding-left: var(--carousel-slide-spacing);
  box-sizing: border-box;
}

.saltCarouselCard-content {
  display: flex;
  user-select: none;
  overflow: hidden;
  flex-direction: column;
  gap: var(--salt-spacing-200);
  flex-grow: 1;
}

.saltCarouselCard:focus-visible {
  outline: none;
}

.saltCarouselCard:not(.saltCarouselCard-bordered):focus-visible::after {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  left: var(--carousel-slide-spacing);
  right: 0;
  outline: var(--salt-focused-outline);
  outline-offset: calc(var(--salt-focused-outlineWidth) * -1);
  cursor: var(--salt-cursor-hover);
}

.saltCarouselCard-bordered:focus-visible::after {
  content: "";
  position: absolute;
  top: 0;
  bottom: 0;
  left: var(--carousel-slide-spacing);
  right: 0;
  outline: var(--salt-focused-outline);
  outline-offset: calc(var(--salt-focused-outlineWidth) * -1);
  cursor: var(--salt-cursor-hover);
  border-radius: var(--salt-palette-corner, 0);
}

.saltCarouselCard-body {
  display: flex;
  overflow: hidden;
  flex-direction: column;
  flex-grow: 1;
  padding-bottom: var(--salt-spacing-200);
}

.saltCarouselCard-header {
  padding-bottom: var(--salt-spacing-100);
}
.saltCarouselCard-actions {
  padding-top: var(--salt-spacing-200);
}

.saltCarouselCard-body.saltCarouselCard-bordered-body {
  padding: 0 var(--salt-spacing-200) var(--salt-spacing-200) var(--salt-spacing-200);
}

.saltCarouselCard-content h2,
.saltCarouselCard-content h3 {
  margin: 0;
}

.saltCarouselCard-bordered-content {
  background: var(--salt-container-primary-background);
  border: var(--salt-size-fixed-100) var(--salt-borderStyle-solid) var(--salt-container-bold-borderColor);
  border-radius: var(--salt-palette-corner, 0);
}
`;const a=f("saltCarouselCard"),k=v.forwardRef(function({actions:r,appearance:n,children:s,className:l,header:t,media:i,...d},c){const u=g();C({testId:"salt-carousel-card",css:b,window:u});const{ariaVariant:p}=m();return e.jsx("div",{"aria-roledescription":"slide",className:o([a(),{[a("bordered")]:n==="bordered"},l]),ref:c,role:p,...d,children:e.jsxs("div",{className:o(a("content"),{[a("bordered-content")]:n==="bordered"}),children:[i,s&&e.jsxs("div",{className:o(a("body"),{[a("bordered-body")]:n==="bordered"}),children:[t?e.jsx("div",{className:a("header"),children:t}):null,s,r?e.jsx("div",{className:a("actions"),children:r}):null]})]})})}),j=[{title:"Your accounts, on the move",image:"./img/examples/carouselSlide1.png",content:"Discover our latest personal accounts app for iOS.",link:"Open an account"},{title:"Preview your account information",image:"./img/examples/carouselSlide2.png",content:"The new dashboard provides a complete overview of all your key account details.",link:"Go to dashboard"},{title:"Clear view of your cash positions",image:"./img/examples/carouselSlide3.png",content:"Dedicated screen showing your positions, currencies and accounts.",link:"Learn more about views"},{title:"Redesigned accounts",image:"./img/examples/carouselSlide4.png",content:"Simplified view of all your accounts, with search functionality across all transactions.",link:"Download app"},{title:"Make your first deposit",image:"./img/examples/carouselSlide3.png",content:"Fund your account to start transacting and unlock reporting capabilities, offers, and more.",link:"Fund account"}];export{k as C,j as s};
