import{r as i,j as e}from"./index-Dp_OZhUB.js";import{C as n,a as l}from"./chat-container-CQHoOBGY.js";import{M as m}from"./markdown-DKlCAi_n.js";import{M as d,a as c,b as u}from"./message-CRZALQHF.js";import{B as p}from"./button-DRclWfQl.js";import"./utils-CLIlvrWG.js";import"./code-block-9PVWmC-z.js";import"./index-DGxSpi-g.js";import"./index-DyjQEtsM.js";import"./index-1zR-QaMY.js";import"./tooltip-TQka8dVx.js";import"./index-CjfmgIgc.js";function N(){const[s,r]=i.useState([{id:1,role:"user",content:"Hello! Can you help me with a coding question?"},{id:2,role:"assistant",content:"Of course! I'd be happy to help with your coding question. What would you like to know?"},{id:3,role:"user",content:"How do I create a responsive layout with CSS Grid?"},{id:4,role:"assistant",content:`Creating a responsive layout with CSS Grid is straightforward. Here's a basic example:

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

Would you like me to explain more about how this works?`}]),o=()=>{r([...s,{id:s.length+1,role:s[s.length-1].role==="user"?"assistant":"user",content:s[s.length-1].role==="user"?"That's a great question! Let me explain further. CSS Grid is a powerful layout system that allows for two-dimensional layouts. The `minmax()` function is particularly useful as it sets a minimum and maximum size for grid tracks.":"Thanks for the explanation! Could you tell me more about grid areas?"}])};return e.jsxs("div",{className:"flex h-[400px] w-full flex-col overflow-hidden",children:[e.jsxs("div",{className:"flex items-center justify-between border-b p-3",children:[e.jsx("div",{}),e.jsx("div",{className:"flex items-center gap-2",children:e.jsx(p,{size:"sm",onClick:o,children:"Add Message"})})]}),e.jsx(n,{className:"flex-1",children:e.jsx(l,{className:"space-y-4 p-4",children:s.map(t=>{const a=t.role==="assistant";return e.jsxs(d,{className:t.role==="user"?"justify-end":"justify-start",children:[a&&e.jsx(c,{src:"./avatars/ai.png",alt:"AI Assistant",fallback:"AI"}),e.jsx("div",{className:"max-w-[85%] flex-1 sm:max-w-[75%]",children:a?e.jsx("div",{className:"bg-secondary text-foreground prose rounded-lg p-2",children:e.jsx(m,{children:t.content})}):e.jsx(u,{className:"bg-primary text-primary-foreground",children:t.content})})]},t.id)})})})]})}export{N as ChatWithCustomScroll};
