import{j as o}from"./index-DQK5KKkS.js";import{u as e}from"./use-highlighted-code-B0RoKvGM.js";import{C as s,a as p,b as m,e as d,f as n}from"./code-block-xy9BR8zg.js";import"./index-B8k91cqS.js";import"./clsx-B-dksMZM.js";import"./index-BKEMurbe.js";import"./button-BliQpudA.js";import"./useButton-Wa-B2I-a.js";import"./floating-ui.utils.dom-BWgj7ynS.js";import"./useStableCallback-BKgzbFb0.js";import"./useIsoLayoutEffect-C4OErAUN.js";import"./useRenderElement-DqcFI-ZU.js";import"./icon-placeholder-CYrvXD4O.js";import"./createLucideIcon-LOlyaIM9.js";import"./check-D5-2K6Im.js";import"./chevron-down-_6Xqmwg5.js";import"./chevron-left-BreKkguX.js";import"./chevron-right-CkUSkY15.js";import"./circle-check-B3Al2OW6.js";import"./copy-BxM0_OPf.js";import"./info-KX7hfrdW.js";import"./minus-nHowOoPh.js";import"./search-Bo6URuV_.js";import"./triangle-alert-BeSn0mvU.js";import"./x-T7F3cm2u.js";const c=`  if (!session) {
    redirect("/login")
  }

  const projects = await db.project.findMany({
    where: { ownerId: session.user.id },
    orderBy: { updatedAt: "desc" },
  })

  return <ProjectList projects={projects} />
}`;function T(){const r=e(c,"tsx");return o.jsx("div",{className:"w-full max-w-md",children:o.jsxs(s,{children:[o.jsx(p,{children:o.jsx(m,{children:"app/dashboard/page.tsx"})}),o.jsx(d,{lineNumbers:!0,startLine:995,children:r.map((t,i)=>o.jsx(n,{children:t},i))})]})})}export{T as CodeBlockStartLine};
