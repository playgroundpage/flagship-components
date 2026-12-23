import{j as e}from"./index-DQK5KKkS.js";import{u as m}from"./use-highlighted-code-B0RoKvGM.js";import{B as n,a as p}from"./bubble-BvSCL4FH.js";import{C as l,a as c,b as d,c as h,d as x,e as u,f as j}from"./code-block-xy9BR8zg.js";import{M as t,a as o}from"./message-yFb6Aw-L.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./index-BKEMurbe.js";import"./useRender-Dtevi9rW.js";import"./useRenderElement-DqcFI-ZU.js";import"./button-BliQpudA.js";import"./useButton-Wa-B2I-a.js";import"./floating-ui.utils.dom-BWgj7ynS.js";import"./useStableCallback-BKgzbFb0.js";import"./useIsoLayoutEffect-C4OErAUN.js";import"./icon-placeholder-CYrvXD4O.js";import"./createLucideIcon-LOlyaIM9.js";import"./check-D5-2K6Im.js";import"./chevron-down-_6Xqmwg5.js";import"./chevron-left-BreKkguX.js";import"./chevron-right-CkUSkY15.js";import"./circle-check-B3Al2OW6.js";import"./copy-BxM0_OPf.js";import"./info-KX7hfrdW.js";import"./minus-nHowOoPh.js";import"./search-Bo6URuV_.js";import"./triangle-alert-BeSn0mvU.js";import"./x-T7F3cm2u.js";const s=`import { streamText } from "ai"

export async function POST(request: Request) {
  const { messages } = await request.json()

  const result = streamText({
    model: "anthropic/claude-sonnet-4.5",
    messages,
  })

  return result.toUIMessageStreamResponse()
}`;function K(){const r=m(s,"ts");return e.jsxs("div",{className:"flex w-full max-w-md flex-col gap-4 text-sm",children:[e.jsx(t,{align:"end",children:e.jsx(o,{children:e.jsx(n,{variant:"muted",children:e.jsx(p,{children:"How do I stream a response?"})})})}),e.jsx(t,{children:e.jsxs(o,{className:"gap-3",children:[e.jsx("p",{children:"Create a route handler that returns the stream:"}),e.jsxs(l,{children:[e.jsxs(c,{children:[e.jsx(d,{children:"app/api/chat/route.ts"}),e.jsx(h,{children:e.jsx(x,{value:s})})]}),e.jsx(u,{children:r.map((i,a)=>e.jsx(j,{children:i},a))})]}),e.jsx("p",{children:"The client reads it with useChat."})]})})]})}export{K as CodeBlockChat};
