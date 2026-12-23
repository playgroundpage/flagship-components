import{j as o}from"./index-DQK5KKkS.js";import{u as m}from"./use-highlighted-code-B0RoKvGM.js";import{C as p,a as n,b as c,c as l,d,e as u,f as x}from"./code-block-xy9BR8zg.js";import{T as g,a as h,b as C,c as j}from"./tabs-DGT_BFFZ.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./index-BKEMurbe.js";import"./button-BliQpudA.js";import"./useButton-Wa-B2I-a.js";import"./floating-ui.utils.dom-BWgj7ynS.js";import"./useStableCallback-BKgzbFb0.js";import"./useIsoLayoutEffect-C4OErAUN.js";import"./useRenderElement-DqcFI-ZU.js";import"./icon-placeholder-CYrvXD4O.js";import"./createLucideIcon-LOlyaIM9.js";import"./check-D5-2K6Im.js";import"./chevron-down-_6Xqmwg5.js";import"./chevron-left-BreKkguX.js";import"./chevron-right-CkUSkY15.js";import"./circle-check-B3Al2OW6.js";import"./copy-BxM0_OPf.js";import"./info-KX7hfrdW.js";import"./minus-nHowOoPh.js";import"./search-Bo6URuV_.js";import"./triangle-alert-BeSn0mvU.js";import"./x-T7F3cm2u.js";import"./useControlled-CqNwfVus.js";import"./CompositeList-y6nGcH8o.js";import"./useCompositeListItem-Pc6DZ7Yj.js";import"./createBaseUIEventDetails-BVtKKpvP.js";import"./CompositeRoot-CySwLgPv.js";import"./isElementDisabled-CwHw_lZC.js";import"./composite-Cw9eDIQJ.js";import"./composite-CkTqhFrr.js";import"./shared-BwuzQDa5.js";import"./constants-CIJ2HOhl.js";import"./shadowDom-CR-_hrsM.js";import"./DirectionContext-CjqAI_1b.js";import"./owner-CvMgaIeV.js";import"./useBaseUiId-D-P7xk_6.js";import"./useCompositeItem-CM_rztyu.js";import"./inertValue-NsY4Ohow.js";import"./useOpenChangeComplete-av_X9Ndj.js";import"./useAnimationFrame-DmZkw0OO.js";import"./useOnMount-Cy6wys0m.js";import"./index-DYbHdqov.js";const e=[{id:"route",title:"app/api/chat/route.ts",language:"ts",code:`import { streamText } from "ai"

export async function POST(request: Request) {
  const { messages } = await request.json()
  const result = streamText({ model: "anthropic/claude-sonnet-4.5", messages })

  return result.toUIMessageStreamResponse()
}`},{id:"chat",title:"components/chat.tsx",language:"tsx",code:`"use client"

import { useChat } from "@ai-sdk/react"

export function Chat() {
  const { messages } = useChat()

  return <MessageList messages={messages} />
}`},{id:"env",title:".env.local",language:"bash",code:"AI_GATEWAY_API_KEY=your-api-key"}];function T({code:t,language:r}){const s=m(t,r);return o.jsx(u,{lineNumbers:!0,children:s.map((i,a)=>o.jsx(x,{children:i},a))})}function dt(){return o.jsxs(g,{defaultValue:"route",className:"w-full max-w-md",children:[o.jsx(h,{children:e.map(t=>o.jsx(C,{value:t.id,children:t.title.split("/").at(-1)},t.id))}),e.map(t=>o.jsx(j,{value:t.id,children:o.jsxs(p,{children:[o.jsxs(n,{children:[o.jsx(c,{children:t.title}),o.jsx(l,{children:o.jsx(d,{value:t.code})})]}),o.jsx(T,{code:t.code,language:t.language})]})},t.id))]})}export{dt as CodeBlockTabs};
