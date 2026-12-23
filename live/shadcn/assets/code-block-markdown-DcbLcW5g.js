import{j as e}from"./index-DQK5KKkS.js";import{u as l}from"./index-DI9KHvz4.js";import{C as u,v as p}from"./mermaid-GDPGSE3Y-e3ybKwfc.js";import{g as c}from"./ai-dzPZhc4h.js";import{u as x}from"./use-highlighted-code-B0RoKvGM.js";import{B as f,a as h}from"./bubble-BvSCL4FH.js";import{B as j}from"./button-BliQpudA.js";import{C,a as g,b,c as k,d as B,e as v,f as y}from"./code-block-xy9BR8zg.js";import{M as m,a as d}from"./message-yFb6Aw-L.js";import{c as M}from"./chat-DWEHtQA7.js";import"./types-CQE3Fk5L.js";import"./index-DYbHdqov.js";import"./clsx-B-dksMZM.js";import"./index-B8k91cqS.js";import"./index-BKEMurbe.js";import"./useRender-Dtevi9rW.js";import"./useRenderElement-DqcFI-ZU.js";import"./useButton-Wa-B2I-a.js";import"./floating-ui.utils.dom-BWgj7ynS.js";import"./useStableCallback-BKgzbFb0.js";import"./useIsoLayoutEffect-C4OErAUN.js";import"./icon-placeholder-CYrvXD4O.js";import"./createLucideIcon-LOlyaIM9.js";import"./check-D5-2K6Im.js";import"./chevron-down-_6Xqmwg5.js";import"./chevron-left-BreKkguX.js";import"./chevron-right-CkUSkY15.js";import"./circle-check-B3Al2OW6.js";import"./copy-BxM0_OPf.js";import"./info-KX7hfrdW.js";import"./minus-nHowOoPh.js";import"./search-Bo6URuV_.js";import"./triangle-alert-BeSn0mvU.js";import"./x-T7F3cm2u.js";const w=`Wrap the value in a \`useDebounce\` hook. It returns the latest value once it stops changing for \`delay\` milliseconds.

\`\`\`tsx
export function useDebounce<T>(value: T, delay = 300) {
  const [debounced, setDebounced] = React.useState(value)

  React.useEffect(() => {
    const timeout = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timeout)
  }, [value, delay])

  return debounced
}
\`\`\`

Pass the debounced value to your fetch instead of the raw input.`,a=M().user("How do I debounce a search input in React?").assistant(({writer:t})=>{t.text(w)}),T=a.get(),[R]=a.get(1),D=a.transport({delayMs:30});function H({code:t,language:r}){const s=p(),n=x(t,r);return e.jsxs(C,{children:[e.jsxs(g,{children:[e.jsx(b,{children:r||"text"}),e.jsx(k,{children:e.jsx(B,{value:t,disabled:s})})]}),e.jsx(v,{children:n.map((i,o)=>e.jsx(y,{children:i},o))})]})}function N({node:t,className:r,children:s,...n}){return"data-block"in n?e.jsx(H,{code:typeof s=="string"?s:"",language:/language-(\S+)/.exec(r??"")?.[1]??""}):e.jsx("code",{className:"rounded-sm bg-muted px-1 py-0.5 font-mono text-[0.9em]",...n,children:s})}const A={code:N};function pe(){const{messages:t,sendMessage:r,setMessages:s,status:n}=l({messages:T,transport:D}),i=n==="submitted"||n==="streaming";return e.jsxs("div",{className:"flex min-h-112 w-full max-w-md flex-col gap-4 py-6 text-sm",children:[t.map(o=>o.role==="user"?e.jsx(m,{align:"end",children:e.jsx(d,{children:e.jsx(f,{align:"end",variant:"muted",children:e.jsx(h,{children:c(o)})})})},o.id):e.jsx(m,{children:e.jsx(d,{children:e.jsx(u,{controls:!1,components:A,isAnimating:i&&o===t.at(-1),children:c(o)})})},o.id)),!i&&e.jsx(j,{variant:"outline",size:"sm",className:"mt-auto self-start",onClick:()=>{s([]),r(R)},children:"Replay"})]})}export{pe as CodeBlockMarkdown};
