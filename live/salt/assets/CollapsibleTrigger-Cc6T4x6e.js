import{m as b}from"./makePrefixer-CBS7WdFM.js";import{u as I}from"./useControlled-C4ZDwDBQ.js";import{b as N,r as e,j as m,c as C,u as j,a as y,d as E}from"./index-DinP48vE.js";import{r as k}from"./renderProps-JItLlL_r.js";import{m as O}from"./mergeProps-ZdUXMNRJ.js";const x=N("CollapsibleContext",{open:!1,setOpen:()=>{},panelId:void 0,setPanelId:()=>{}});function g(){return e.useContext(x)}const B=b("saltCollapsible"),M=e.forwardRef(function(d,p){const{className:a,open:c,defaultOpen:s,onOpenChange:n,...i}=d,[r,u]=I({default:!!s,controlled:c,name:"Collapsible",state:"open"}),[l,t]=e.useState(void 0),o=e.useCallback((w,v)=>{u(v),n?.(w,v)},[n]),h=e.useMemo(()=>({open:r,setOpen:o,panelId:l,setPanelId:t}),[r,o,l]);return m.jsx(x.Provider,{value:h,children:m.jsx("div",{className:C(B(),a),ref:p,...i})})});var R=`.saltCollapsiblePanel {
  display: grid;
  transition:
    grid-template-rows var(--salt-duration-perceptible) ease-in-out,
    opacity var(--salt-duration-perceptible) ease-in-out,
    visibility var(--salt-duration-perceptible) ease-in-out,
    padding-top var(--salt-duration-perceptible) ease-in-out,
    padding-bottom var(--salt-duration-perceptible) ease-in-out;
}

.saltCollapsiblePanel[aria-hidden="true"] {
  grid-template-rows: 0fr;
  opacity: 0;
  visibility: hidden;
}

.saltCollapsiblePanel {
  grid-template-rows: 1fr;
  opacity: 1;
  visibility: visible;
}

.saltCollapsiblePanel-inner {
  overflow: hidden;
}

@media (prefers-reduced-motion: reduce) {
  .saltCollapsiblePanel {
    transition: none;
  }
}
`;const P=b("saltCollapsiblePanel"),_=e.forwardRef(function(d,p){const{children:a,className:c,id:s,render:n,...i}=d,r=j();y({testId:"salt-collapsible-panel",css:R,window:r});const u=e.isValidElement(n)?n.props.id:void 0,l=E(u??s),{open:t,setPanelId:o}=g();return e.useEffect(()=>{l&&o?.(l)},[l,o]),k("div",{className:C(P(),c),id:l,"aria-hidden":t?void 0:"true",hidden:!t,ref:p,...i,render:n,children:m.jsx("div",{className:P("inner"),children:a})})}),T=b("saltCollapsibleTrigger"),q=e.forwardRef(function(d,p){const{children:a,className:c,onClick:s,...n}=d,{open:i,setOpen:r,panelId:u}=g(),l=t=>{r(t,!i),s?.(t)};return!a||!e.isValidElement(a)?m.jsx(m.Fragment,{children:a}):e.cloneElement(a,{...O({className:C(T(),c),"aria-expanded":i,"aria-controls":u,onClick:l,...n},a.props),ref:p})});export{M as C,q as a,_ as b,g as u};
