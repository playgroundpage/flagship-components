import{r as s,j as e}from"./index-Dp_OZhUB.js";import{C as f,a as x}from"./chat-container-CQHoOBGY.js";import{M as g}from"./markdown-DKlCAi_n.js";import{M as w,a as y,b}from"./message-CRZALQHF.js";import{S as v}from"./scroll-button-DDU4tqRu.js";import{B as j}from"./button-DRclWfQl.js";import"./utils-CLIlvrWG.js";import"./code-block-9PVWmC-z.js";import"./index-DGxSpi-g.js";import"./index-DyjQEtsM.js";import"./index-1zR-QaMY.js";import"./tooltip-TQka8dVx.js";import"./index-CjfmgIgc.js";import"./chevron-down-BQyVFamt.js";import"./createLucideIcon-Yw8wbfAa.js";function z(){const p=s.useRef(null),[m,u]=s.useState([{id:1,role:"user",content:"Hello! Can you help me with a coding question?"},{id:2,role:"assistant",content:"Of course! I'd be happy to help with your coding question. What would you like to know?"},{id:3,role:"user",content:"How do I create a responsive layout with CSS Grid?"},{id:4,role:"assistant",content:`Creating a responsive layout with CSS Grid is straightforward. Here's a basic example:

\`\`\`css
.container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
}
\`\`\`

This creates a grid where:
- Columns automatically fit as many as possible
- Each column is at least 250px wide
- Columns expand to fill available space
- There's a 1rem gap between items

Would you like me to explain more about how this works?`}]),[r,d]=s.useState(!1),n=s.useRef(null),o=s.useRef(""),h=()=>{if(r)return;d(!0);const t="Yes, I'd be happy to explain more about CSS Grid! The `grid-template-columns` property defines the columns in your grid. The `repeat()` function is a shorthand that repeats a pattern. `auto-fit` will fit as many columns as possible in the available space. The `minmax()` function sets a minimum and maximum size for each column. This creates a responsive layout that automatically adjusts based on the available space without requiring media queries.",a=m.length+1;u(l=>[...l,{id:a,role:"assistant",content:""}]);let i=0;o.current="",n.current=setInterval(()=>{i<t.length?(o.current+=t[i],u(l=>l.map(c=>c.id===a?{...c,content:o.current}:c)),i++):(clearInterval(n.current),d(!1))},30)};return s.useEffect(()=>()=>{n.current&&clearInterval(n.current)},[]),e.jsxs("div",{className:"relative flex h-[400px] w-full flex-col overflow-hidden",children:[e.jsxs("div",{className:"flex w-full items-center justify-between border-b p-3",children:[e.jsx("div",{}),e.jsx(j,{size:"sm",onClick:h,disabled:r,children:r?"Streaming...":"Add Message"})]}),e.jsx("div",{ref:p,className:"flex-1 overflow-auto",children:e.jsxs(f,{className:"h-full",children:[e.jsx(x,{className:"space-y-4 p-4",children:m.map(t=>{const a=t.role==="assistant";return e.jsxs(w,{className:t.role==="user"?"justify-end":"justify-start",children:[a&&e.jsx(y,{src:"./avatars/ai.png",alt:"AI Assistant",fallback:"AI"}),e.jsx("div",{className:"max-w-[85%] flex-1 sm:max-w-[75%]",children:a?e.jsx("div",{className:"bg-secondary text-foreground prose rounded-lg p-2",children:e.jsx(g,{children:t.content})}):e.jsx(b,{className:"bg-primary text-primary-foreground",children:t.content})})]},t.id)})}),e.jsx("div",{className:"absolute right-7 bottom-4",children:e.jsx(v,{className:"shadow-sm"})})]})})]})}export{z as ScrollButtonWithChat};
