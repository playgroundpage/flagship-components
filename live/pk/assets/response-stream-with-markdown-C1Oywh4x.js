import{r as s,j as r}from"./index-Dp_OZhUB.js";import{M as n}from"./markdown-DKlCAi_n.js";import{u as a}from"./response-stream-BWaCPrz0.js";import"./utils-CLIlvrWG.js";import"./code-block-9PVWmC-z.js";function c(){const t=`## Streaming Markdown

This example shows how to combine **useTextStream** with *Markdown* rendering.

- The text is processed by useTextStream
- Then rendered directly with Markdown
- Perfect for AI responses with formatting

\`\`\`js
// Code blocks work too!
function example() {
  return "Hello world";
}
\`\`\`
`,{displayedText:o,startStreaming:e}=a({textStream:t,mode:"typewriter",speed:30});return s.useEffect(()=>{e()},[e]),r.jsx("div",{className:"w-full min-w-full",children:r.jsx(n,{className:"prose prose-sm dark:prose-invert prose-h2:mt-0! prose-h2:scroll-m-0!",children:o})})}export{c as ResponseStreamWithMarkdown};
