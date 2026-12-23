import{r as s,j as e}from"./index-DQK5KKkS.js";import{u as p}from"./use-highlighted-code-B0RoKvGM.js";import{B as d}from"./button-BliQpudA.js";import{C as c,a as l,b as u,c as x,d as f,e as h,f as C,g as v}from"./code-block-xy9BR8zg.js";import{C as B}from"./chevron-down-_6Xqmwg5.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./index-BKEMurbe.js";import"./useButton-Wa-B2I-a.js";import"./floating-ui.utils.dom-BWgj7ynS.js";import"./useStableCallback-BKgzbFb0.js";import"./useIsoLayoutEffect-C4OErAUN.js";import"./useRenderElement-DqcFI-ZU.js";import"./icon-placeholder-CYrvXD4O.js";import"./createLucideIcon-LOlyaIM9.js";import"./check-D5-2K6Im.js";import"./chevron-left-BreKkguX.js";import"./chevron-right-CkUSkY15.js";import"./circle-check-B3Al2OW6.js";import"./copy-BxM0_OPf.js";import"./info-KX7hfrdW.js";import"./minus-nHowOoPh.js";import"./search-Bo6URuV_.js";import"./triangle-alert-BeSn0mvU.js";import"./x-T7F3cm2u.js";const r=`"use client"

import * as React from "react"
import { useChat } from "@ai-sdk/react"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export function Chat() {
  const [input, setInput] = React.useState("")
  const { messages, sendMessage, status } = useChat()

  return (
    <div className="flex flex-col gap-4">
      {messages.map((message) => (
        <div key={message.id}>
          {message.parts.map((part, index) =>
            part.type === "text" ? <p key={index}>{part.text}</p> : null
          )}
        </div>
      ))}
      <form
        onSubmit={(event) => {
          event.preventDefault()
          sendMessage({ text: input })
          setInput("")
        }}
      >
        <Input value={input} onChange={(event) => setInput(event.target.value)} />
        <Button disabled={status !== "ready"}>Send</Button>
      </form>
    </div>
  )
}`;function Q(){const[t,a]=s.useState(!1),n=p(r,"tsx"),o=s.useId();return e.jsx("div",{className:"w-full max-w-md",children:e.jsxs(c,{children:[e.jsxs(l,{children:[e.jsx(u,{children:"components/chat.tsx"}),e.jsx(x,{children:e.jsx(f,{value:r})})]}),e.jsx(h,{id:o,lineNumbers:!0,className:t?"max-h-96 scroll-fade-y":"max-h-64 scroll-fade-y overflow-y-hidden",children:n.map((i,m)=>e.jsx(C,{children:i},m))}),e.jsx(v,{className:"justify-center",children:e.jsxs(d,{variant:"ghost",size:"xs","aria-expanded":t,"aria-controls":o,onClick:()=>a(!t),children:[e.jsx(B,{className:"transition-transform in-aria-expanded:rotate-180"}),t?"Show less":"Show more"]})})]})})}export{Q as CodeBlockShowMoreScroll};
