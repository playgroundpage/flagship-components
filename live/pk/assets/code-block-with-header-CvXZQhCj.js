import{r as a,j as e}from"./index-Dp_OZhUB.js";import{C as c,b as i,a as n}from"./code-block-9PVWmC-z.js";import{B as m}from"./button-DRclWfQl.js";import{C as l}from"./check-DhMrPz9W.js";import{C as d}from"./copy-C-KG44Uh.js";import"./utils-CLIlvrWG.js";import"./index-DyjQEtsM.js";import"./createLucideIcon-Yw8wbfAa.js";function k(){const[s,t]=a.useState(!1),o=`import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState(0);
  
  return (
    <div>
      <p>You clicked {count} times</p>
      <button onClick={() => setCount(count + 1)}>
        Click me
      </button>
    </div>
  );
}`,r=()=>{navigator.clipboard.writeText(o),t(!0),setTimeout(()=>t(!1),2e3)};return e.jsx("div",{className:"w-full max-w-3xl",children:e.jsxs(c,{children:[e.jsxs(i,{className:"border-border border-b py-2 pr-2 pl-4",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"bg-primary/10 text-primary rounded px-2 py-1 text-xs font-medium",children:"React"}),e.jsx("span",{className:"text-muted-foreground text-sm",children:"counter.tsx"})]}),e.jsx(m,{variant:"ghost",size:"icon",className:"h-8 w-8",onClick:r,children:s?e.jsx(l,{className:"h-4 w-4 text-green-500"}):e.jsx(d,{className:"h-4 w-4"})})]}),e.jsx(n,{code:o,language:"tsx"})]})})}export{k as CodeBlockWithHeader};
