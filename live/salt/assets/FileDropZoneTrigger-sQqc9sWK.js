import{m as T}from"./makePrefixer-CBS7WdFM.js";import{u as S}from"./useForkRef-BO3eHP28.js";import{r as u,u as j,a as k,j as c,c as w}from"./index-DinP48vE.js";import{u as z}from"./SemanticIconProvider-Co3YmJPe.js";import{S as I}from"./StatusIndicator-Bl2Ot79r.js";import{B as C}from"./Button-Bwz4E-OF.js";var A=`.saltFileDropZone {
  color: var(--saltFileDropZone-text-color, var(--salt-content-primary-foreground));
  display: inline-flex;
  background: var(--saltFileDropZone-background, var(--salt-container-primary-background));
  text-align: center;
  align-items: center;
  justify-content: center;
  border: var(--saltFileDropZone-border, var(--salt-size-fixed-200) var(--salt-borderStyle-dashed) var(--salt-container-bold-borderColor));
  border-radius: var(--saltFileDropZone-borderRadius, var(--salt-palette-corner, 0));
  flex-direction: column;
  padding: var(--salt-spacing-200);
  gap: var(--salt-spacing-200);
  width: 100%;
  font-size: var(--saltFileDropZone-fontSize, var(--salt-text-fontSize));
  font-family: var(--saltFileDropZone-fontFamily, var(--salt-text-fontFamily));
  line-height: var(--saltFileDropZone-lineHeight, var(--salt-text-lineHeight));
  letter-spacing: var(--saltFileDropZone-letterSpacing, var(--salt-text-letterSpacing));
  box-sizing: border-box;
}

.saltFileDropZone-active {
  background: var(--salt-target-background-hover);
  border: var(--salt-size-fixed-200) var(--salt-borderStyle-solid) var(--salt-target-borderColor-hover);
}

/* Styles applied if \`status="error" */
.saltFileDropZone-error {
  border: var(--salt-size-fixed-200) var(--salt-borderStyle-dashed) var(--salt-status-error-borderColor);
}

/* Styles applied if \`status="success" */
.saltFileDropZone-success {
  border: var(--salt-size-fixed-200) var(--salt-borderStyle-dashed) var(--salt-status-success-borderColor);
}

/* Styles applied if \`disabled={true}\` */
.saltFileDropZone-disabled {
  background: var(--salt-container-primary-background-disabled);
  border: var(--salt-size-fixed-200) var(--salt-borderStyle-dashed) var(--salt-container-bold-borderColor-disabled);
  cursor: var(--salt-cursor-disabled);
  color: var(--salt-content-primary-foreground-disabled);
}
`;const R=a=>{if(!a.dataTransfer){const e=a.target;return e?.files}return Array.prototype.some.call(a.dataTransfer.types,e=>e==="Files")},E=a=>{if(R(a)){if(a.dataTransfer)return Array.from(a.dataTransfer.files);if(a.target)return Array.from(a.target.files??[])}return[]},F=T("saltFileDropZone"),$=u.forwardRef(function({status:e,className:b,children:p,disabled:n,onDragOver:l,onDragLeave:s,onDrop:f,...x},y){const m=j();k({testId:"salt-file-drop-zone",css:A,window:m});const[v,i]=u.useState(!1),g=u.useRef(null),D=S(y,g),h=r=>{l?.(r);const d=R(r);if(r.preventDefault(),r.stopPropagation(),!d){r.dataTransfer&&(r.dataTransfer.dropEffect="none"),v&&i(!1);return}if(n){r.dataTransfer&&(r.dataTransfer.dropEffect="none");return}r.dataTransfer&&(r.dataTransfer.dropEffect="copy"),v||i(!0)},o=r=>{if(n)return;const d=g?.current,Z=r.relatedTarget;Z!==d&&(!(Z instanceof Node)||!d?.contains(Z))&&i(!1),s?.(r)},t=r=>{if(r.preventDefault(),!R(r)){i(!1);return}if(n){i(!1);return}const d=E(r);i(!1),f?.(r,d)};return c.jsx("div",{className:w(F(),{[F(e)]:e,[F("active")]:v,[F("disabled")]:n},b),"aria-disabled":n,onDragLeave:o,onDragOver:h,onDrop:t,ref:D,...x,children:p})}),U=u.forwardRef(function({status:e,size:b=2,...p},n){const l={ref:n,size:b,...p},{UploadIcon:s}=z();return e?c.jsx(I,{status:e,...l}):c.jsx(s,{...l})}),q=u.forwardRef(function({accept:e,children:b,disabled:p,multiple:n=!1,name:l,onClick:s,onChange:f,...x},y){const m=u.useRef(null),v=u.useRef(null),i=S(y,m),g=o=>{var t;o.stopPropagation(),(t=m.current)===null||t===void 0||t.focus()},D=o=>{var t;s?.(o),o.stopPropagation(),(t=v.current)===null||t===void 0||t.click()},h=o=>{const t=Array.from(o.target.files??[]);f?.(o,t),o.target.value=""};return c.jsxs(c.Fragment,{children:[c.jsx(C,{onClick:D,disabled:p,ref:i,...x,children:b??"Browse files"}),c.jsx("input",{accept:e,style:{display:"none"},disabled:p,multiple:n,name:l,onChange:h,onFocus:g,ref:v,type:"file"})]})});export{$ as F,U as a,q as b};
