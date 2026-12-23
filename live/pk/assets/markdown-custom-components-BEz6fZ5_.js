import{r as c,j as t}from"./index-Dp_OZhUB.js";import{M as u}from"./markdown-DKlCAi_n.js";import{c as l}from"./utils-CLIlvrWG.js";import"./code-block-9PVWmC-z.js";function p(){const[s,o]=c.useState("light"),i=`
# Custom Components Example

## Styled Headings

### This is a custom styled H3

## Custom Links

[Click me to toggle theme](#)

## Custom Blockquotes

> This is a custom styled blockquote
> with multiple lines of text.

## Custom Lists

- First item with custom styling
- Second item with custom styling
- Third item with custom styling
`,n={h3:({children:e})=>t.jsx("h3",{className:"my-4 text-xl font-bold text-blue-500",children:e}),a:({children:e,href:m})=>t.jsx("a",{href:m,className:"text-purple-500 underline hover:text-purple-700",onClick:r=>{r.preventDefault(),o(a=>a==="light"?"dark":"light")},children:e}),blockquote:({children:e})=>t.jsx("blockquote",{className:"my-4 border-l-4 border-green-500 pl-4 italic",children:e}),li:({children:e})=>t.jsxs("li",{className:"my-1 flex items-center",children:[t.jsx("span",{className:"mr-2 inline-block h-2 w-2 rounded-full bg-orange-500"}),t.jsx("span",{children:e})]})};return t.jsxs("div",{className:l("w-full max-w-3xl rounded-lg p-6 transition-colors",s==="light"?"bg-white text-black":"bg-black text-white"),children:[t.jsx("div",{className:"mb-4 flex justify-end",children:t.jsxs("button",{onClick:()=>o(e=>e==="light"?"dark":"light"),className:l("rounded px-3 py-1 text-sm",s==="light"?"bg-gray-200":"bg-gray-900"),children:["Toggle ",s==="light"?"Dark":"Light"," Mode"]})}),t.jsx(u,{components:n,children:i})]})}export{p as MarkdownCustomComponents};
