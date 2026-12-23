import{G as E}from"./GridItem-_mnttg6h.js";import{m as g}from"./makePrefixer-CBS7WdFM.js";import{r as e,u as N,a as k,j as B,c as w}from"./index-DinP48vE.js";import{G}from"./GridLayout-Bud-Fwuh.js";var b=`/* Style applied to BorderItem when \`sticky\` positioning is on */
.saltBorderItem-sticky {
  position: sticky;
  overflow: auto;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
}
`;const h=g("saltBorderItem"),M=e.forwardRef(function(r,a){const{as:i,children:o,className:d,position:l,sticky:c=!1,style:m,...t}=r,s=N();k({testId:"salt-border-item",css:b,window:s});const n={...m,"--gridItem-gridArea":l};return B.jsx(E,{as:i,ref:a,className:w(h(),"saltGridItem-area",{[h("sticky")]:c},d),style:n,...t,children:o})}),R=g("saltBorderLayout"),S=3,O=e.forwardRef(function(r,a){const{as:i,children:o,className:d,gap:l,style:c,...m}=r,t=e.Children.map(o,y=>e.isValidElement(y)&&y.props.position),s=t.includes("north"),n=t.includes("west"),p=t.includes("east"),f=t.includes("south"),u=[n?"west":void 0,"center",p?"east":void 0].filter(Boolean),v=[n?"min-content":void 0,"1fr",p?"min-content":void 0].filter(Boolean).join(" "),j=[s?"min-content":void 0,"1fr",f?"min-content":void 0].filter(Boolean).join(" "),L=[s?`"${"north ".repeat(u.length).trimEnd()}"`:void 0,`"${u.join(" ")}"`,f?`"${"south ".repeat(u.length).trimEnd()}"`:void 0].filter(Boolean).join(" "),x=t.includes("center");e.useEffect(()=>{},[x]);const C={...c,"--gridLayout-gridTemplate":L,"--gridLayout-areaColumns":v,"--gridLayout-areaRows":j};return B.jsx(G,{as:i,className:w(R(),d,"saltGridLayout-area"),columns:S,gap:l||0,style:C,ref:a,...m,children:o})});export{O as B,M as a};
