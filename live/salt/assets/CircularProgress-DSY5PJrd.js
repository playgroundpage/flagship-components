import{T as P}from"./Text-Bs3DIqjj.js";import{m as O}from"./makePrefixer-CBS7WdFM.js";import{r as z,u as S,a as p,j as e,c as d}from"./index-DinP48vE.js";var j=`.saltCircularProgress {
  color: var(--salt-content-primary-foreground);
  display: inline-flex;
  position: relative;
}

.saltCircularProgress-progressLabel {
  align-items: center;
  color: var(--salt-content-primary-foreground);
  display: flex;
  height: 100%;
  justify-content: center;
  left: 0;
  position: absolute;
  width: 100%;
}

.saltCircularProgress-track {
  inline-size: calc(var(--salt-size-base) * 3);
  block-size: calc(var(--salt-size-base) * 3);
  outline-style: var(--salt-borderStyle-solid);
  outline-width: var(--salt-size-bar);
  outline-offset: calc(var(--salt-size-bar) * -1.5);
  border-radius: calc(var(--salt-size-base) * 3);
  outline-color: var(--salt-sentiment-neutral-track);
  box-sizing: border-box;
}

.saltCircularProgress-bar,
.saltCircularProgress-bufferBorder,
.saltCircularProgress-bufferBackground {
  inline-size: calc(var(--salt-size-base) * 3);
  block-size: calc(var(--salt-size-base) * 3);
  border-radius: calc(var(--salt-size-base) * 3);
  box-sizing: border-box;
}
.saltCircularProgress-bar {
  border-color: var(--salt-sentiment-accent-background);
  border-style: var(--salt-borderStyle-solid);
  border-width: var(--salt-size-bar-strong);
}
.saltCircularProgress-bufferBorder {
  border: solid var(--salt-size-fixed-100) var(--salt-sentiment-accent-background);
  outline: solid var(--salt-size-fixed-100) var(--salt-sentiment-accent-background);
  outline-offset: calc(var(--salt-size-bar-strong) * -1);
}

.saltCircularProgress-bufferBackground {
  border: solid var(--salt-size-bar-strong) var(--salt-container-primary-background);
  position: absolute;
  bottom: 0;
  z-index: calc(var(--salt-zIndex-default) * -1);
}

.saltCircularProgress-bars {
  position: absolute;
  inset-block-start: 0;
  inset-inline-start: 0;
  inline-size: 100%;
  block-size: 100%;
}

.saltCircularProgress-bufferOverlayRight,
.saltCircularProgress-bufferOverlayLeft,
.saltCircularProgress-barOverlayRight,
.saltCircularProgress-barOverlayLeft,
.saltCircularProgress-bufferSubOverlayRight,
.saltCircularProgress-bufferSubOverlayLeft,
.saltCircularProgress-barSubOverlayRight,
.saltCircularProgress-barSubOverlayLeft {
  block-size: 100%;
  transform-origin: 100% center;
  overflow: hidden;
}

.saltCircularProgress-bufferOverlayRight,
.saltCircularProgress-bufferOverlayLeft,
.saltCircularProgress-barOverlayRight,
.saltCircularProgress-barOverlayLeft {
  inline-size: 50%;
  transform: rotate(180deg);
  position: absolute;
}

.saltCircularProgress-bufferSubOverlayRight,
.saltCircularProgress-bufferSubOverlayLeft,
.saltCircularProgress-barSubOverlayRight,
.saltCircularProgress-barSubOverlayLeft {
  inline-size: 100%;
  transform: rotate(-180deg);
}

.saltCircularProgress-bufferOverlayLeft,
.saltCircularProgress-barOverlayLeft {
  transform: rotate(0deg);
}

.saltCircularProgress-bufferOverlayRight:before,
.saltCircularProgress-bufferSubOverlay:before {
  content: "";
  background: var(--salt-sentiment-accent-background);
  position: absolute;
  right: 0;
  width: var(--salt-size-fixed-100);
  height: var(--salt-size-bar-strong);
}
.saltCircularProgress-bufferOverlayRight:before {
  bottom: 0;
  z-index: var(--salt-zIndex-default);
}
`;const r=O("saltCircularProgress"),n=(g,l=0)=>-180+(g-l)/50*180,L=z.forwardRef(function({className:l,hideLabel:y=!1,max:o=100,min:s=0,value:v=0,bufferValue:m=0,...h},C){const x=S();p({testId:"salt-circular-progress",css:j,window:x});const i={},c={},u={},b={},a=(m-s)/(o-s)*100,t=(v-s)/(o-s)*100;if(t<=50)u.transform=`rotate(${n(t)}deg)`,b.transform="rotate(-180deg)";else{const f=n(t,50);u.transform="rotate(0deg)",b.transform=`rotate(${f}deg)`}if(a<=50)i.transform=`rotate(${n(a)}deg)`,c.transform="rotate(-180deg)";else{const f=n(a,50);i.transform="rotate(0deg)",c.transform=`rotate(${f}deg)`}return e.jsxs("div",{className:d(r(),l),ref:C,role:"progressbar","aria-valuemax":o,"aria-valuemin":s,"aria-valuenow":Math.round(v),...h,children:[e.jsx("div",{className:r("track")}),e.jsxs("div",{className:r("bars"),children:[a>0&&e.jsx("div",{className:r("bufferOverlayRight"),children:e.jsxs("div",{className:d(r("bufferSubOverlayRight"),{[r("bufferSubOverlay")]:a<=50}),style:i,children:[e.jsx("div",{className:r("bufferBackground")}),e.jsx("div",{className:r("bufferBorder")})]})}),e.jsx("div",{className:r("barOverlayRight"),children:e.jsx("div",{className:r("barSubOverlayRight"),style:u,children:e.jsx("div",{className:r("bar")})})}),a>0&&e.jsx("div",{className:r("bufferOverlayLeft"),children:e.jsxs("div",{className:d(r("bufferSubOverlay"),r("bufferSubOverlayLeft")),style:c,children:[e.jsx("div",{className:r("bufferBorder")}),e.jsx("div",{className:r("bufferBackground")})]})}),e.jsx("div",{className:r("barOverlayLeft"),children:e.jsx("div",{className:r("barSubOverlayLeft"),style:b,children:e.jsx("div",{className:r("bar")})})})]}),!y&&e.jsx(P,{styleAs:"h2",className:r("progressLabel"),children:`${Math.round(t)} %`})]})});export{L as C};
