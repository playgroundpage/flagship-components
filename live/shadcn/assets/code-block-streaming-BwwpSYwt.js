import{r as c,j as s}from"./index-DQK5KKkS.js";import{u as d}from"./use-highlighted-code-B0RoKvGM.js";import{B as p}from"./button-BliQpudA.js";import{C as h,a as g,b as f,c as x,d as j,e as C,f as b}from"./code-block-xy9BR8zg.js";import{R as y}from"./rotate-ccw-DhzhCZTx.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./index-BKEMurbe.js";import"./useButton-Wa-B2I-a.js";import"./floating-ui.utils.dom-BWgj7ynS.js";import"./useStableCallback-BKgzbFb0.js";import"./useIsoLayoutEffect-C4OErAUN.js";import"./useRenderElement-DqcFI-ZU.js";import"./icon-placeholder-CYrvXD4O.js";import"./createLucideIcon-LOlyaIM9.js";import"./check-D5-2K6Im.js";import"./chevron-down-_6Xqmwg5.js";import"./chevron-left-BreKkguX.js";import"./chevron-right-CkUSkY15.js";import"./circle-check-B3Al2OW6.js";import"./copy-BxM0_OPf.js";import"./info-KX7hfrdW.js";import"./minus-nHowOoPh.js";import"./search-Bo6URuV_.js";import"./triangle-alert-BeSn0mvU.js";import"./x-T7F3cm2u.js";const i=[{title:"hooks/use-debounce.ts",language:"ts",lineNumbers:!0,code:`export function useDebounce<T>(value: T, delay = 300) {
  const [debounced, setDebounced] = React.useState(value)

  React.useEffect(() => {
    const timeout = setTimeout(() => setDebounced(value), delay)
    return () => clearTimeout(timeout)
  }, [value, delay])

  return debounced
}`},{language:"bash",code:"pnpm dlx shadcn@latest add code-block"},{title:"components/search.tsx",language:"tsx",lineNumbers:!0,diff:!0,code:` export function Search() {
   const [query, setQuery] = React.useState("")
-  const results = useSearch(query)
+  const debounced = useDebounce(query, 300)
+  const results = useSearch(debounced)

   return <SearchResults results={results} />
 }`},{title:"app/api/chat/route.ts",language:"ts",lineNumbers:!0,highlight:[5,6,7,8],code:`import { streamText } from "ai"

export async function POST(request: Request) {
  const { messages } = await request.json()

  const result = streamText({
    model: "anthropic/claude-sonnet-4.5",
    messages,
  })

  return result.toUIMessageStreamResponse()
}`},{title:".env.local",language:"bash",code:"AI_GATEWAY_API_KEY=your-api-key"}],l=i.map((e,o)=>i.slice(0,o).reduce((t,r)=>t+r.code.length,0)),u=i.reduce((e,o)=>e+o.code.length,0);function B({block:e,code:o}){const t=o.split(`
`),r=e.diff?t.map(n=>n.slice(1)).join(`
`):o,m=d(r,e.language);return s.jsxs(h,{children:[e.title&&s.jsxs(g,{children:[s.jsx(f,{children:e.title}),s.jsx(x,{children:s.jsx(j,{value:r,disabled:o.length<e.code.length})})]}),s.jsx(C,{lineNumbers:e.lineNumbers,children:m.map((n,a)=>s.jsx(b,{variant:e.diff?t[a]?.startsWith("+")?"added":t[a]?.startsWith("-")?"removed":"default":e.highlight?.includes(a)?"highlighted":"default",children:n},a))})]})}function J(){const[e,o]=c.useState(u);return c.useEffect(()=>{if(e>=u)return;const t=setTimeout(()=>o(e+3),16);return()=>clearTimeout(t)},[e]),s.jsxs("div",{className:"flex w-full max-w-md flex-col gap-4",children:[i.map((t,r)=>e>l[r]&&s.jsx(B,{block:t,code:t.code.slice(0,e-l[r])},t.code)),s.jsxs(p,{variant:"outline",size:"sm",className:"self-start",disabled:e<u,onClick:()=>o(0),children:[s.jsx(y,{}),"Replay"]})]})}export{J as CodeBlockStreaming};
