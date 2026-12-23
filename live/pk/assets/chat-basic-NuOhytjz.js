import{r as a,j as e}from"./index-Dp_OZhUB.js";import{C as h,a as f}from"./chat-container-CQHoOBGY.js";import{M as x}from"./markdown-DKlCAi_n.js";import{M as g,a as w,b as y}from"./message-CRZALQHF.js";import{B as b}from"./button-DRclWfQl.js";import"./utils-CLIlvrWG.js";import"./code-block-9PVWmC-z.js";import"./index-DGxSpi-g.js";import"./index-DyjQEtsM.js";import"./index-1zR-QaMY.js";import"./tooltip-TQka8dVx.js";import"./index-CjfmgIgc.js";function E(){const[m,u]=a.useState([{id:1,role:"user",content:"Hello! Can you help me with a coding question?"},{id:2,role:"assistant",content:"Of course! I'd be happy to help with your coding question. What would you like to know?"},{id:3,role:"user",content:"How do I create a responsive layout with CSS Grid?"},{id:4,role:"assistant",content:`Creating a responsive layout with CSS Grid is straightforward. Here's a basic example:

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

Would you like me to explain more about how this works?`}]),[r,d]=a.useState(!1),n=a.useRef(null),i=a.useRef(""),p=()=>{if(r)return;d(!0);const t="Yes, I'd be happy to explain more about CSS Grid! The `grid-template-columns` property defines the columns in your grid. The `repeat()` function is a shorthand that repeats a pattern. `auto-fit` will fit as many columns as possible in the available space. The `minmax()` function sets a minimum and maximum size for each column. This creates a responsive layout that automatically adjusts based on the available space without requiring media queries.",s=m.length+1;u(l=>[...l,{id:s,role:"assistant",content:""}]);let o=0;i.current="",n.current=setInterval(()=>{o<t.length?(i.current+=t[o],u(l=>l.map(c=>c.id===s?{...c,content:i.current}:c)),o++):(clearInterval(n.current),d(!1))},30)};return a.useEffect(()=>()=>{n.current&&clearInterval(n.current)},[]),e.jsxs("div",{className:"flex h-[400px] w-full flex-col overflow-hidden",children:[e.jsxs("div",{className:"flex items-center justify-between border-b p-3",children:[e.jsx("div",{}),e.jsx(b,{size:"sm",onClick:p,disabled:r,children:r?"Streaming...":"Show Streaming"})]}),e.jsx(h,{className:"flex-1",children:e.jsx(f,{className:"space-y-4 p-4",children:m.map(t=>{const s=t.role==="assistant";return e.jsxs(g,{className:t.role==="user"?"justify-end":"justify-start",children:[s&&e.jsx(w,{src:"./avatars/ai.png",alt:"AI Assistant",fallback:"AI"}),e.jsx("div",{className:"max-w-[85%] flex-1 sm:max-w-[75%]",children:s?e.jsx("div",{className:"bg-secondary text-foreground prose rounded-lg p-2",children:e.jsx(x,{children:t.content})}):e.jsx(y,{className:"bg-primary text-primary-foreground",children:t.content})})]},t.id)})})})]})}export{E as ChatBasic};
