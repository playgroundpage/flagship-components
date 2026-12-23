import{r as s,j as a}from"./index-Dp_OZhUB.js";import{R as i,a as l,b as c}from"./reasoning-D_aaF-Y5.js";import{B as m}from"./button-DRclWfQl.js";import"./utils-CLIlvrWG.js";import"./markdown-DKlCAi_n.js";import"./code-block-9PVWmC-z.js";import"./chevron-down-BQyVFamt.js";import"./createLucideIcon-Yw8wbfAa.js";import"./index-DyjQEtsM.js";const d=async(n,o)=>{const e=`I calculated the best color balance for the image:

1. First, I analyzed the color of the car - a deep blue metallic finish
2. Then, I examined the color of the sky - overcast with neutral tones  
3. Next, I considered the color of the grass - vibrant green in the foreground
4. I calculated the optimal white balance to enhance all elements
5. Applied selective color adjustments to maintain natural appearance
6. Final result: improved contrast and color harmony`;o(!0),n("");for(let t=0;t<=e.length;t++)n(e.slice(0,t)),await new Promise(r=>setTimeout(r,30));o(!1)};function v(){const[n,o]=s.useState(""),[e,t]=s.useState(!1),r=()=>{d(o,t)};return a.jsxs("div",{className:"flex w-full flex-col items-start gap-4",children:[a.jsx(m,{variant:"outline",size:"sm",onClick:r,disabled:e,children:e?"Generating...":"Generate Reasoning"}),a.jsxs(i,{isStreaming:e,children:[a.jsx(l,{children:"Show reasoning"}),a.jsx(c,{className:"ml-2 border-l-2 border-l-slate-200 px-2 pb-1 dark:border-l-slate-700",children:n})]})]})}export{v as ReasoningBasic};
