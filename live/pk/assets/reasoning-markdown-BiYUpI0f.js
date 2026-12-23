import{r as a,j as s}from"./index-Dp_OZhUB.js";import{R as i,a as l,b as m}from"./reasoning-D_aaF-Y5.js";import{B as c}from"./button-DRclWfQl.js";import"./utils-CLIlvrWG.js";import"./markdown-DKlCAi_n.js";import"./code-block-9PVWmC-z.js";import"./chevron-down-BQyVFamt.js";import"./createLucideIcon-Yw8wbfAa.js";import"./index-DyjQEtsM.js";const p=async(n,o)=>{const e=`# Solving: Square Root of 144

## Step 1: Problem Analysis
I need to find a number that, when **multiplied by itself**, equals 144.

## Step 2: Testing Values
- \`10² = 100\` ❌ (too small)
- \`13² = 169\` ❌ (too large) 
- \`12² = 144\` ✅ (perfect!)

## Step 3: Verification
\`\`\`
12 × 12 = 144 ✓
\`\`\`

> **Answer:** The square root of 144 is **12**.`;o(!0),n("");for(let t=0;t<=e.length;t++)n(e.slice(0,t)),await new Promise(r=>setTimeout(r,20));o(!1)};function w(){const[n,o]=a.useState(""),[e,t]=a.useState(!1),r=()=>{p(o,t)};return s.jsxs("div",{className:"flex w-full flex-col items-start gap-4",children:[s.jsx(c,{variant:"outline",size:"sm",onClick:r,disabled:e,children:e?"Thinking...":"Generate Reasoning"}),s.jsxs(i,{isStreaming:e,children:[s.jsx(l,{children:"Show AI reasoning"}),s.jsx(m,{markdown:!0,className:"ml-2 border-l-2 border-l-slate-200 px-2 pb-1 dark:border-l-slate-700",children:n})]})]})}export{w as ReasoningMarkdown};
