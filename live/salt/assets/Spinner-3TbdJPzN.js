import{u as z}from"./useAriaAnnouncer-CsAr6vq1.js";import{m as h}from"./makePrefixer-CBS7WdFM.js";import{j as e,r as c,d as y,u as j,a as W,c as N}from"./index-DinP48vE.js";var b=`/* Styles applied to the root element */
.saltSpinner {
  position: relative;
}

/* Styles applied to the SVG stop elements */
.saltSpinner-gradientStop {
  stop-color: var(--saltSpinner-gradient-color, var(--salt-sentiment-accent-background));
}

/* Styles applied when \`size="medium"\` */
.saltSpinner-medium {
  --spinner-strokeWidth: var(--salt-size-bar);
  height: var(--salt-size-base);
  width: var(--salt-size-base);
}
.saltSpinner-medium .saltSpinner-arc {
  r: calc((var(--salt-size-base) - var(--spinner-strokeWidth)) / 2);
}

/* Styles applied when \`size="large"\` */
.saltSpinner-large {
  --spinner-strokeWidth: var(--salt-size-bar);
  height: calc(var(--salt-size-base) * 2);
  width: calc(var(--salt-size-base) * 2);
}
.saltSpinner-large .saltSpinner-arc {
  r: calc((var(--salt-size-base) * 2 - var(--spinner-strokeWidth)) / 2);
}

/* Styles applied when \`size="small"\` */
.saltSpinner-small {
  --spinner-strokeWidth: var(--salt-size-fixed-200);
  height: max(var(--salt-size-icon), 12px);
  width: max(var(--salt-size-icon), 12px);
}
.saltSpinner-small .saltSpinner-arc {
  r: calc((max(var(--salt-size-icon), 12px) - var(--spinner-strokeWidth)) / 2);
}

/* Styles applied to the SVG */
.saltSpinner-spinner {
  animation: spinner 0.9s linear infinite;
  width: 100%;
  height: 100%;
  position: absolute;
  left: 0;
  top: 0;
}

@keyframes spinner {
  0% {
    transform: rotate(0);
  }
  100% {
    transform: rotate(360deg);
  }
}
`;const a=h("saltSpinner"),D=({id:s="svg-spinner",...n})=>{const t=`${s}-1`;return e.jsxs("svg",{className:a("spinner"),preserveAspectRatio:"xMidYMid meet",id:s,...n,children:[e.jsx("defs",{children:e.jsxs("linearGradient",{id:t,x1:"0",y1:"0",x2:"50%",y2:"0",children:[e.jsx("stop",{className:a("gradientStop"),offset:"15%",stopOpacity:"1"}),e.jsx("stop",{className:a("gradientStop"),offset:"100%",stopOpacity:"0"})]})}),e.jsx("circle",{className:a("arc"),cx:"50%",cy:"50%",fill:"none",stroke:"var(--saltSpinner-gradient-color, var(--salt-sentiment-accent-background))",strokeWidth:"var(--spinner-strokeWidth)",pathLength:"100",strokeDasharray:"50 50",strokeDashoffset:"50"}),e.jsx("circle",{className:a("arc"),cx:"50%",cy:"50%",fill:"none",stroke:`url(#${t})`,strokeWidth:"var(--spinner-strokeWidth)",pathLength:"100",strokeDasharray:"50 50",strokeDashoffset:"75"})]})},I=s=>s==="default"?"medium":s,d=h("saltSpinner"),R=c.forwardRef(function({"aria-label":n="loading",announcerInterval:t=5e3,announcerTimeout:p=2e4,completionAnnouncement:l=`finished ${n}`,disableAnnouncer:o,className:m,size:S="medium",id:f,...v},x){const g=y(f),u=j();W({testId:"salt-spinner",css:b,window:u});const{announce:r}=z(),k=I(S);return c.useEffect(()=>{if(o)return;r(n);const w=Date.now(),i=t>0&&setInterval(()=>{if(Date.now()-w>p){r(`${n} is still in progress, but will no longer announce.`),i&&clearInterval(i);return}r(n)},t);return()=>{o||(i&&clearInterval(i),l&&r(l))}},[r,t,p,n,l,o]),e.jsx("div",{"aria-label":n,className:N(d(),d(k),m),ref:x,role:"img",...v,children:e.jsx(D,{id:g})})});export{R as S};
