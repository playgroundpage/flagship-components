import{r as l,j as o}from"./index-DQK5KKkS.js";import{u as m}from"./use-highlighted-code-B0RoKvGM.js";import{B as n}from"./button-BliQpudA.js";import{C as p,a as c,b as d,c as u,d as x,e as h,f}from"./code-block-xy9BR8zg.js";import{F as j}from"./file-code-CPpDYXFQ.js";import{W as C}from"./wrap-text-B-WiiLL1.js";import{D as k}from"./download-BEaxEL5J.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./index-BKEMurbe.js";import"./useButton-Wa-B2I-a.js";import"./floating-ui.utils.dom-BWgj7ynS.js";import"./useStableCallback-BKgzbFb0.js";import"./useIsoLayoutEffect-C4OErAUN.js";import"./useRenderElement-DqcFI-ZU.js";import"./icon-placeholder-CYrvXD4O.js";import"./createLucideIcon-LOlyaIM9.js";import"./check-D5-2K6Im.js";import"./chevron-down-_6Xqmwg5.js";import"./chevron-left-BreKkguX.js";import"./chevron-right-CkUSkY15.js";import"./circle-check-B3Al2OW6.js";import"./copy-BxM0_OPf.js";import"./info-KX7hfrdW.js";import"./minus-nHowOoPh.js";import"./search-Bo6URuV_.js";import"./triangle-alert-BeSn0mvU.js";import"./x-T7F3cm2u.js";const i=`import { streamText } from "ai"

export async function POST(request: Request) {
  const { messages } = await request.json()

  const result = streamText({
    model: "anthropic/claude-sonnet-4.5",
    system: "You are a helpful assistant. Answer in one short paragraph.",
    messages,
  })

  return result.toUIMessageStreamResponse()
}`;function g(e,s){const r=URL.createObjectURL(new Blob([e],{type:"text/plain"})),t=document.createElement("a");t.href=r,t.download=s,t.click(),URL.revokeObjectURL(r)}function V(){const[e,s]=l.useState(!1),r=m(i,"ts");return o.jsx("div",{className:"w-full max-w-lg",children:o.jsxs(p,{children:[o.jsxs(c,{children:[o.jsxs(d,{children:[o.jsx(j,{}),"app/api/chat/route.ts"]}),o.jsxs(u,{children:[o.jsx(n,{variant:"ghost",size:"icon-xs","aria-label":"Wrap lines","aria-pressed":e,className:"aria-pressed:text-foreground",onClick:()=>s(!e),children:o.jsx(C,{})}),o.jsx(n,{variant:"ghost",size:"icon-xs","aria-label":"Download",onClick:()=>g(i,"route.ts"),children:o.jsx(k,{})}),o.jsx(x,{value:i})]})]}),o.jsx(h,{wrap:e,lineNumbers:!0,children:r.map((t,a)=>o.jsx(f,{variant:a>=5&&a<=9?"highlighted":"default",children:t},a))})]})})}export{V as CodeBlockDemo};
