import{r as a,u as l,a as c,j as t,c as d,d as u}from"./index-DinP48vE.js";import{B as i}from"./Button-Bwz4E-OF.js";import{T as f}from"./Text-Bs3DIqjj.js";import{H as h}from"./Headings-C3wvRmNI.js";import{D as w}from"./Drawer-Ww-XTDm5.js";import{u as x}from"./SemanticIconProvider-Co3YmJPe.js";import{m as C}from"./makePrefixer-CBS7WdFM.js";import{S as j}from"./StackLayout-DQwE0m_8.js";import"./Spinner-3TbdJPzN.js";import"./useAriaAnnouncer-CsAr6vq1.js";import"./useButton-C_SH_eJn.js";import"./useClassNameInjection-CbDKGic9.js";import"./Scrim-58KOj_oK.js";import"./useFloatingUI-Vfb-ydXl.js";import"./createChainedFunction-BO_9K8Jh.js";import"./floating-ui.react-Cfuja7BZ.js";import"./index-ZB5LAn8U.js";import"./useForkRef-BO3eHP28.js";import"./useResizeObserver-Drzp4yCl.js";import"./ownerWindow-DZ2govts.js";import"./ownerDocument-HhNI1QTo.js";import"./useEventCallback-BJzKvH_1.js";import"./Bank-BfBE6HWN.js";import"./Icon-Cxu4VBdx.js";import"./Calendar-7FPeEY8q.js";import"./ChevronDown-BoFRuhP6.js";import"./Upload-BSTA7o-z.js";import"./ChevronUp-DXPUEAdv.js";import"./Close-CKF7fcZ4.js";import"./OverflowMenu-BdfNg7Tp.js";import"./FlexLayout-Bt4AUeOo.js";import"./useResponsiveProp-BkqFNZHG.js";import"./parseSpacing-lx2DkCPf.js";var B=`.saltDrawerCloseButton-container {
  position: relative;
  display: flex;
  justify-content: flex-end;
}

.saltButton-secondary.saltDrawerCloseButton {
  position: fixed;
  margin-top: calc(var(--salt-spacing-300) * -1);
  margin-right: calc(var(--salt-spacing-300) * -1);
}
`;const n=C("saltDrawerCloseButton"),g=a.forwardRef(function({className:r,...o},e){const p=l();c({testId:"salt-drawer-close-button",css:B,window:p});const{CloseIcon:m}=x();return t.jsx("div",{className:n("container"),children:t.jsx(i,{ref:e,"aria-label":"Close drawer",appearance:"transparent",className:d(n(),r),...o,children:t.jsx(m,{"aria-hidden":!0})})})}),rt=()=>{const[s,r]=a.useState(!1),o=u(),e=()=>{r(!1)};return t.jsxs(t.Fragment,{children:[t.jsx(i,{onClick:()=>r(!0),children:"Open drawer with close button"}),t.jsxs(w,{open:s,onOpenChange:r,position:"right",style:{width:400},"aria-labelledby":o,children:[t.jsx(g,{onClick:e}),t.jsxs(j,{children:[t.jsx(h,{id:o,children:"Drawer title"}),t.jsx(f,{children:"The close button renders in the top right corner of the drawer."})]})]})]})};export{rt as DeprecatedCloseButton};
