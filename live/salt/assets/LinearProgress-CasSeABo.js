import{T as h}from"./Text-Bs3DIqjj.js";import{m as x}from"./makePrefixer-CBS7WdFM.js";import{r as u,u as w,a as L,j as r,c as l}from"./index-DinP48vE.js";var P=`.saltLinearProgress {
  align-items: center;
  color: var(--salt-content-primary-foreground);
  display: flex;
  min-width: 400px;
  font-size: var(--linearProgress-fontSize);
  box-sizing: border-box;
}

.saltLinearProgress-barContainer {
  background: none;
  position: relative;
  width: 100%;
  overflow: hidden;
  height: var(--salt-size-bar-strong);
}

.saltLinearProgress-bar,
.saltLinearProgress-buffer {
  position: absolute;
  left: 0;
  bottom: 0;
  top: 0;
  transition: transform 0.2s linear;
  transform-origin: left;
}

.saltLinearProgress-buffer {
  width: 0;
  background: var(--salt-container-primary-background);
  outline: solid var(--salt-size-fixed-100) var(--salt-sentiment-accent-background);
  z-index: var(--salt-zIndex-default);
  outline-offset: calc(var(--salt-size-fixed-100) * -1);
}

.saltLinearProgress-bar {
  width: 100%;
  background: var(--salt-sentiment-accent-background);
  z-index: calc(var(--salt-zIndex-default) * 2);
}

.saltLinearProgress-track {
  background: var(--salt-sentiment-neutral-track);
  width: 100%;
  height: var(--salt-size-bar);
  position: absolute;
  top: calc((var(--salt-size-bar-strong) - var(--salt-size-bar)) / 2);
  right: 0;
  transition: transform 0.2s linear;
  transform-origin: left;
}

.saltLinearProgress-progressLabel {
  color: inherit;
  margin: 0;
  white-space: nowrap;
  padding-left: var(--salt-spacing-100);
}

.saltLinearProgress-indeterminate.saltLinearProgress-bar {
  position: absolute;
  left: 0px;
  bottom: 0px;
  top: 0px;
  transform-origin: left center;
  width: 66%;
  animation: 1.8s ease-in-out infinite salt-indeterminate-progress-bar;
}

@keyframes salt-indeterminate-progress-bar {
  0% {
    transform: translateX(-100%);
  }
  60% {
    /* 155% is slightly more than moving the bar off screen (with width of 66%) */
    transform: translateX(155%);
  }
  100% {
    transform: translateX(200%);
  }
}
`;const n=x("saltLinearProgress"),N=u.forwardRef(function({className:d,hideLabel:c=!1,max:e=100,min:s=0,value:a,bufferValue:t,...g},f){const m=w();L({testId:"salt-linear-progress",css:P,window:m});const i=a===void 0&&t===void 0,o=a===void 0?0:(a-s)/(e-s)*100,b=t===void 0?0:(t-s)/(e-s)*100,p={width:i?void 0:`${o}%`},v={width:`${b}%`};return r.jsxs("div",{className:l(n(),d),ref:f,role:"progressbar","aria-valuemax":e,"aria-valuemin":s,"aria-valuenow":a===void 0?void 0:Math.round(a),...g,children:[r.jsxs("div",{className:n("barContainer"),children:[r.jsx("div",{className:l(n("bar"),{[n("indeterminate")]:i}),style:p}),t&&t>0?r.jsx("div",{className:n("buffer"),style:v}):null,r.jsx("div",{className:n("track")})]}),!c&&r.jsx(h,{styleAs:"h2",className:n("progressLabel"),children:i?"— %":`${Math.round(o)} %`})]})});export{N as L};
