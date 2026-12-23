import{r as o,j as e}from"./index-Dp_OZhUB.js";import{C as i,b as m,a as c}from"./code-block-9PVWmC-z.js";import{B as l}from"./button-DRclWfQl.js";import{C as d}from"./check-DhMrPz9W.js";import{C as n}from"./copy-C-KG44Uh.js";import"./utils-CLIlvrWG.js";import"./index-DyjQEtsM.js";import"./createLucideIcon-Yw8wbfAa.js";function g(){const[s,t]=o.useState(!1),r=`function calculateTotal(items) {
  return items
    .filter(item => item.price > 0)
    .reduce((total, item) => {
      return total + item.price * item.quantity;
    }, 0);
}`,a=()=>{navigator.clipboard.writeText(r),t(!0),setTimeout(()=>t(!1),2e3)};return e.jsx("div",{className:"w-full max-w-3xl",children:e.jsxs(i,{children:[e.jsxs(m,{className:"border-border border-b px-4 py-2",children:[e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsx("div",{className:"bg-primary/10 text-primary rounded px-2 py-1 text-xs font-medium",children:"JavaScript"}),e.jsx("span",{className:"text-muted-foreground text-sm",children:"GitHub Dark Theme"})]}),e.jsx(l,{variant:"ghost",size:"icon",className:"h-8 w-8",onClick:a,children:s?e.jsx(d,{className:"h-4 w-4 text-green-500"}):e.jsx(n,{className:"h-4 w-4"})})]}),e.jsx(c,{code:r,language:"javascript",theme:"github-dark",className:"dark:[&_pre]:!bg-background"})]})})}export{g as CodeBlockThemed};
