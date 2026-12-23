import{by as I,r as k,cI as P,c as W,j as n,bT as M,g as E,cH as F,b6 as B,W as G,H as K}from"./index-BTS5f1Up.js";import{d as Z}from"./dedent-D4JfOF0A.js";import{E as J}from"./example-grpZZTw1.js";import{N as R,a as _,b as L,c as U}from"./navbar-CiolGqJ8.js";import{T}from"./tooltip-Clqakezn.js";import{S as q}from"./controls-BcoTXRwD.js";import{h as Y}from"./eventHandlerUtils-D3UluYIN.js";import"./popoverPlacementUtils-CqCbG65Y.js";import"./position-wreWcUSJ.js";import"./tooltipContext-w82BNZJJ.js";import"./popoverNextMigrationUtils-ChTAiMUC.js";const Q=I(),O=`${Q}-docs-code-block`,H=k.createContext({isDarkTheme:!1}),X=()=>k.useContext(H);H.Provider;var C={exports:{}},z;function V(){return z||(z=1,(function(d){var c=(function(){var p=String.fromCharCode,u="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=",g="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-$",y={};function N(t,s){if(!y[t]){y[t]={};for(var l=0;l<t.length;l++)y[t][t.charAt(l)]=l}return y[t][s]}var j={compressToBase64:function(t){if(t==null)return"";var s=j._compress(t,6,function(l){return u.charAt(l)});switch(s.length%4){default:case 0:return s;case 1:return s+"===";case 2:return s+"==";case 3:return s+"="}},decompressFromBase64:function(t){return t==null?"":t==""?null:j._decompress(t.length,32,function(s){return N(u,t.charAt(s))})},compressToUTF16:function(t){return t==null?"":j._compress(t,15,function(s){return p(s+32)})+" "},decompressFromUTF16:function(t){return t==null?"":t==""?null:j._decompress(t.length,16384,function(s){return t.charCodeAt(s)-32})},compressToUint8Array:function(t){for(var s=j.compress(t),l=new Uint8Array(s.length*2),i=0,r=s.length;i<r;i++){var b=s.charCodeAt(i);l[i*2]=b>>>8,l[i*2+1]=b%256}return l},decompressFromUint8Array:function(t){if(t==null)return j.decompress(t);for(var s=new Array(t.length/2),l=0,i=s.length;l<i;l++)s[l]=t[l*2]*256+t[l*2+1];var r=[];return s.forEach(function(b){r.push(p(b))}),j.decompress(r.join(""))},compressToEncodedURIComponent:function(t){return t==null?"":j._compress(t,6,function(s){return g.charAt(s)})},decompressFromEncodedURIComponent:function(t){return t==null?"":t==""?null:(t=t.replace(/ /g,"+"),j._decompress(t.length,32,function(s){return N(g,t.charAt(s))}))},compress:function(t){return j._compress(t,16,function(s){return p(s)})},_compress:function(t,s,l){if(t==null)return"";var i,r,b={},S={},w="",A="",h="",v=2,x=3,m=2,f=[],e=0,a=0,o;for(o=0;o<t.length;o+=1)if(w=t.charAt(o),Object.prototype.hasOwnProperty.call(b,w)||(b[w]=x++,S[w]=!0),A=h+w,Object.prototype.hasOwnProperty.call(b,A))h=A;else{if(Object.prototype.hasOwnProperty.call(S,h)){if(h.charCodeAt(0)<256){for(i=0;i<m;i++)e=e<<1,a==s-1?(a=0,f.push(l(e)),e=0):a++;for(r=h.charCodeAt(0),i=0;i<8;i++)e=e<<1|r&1,a==s-1?(a=0,f.push(l(e)),e=0):a++,r=r>>1}else{for(r=1,i=0;i<m;i++)e=e<<1|r,a==s-1?(a=0,f.push(l(e)),e=0):a++,r=0;for(r=h.charCodeAt(0),i=0;i<16;i++)e=e<<1|r&1,a==s-1?(a=0,f.push(l(e)),e=0):a++,r=r>>1}v--,v==0&&(v=Math.pow(2,m),m++),delete S[h]}else for(r=b[h],i=0;i<m;i++)e=e<<1|r&1,a==s-1?(a=0,f.push(l(e)),e=0):a++,r=r>>1;v--,v==0&&(v=Math.pow(2,m),m++),b[A]=x++,h=String(w)}if(h!==""){if(Object.prototype.hasOwnProperty.call(S,h)){if(h.charCodeAt(0)<256){for(i=0;i<m;i++)e=e<<1,a==s-1?(a=0,f.push(l(e)),e=0):a++;for(r=h.charCodeAt(0),i=0;i<8;i++)e=e<<1|r&1,a==s-1?(a=0,f.push(l(e)),e=0):a++,r=r>>1}else{for(r=1,i=0;i<m;i++)e=e<<1|r,a==s-1?(a=0,f.push(l(e)),e=0):a++,r=0;for(r=h.charCodeAt(0),i=0;i<16;i++)e=e<<1|r&1,a==s-1?(a=0,f.push(l(e)),e=0):a++,r=r>>1}v--,v==0&&(v=Math.pow(2,m),m++),delete S[h]}else for(r=b[h],i=0;i<m;i++)e=e<<1|r&1,a==s-1?(a=0,f.push(l(e)),e=0):a++,r=r>>1;v--,v==0&&(v=Math.pow(2,m),m++)}for(r=2,i=0;i<m;i++)e=e<<1|r&1,a==s-1?(a=0,f.push(l(e)),e=0):a++,r=r>>1;for(;;)if(e=e<<1,a==s-1){f.push(l(e));break}else a++;return f.join("")},decompress:function(t){return t==null?"":t==""?null:j._decompress(t.length,32768,function(s){return t.charCodeAt(s)})},_decompress:function(t,s,l){var i=[],r=4,b=4,S=3,w="",A=[],h,v,x,m,f,e,a,o={val:l(0),position:s,index:1};for(h=0;h<3;h+=1)i[h]=h;for(x=0,f=Math.pow(2,2),e=1;e!=f;)m=o.val&o.position,o.position>>=1,o.position==0&&(o.position=s,o.val=l(o.index++)),x|=(m>0?1:0)*e,e<<=1;switch(x){case 0:for(x=0,f=Math.pow(2,8),e=1;e!=f;)m=o.val&o.position,o.position>>=1,o.position==0&&(o.position=s,o.val=l(o.index++)),x|=(m>0?1:0)*e,e<<=1;a=p(x);break;case 1:for(x=0,f=Math.pow(2,16),e=1;e!=f;)m=o.val&o.position,o.position>>=1,o.position==0&&(o.position=s,o.val=l(o.index++)),x|=(m>0?1:0)*e,e<<=1;a=p(x);break;case 2:return""}for(i[3]=a,v=a,A.push(a);;){if(o.index>t)return"";for(x=0,f=Math.pow(2,S),e=1;e!=f;)m=o.val&o.position,o.position>>=1,o.position==0&&(o.position=s,o.val=l(o.index++)),x|=(m>0?1:0)*e,e<<=1;switch(a=x){case 0:for(x=0,f=Math.pow(2,8),e=1;e!=f;)m=o.val&o.position,o.position>>=1,o.position==0&&(o.position=s,o.val=l(o.index++)),x|=(m>0?1:0)*e,e<<=1;i[b++]=p(x),a=b-1,r--;break;case 1:for(x=0,f=Math.pow(2,16),e=1;e!=f;)m=o.val&o.position,o.position>>=1,o.position==0&&(o.position=s,o.val=l(o.index++)),x|=(m>0?1:0)*e,e<<=1;i[b++]=p(x),a=b-1,r--;break;case 2:return A.join("")}if(r==0&&(r=Math.pow(2,S),S++),i[a])w=i[a];else if(a===b)w=v+v.charAt(0);else return null;A.push(w),i[b++]=v+w.charAt(0),r--,v=w,r==0&&(r=Math.pow(2,S),S++)}}};return j})();d!=null?d.exports=c:typeof angular<"u"&&angular!=null&&angular.module("LZString",[]).factory("LZString",function(){return c})})(C)),C.exports}var ee=V();const te=P(ee);function ne(d){return te.compressToBase64(d).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")}function se(d){return ne(JSON.stringify(d))}const D={"@blueprintjs/core":{package:"@blueprintjs/core",css:["@blueprintjs/core/lib/css/blueprint.css"]},"@blueprintjs/icons":{package:"@blueprintjs/icons",css:["@blueprintjs/icons/lib/css/blueprint-icons.css"]},"@blueprintjs/datetime":{package:"@blueprintjs/datetime",css:["@blueprintjs/datetime/lib/css/blueprint-datetime.css","@blueprintjs/select/lib/css/blueprint-select.css"]},"@blueprintjs/select":{package:"@blueprintjs/select",css:["@blueprintjs/select/lib/css/blueprint-select.css"]},"@blueprintjs/table":{package:"@blueprintjs/table",css:["@blueprintjs/table/lib/css/table.css"]}},$={clsx:"latest",react:"^18","react-dom":"^18","react-scripts":"latest"},ie={"@types/react":"^18","@types/react-dom":"^18",typescript:"latest"};function oe(d){const c=/import\s+(?:.*?\s+from\s+)?['"`]([^'"`]+)['"`]/g,p=[];let u;for(;(u=c.exec(d))!==null;)p.push(u[1]);return p}function re(d){const c={...$};for(const p of d)if(D[p])c[D[p].package]="latest";else if(p.startsWith("@")){const u=p.split("/").slice(0,2).join("/");D[u]?c[D[u].package]="latest":c[u]="latest"}else if(!p.startsWith(".")&&!p.startsWith("/")){const u=p.split("/")[0];c[u]="latest"}return c}function ae(d){const c=new Set;c.add("@blueprintjs/core/lib/css/blueprint.css"),c.add("@blueprintjs/icons/lib/css/blueprint-icons.css");for(const p of d)if(D[p]?.css)D[p].css.forEach(u=>c.add(u));else if(p.startsWith("@")){const u=p.split("/").slice(0,2).join("/");D[u]?.css&&D[u].css.forEach(g=>c.add(g))}return Array.from(c)}function ce(d){const c=oe(d),p=re(c),u=ae(c);return{imports:c,dependencies:p,stylesheets:u}}const le=({title:d})=>`<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>${d}</title>
    <meta name="viewport" content="initial-scale=1, width=device-width" />
  </head>
  <body>
    <div id="root"></div>
  </body>
</html>`,pe=(d,c=!1)=>`import { Classes, FocusStyleManager } from "@blueprintjs/core";
    import clsx from "clsx";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";

import Demo from "./Demo";

${(d||["@blueprintjs/core/lib/css/blueprint.css","@blueprintjs/icons/lib/css/blueprint-icons.css"]).map(y=>`import "${y}";`).join(`
`)}
import "./styles.scss";

const IS_DARK = ${c};

FocusStyleManager.onlyShowFocusOnTabs();

const rootElement = document.getElementById("root")!;
const root = createRoot(rootElement);

root.render(
  <StrictMode>
    <div className={clsx("app", { [Classes.DARK]: IS_DARK })}>
      <Demo />
    </div>
  </StrictMode>
);
`,de=()=>`@use "@blueprintjs/core/lib/scss/variables.scss" as bp;

*,
*::before,
*::after {
  box-sizing: border-box;
}

* {
  margin: 0;
}

.app {
  height: 100vh;
  padding: 2 * bp.$pt-grid-size;

  &.#{bp.$ns}-dark {
    background: bp.$dark-gray1;
  }
}

.group {
  display: flex;
  gap: 8px;
}

.stack {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.center {
  align-items: center;
}`,ue=()=>`{
  "compilerOptions": {
    "strict": true,
    "esModuleInterop": true,
    "lib": [
      "dom",
      "es2015"
    ],
    "jsx": "react-jsx"
  },
  "include": [
    "src"
  ]
}
`,me=d=>{const c={"@blueprintjs/core":"latest","@blueprintjs/icons":"latest",...$};return JSON.stringify({private:!0,dependencies:d||c,devDependencies:ie,scripts:{start:"react-scripts start",build:"react-scripts build",test:"react-scripts test",eject:"react-scripts eject"}},null,2)},fe=d=>{const{children:c,className:p,id:u,previewCode:g,sourceCode:y,...N}=d,j=W("docs-code-example-frame",p),[t,s]=k.useState(!0),l=k.useCallback(()=>{s(i=>!i)},[]);return n.jsxs("div",{className:j,"data-example-id":u,...N,children:[n.jsx("div",{className:"docs-code-example",children:c}),n.jsxs("div",{className:"docs-code-example-toolbar",children:[n.jsx(he,{id:u,sourceCode:y}),n.jsx(be,{isMinimized:t,onClick:l}),n.jsx(ve,{text:t?g:y})]}),n.jsxs("div",{children:[n.jsx(M,{className:O,"aria-hidden":!t,"data-lang":"typescript",children:g.trimEnd()}),n.jsx(M,{className:O,"aria-hidden":t,"data-lang":"typescript",children:y.trimEnd()})]})]})};function he({id:d,sourceCode:c}){const{isDarkTheme:p}=X(),{dependencies:u,stylesheets:g}=ce(c),y=me(u),N=pe(g,p),j=se({files:{"package.json":{content:y,isBinary:!1},"public/index.html":{content:le({title:`${d} - Blueprint`}),isBinary:!1},"src/Demo.tsx":{content:c,isBinary:!1},"src/index.tsx":{content:N,isBinary:!1},"src/styles.scss":{content:de(),isBinary:!1},"tsconfig.json":{content:ue(),isBinary:!1}}});return n.jsxs("form",{action:"https://codesandbox.io/api/v1/sandboxes/define",method:"POST",target:"_blank",children:[n.jsx("input",{type:"hidden",name:"parameters",value:j}),n.jsx("input",{type:"hidden",name:"embed",value:"1"}),n.jsx("input",{type:"hidden",name:"query",value:"module=/src/Demo.tsx"}),n.jsx(T,{content:"Open in CodeSandbox",hoverOpenDelay:300,position:"top",children:n.jsx(E,{"aria-label":"Open in CodeSandbox",icon:n.jsx(xe,{}),type:"submit"})})]})}function xe(){return n.jsx("span",{className:F,children:n.jsx("svg",{xmlns:"http://www.w3.org/2000/svg",viewBox:"0 0 256 256",width:20,height:20,children:n.jsxs("g",{fill:"none",stroke:"currentColor",strokeLinecap:"round",strokeLinejoin:"round",strokeWidth:"16",children:[n.jsx("path",{d:"M131.84,25l88,48.18a8,8,0,0,1,4.16,7v95.64a8,8,0,0,1-4.16,7l-88,48.18a8,8,0,0,1-7.68,0l-88-48.18a8,8,0,0,1-4.16-7V80.18a8,8,0,0,1,4.16-7l88-48.18A8,8,0,0,1,131.84,25Z"}),n.jsx("line",{x1:"128",y1:"128",x2:"128",y2:"232"}),n.jsx("polyline",{points:"32.03 125.73 80 152 80 206.84"}),n.jsx("polyline",{points:"224 125.72 176 152 176 206.84"}),n.jsx("polyline",{points:"83.14 47.44 128 72 172.86 47.44"}),n.jsx("polyline",{points:"33.14 76.06 128 128 222.86 76.06"})]})})})}function be({isMinimized:d,onClick:c}){return n.jsx(T,{content:d?"Expand code":"Minimize code",hoverOpenDelay:300,position:"top",children:n.jsx(E,{"aria-label":d?"Expand code":"Minimize code",icon:d?"maximize":"minimize",onClick:c})})}function ve({text:d,variant:c}){const[p,u]=k.useState(!1),g=k.useRef();k.useEffect(()=>()=>clearTimeout(g.current),[]);const y=k.useCallback(()=>{navigator.clipboard.writeText(d),u(!0),clearTimeout(g.current),g.current=setTimeout(()=>u(!1),1500)},[d]);return n.jsx(T,{content:p?"Copied!":"Copy to clipboard",hoverOpenDelay:300,position:"top",children:n.jsx(E,{"aria-label":"Copy code snippet to clipboard",icon:p?"tick":"duplicate",onClick:y,variant:c})})}const Be=d=>{const[c,p]=k.useState(!1),u=n.jsxs(n.Fragment,{children:[n.jsx(K,{children:"Props"}),n.jsx(q,{checked:c,label:"Align end",onChange:Y(p)})]});return n.jsx(J,{options:u,...d,children:n.jsx(R,{children:n.jsxs(_,{align:c?B.END:B.START,children:[n.jsx(L,{children:"Blueprint"}),n.jsx(U,{}),n.jsx(E,{icon:"home",text:"Home",variant:"minimal"}),n.jsx(E,{icon:"document",text:"Files",variant:"minimal"})]})})})},_e=d=>{const c=Z`
        <Navbar>
            <div style={{ margin: "0 auto", width: 480 }}>
                {/* Add me */}
                <NavbarGroup>
                    <NavbarHeading>Blueprint</NavbarHeading>
                </NavbarGroup>
                <NavbarGroup align={Alignment.END}>
                    <Button icon="home" text="Home" variant="minimal" />
                    <Button icon="document" text="Files" variant="minimal" />
                    <NavbarDivider />
                    <Button icon="user" variant="minimal" />
                    <Button icon="notifications" variant="minimal" />
                    <Button icon="cog" variant="minimal" />
                </NavbarGroup>
            </div>
        </Navbar>`;return n.jsx(fe,{previewCode:c,sourceCode:c,...d,children:n.jsx("div",{className:G,children:n.jsx(R,{children:n.jsxs("div",{style:{margin:"0 auto",width:480},children:[n.jsx(_,{children:n.jsx(L,{children:"Blueprint"})}),n.jsxs(_,{align:B.END,children:[n.jsx(E,{icon:"home",text:"Home",variant:"minimal"}),n.jsx(E,{icon:"document",text:"Files",variant:"minimal"}),n.jsx(U,{}),n.jsx(E,{icon:"user",variant:"minimal"}),n.jsx(E,{icon:"notifications",variant:"minimal"}),n.jsx(E,{icon:"cog",variant:"minimal"})]})]})})})})};export{Be as NavbarExample,_e as NavbarFixedWidthExample};
