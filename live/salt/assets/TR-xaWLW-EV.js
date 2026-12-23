import{u as N}from"./useForkRef-BO3eHP28.js";import{b as S,r,u as v,a as h,d as L,e as I,j as b,c as f}from"./index-DinP48vE.js";import{u as O}from"./useResizeObserver-Drzp4yCl.js";import{m as D}from"./makePrefixer-CBS7WdFM.js";var g=`/* Table: Main css class */
.saltTable {
  --table-header-height: calc(var(--salt-size-base) + var(--salt-spacing-100) + var(--salt-size-fixed-100));
  --table-footer-height: calc(var(--salt-size-base) + var(--salt-spacing-100) + var(--salt-size-fixed-100));
  --table-row-height: calc(var(--salt-size-base) + var(--salt-spacing-100) + var(--salt-size-fixed-100));
}

.saltTable-primary {
  --table-background: var(--salt-container-primary-background);
}

.saltTable-secondary {
  --table-background: var(--salt-container-secondary-background);
}

.saltTable-tertiary {
  --table-background: var(--salt-container-tertiary-background);
}

.saltTable-divider-primary {
  --table-divider-color: var(--salt-separable-primary-borderColor);
}

.saltTable-divider-secondary {
  --table-divider-color: var(--salt-separable-secondary-borderColor);
}

.saltTable-divider-tertiary {
  --table-divider-color: var(--salt-separable-tertiary-borderColor);
}

/* Zebra styling */
table.saltTable-zebra-tertiary tbody tr:nth-of-type(odd) {
  --table-background: var(--salt-container-tertiary-background);
}

table.saltTable-primary.saltTable-zebra tbody tr:nth-of-type(odd) {
  --table-background: var(--salt-container-secondary-background);
}

table.saltTable-secondary.saltTable-zebra tbody tr:nth-of-type(odd) {
  --table-background: var(--salt-container-primary-background);
}

table.saltTable-tertiary.saltTable-zebra tbody tr:nth-of-type(odd) {
  --table-background: var(--salt-container-primary-background);
}

table.saltTable {
  border-spacing: 0;
  border-radius: var(--salt-palette-corner, 0);
  border-collapse: collapse;
  color: var(--salt-content-primary-foreground);
  font-family: var(--salt-text-fontFamily);
  font-size: var(--salt-text-fontSize);
  line-height: var(--salt-text-lineHeight);
  letter-spacing: var(--salt-text-letterSpacing);
  width: 100%;
}

/* TR */
table.saltTable tr {
  background: var(--table-background);
}

table.saltTable tbody tr {
  height: var(--table-row-height);
  min-height: var(--table-row-height);
}

table.saltTable tbody tr:not(:last-child) {
  border-bottom: var(--salt-borderStyle-solid) var(--table-divider-color) var(--salt-size-fixed-100);
}

table.saltTable.saltTable-divider-none tbody tr {
  --table-divider-color: transparent;
}

/* THead */
table.saltTable thead {
  border-start-start-radius: var(--salt-palette-corner);
  border-start-end-radius: var(--salt-palette-corner);
  color: var(--salt-content-secondary-foreground);
  height: var(--table-header-height);
  min-height: var(--table-header-height);
  font-size: var(--salt-text-label-fontSize);
  font-weight: var(--salt-text-label-fontWeight-bolder);
  line-height: var(--salt-text-label-lineHeight);
}

table.saltTable thead.saltTable-thead-sticky {
  position: sticky;
  top: 0;
}

table.saltTable thead.saltTable-thead-primary tr {
  background: var(--salt-container-primary-background);
}

table.saltTable thead.saltTable-thead-secondary tr {
  background: var(--salt-container-secondary-background);
}

table.saltTable thead.saltTable-thead-tertiary tr {
  background: var(--salt-container-tertiary-background);
}

table.saltTable thead.saltTable-thead tr {
  border-bottom: var(--salt-borderStyle-solid) var(--table-header-divider-color) var(--salt-size-fixed-100);
}

table.saltTable thead.saltTable-thead-divider-primary {
  --table-header-divider-color: var(--salt-separable-primary-borderColor);
}

table.saltTable thead.saltTable-thead-divider-secondary {
  --table-header-divider-color: var(--salt-separable-secondary-borderColor);
}

table.saltTable thead.saltTable-thead-divider-tertiary {
  --table-header-divider-color: var(--salt-separable-tertiary-borderColor);
}

table.saltTable thead.saltTable-thead-divider-none {
  --table-header-divider-color: transparent;
}

/* TFoot */
table.saltTable tfoot {
  border-end-start-radius: var(--salt-palette-corner);
  border-end-end-radius: var(--salt-palette-corner);
  color: var(--salt-content-primary-foreground);
  height: var(--table-footer-height);
  min-height: var(--table-footer-height);
  font-size: var(--salt-text-fontSize);
  line-height: var(--salt-text-lineHeight);
  font-weight: var(--salt-text-fontWeight-bolder);
}

table.saltTable tfoot.saltTable-tfoot-sticky {
  position: sticky;
  bottom: 0;
}

table.saltTable tfoot.saltTable-tfoot tr {
  border-top: var(--salt-borderStyle-solid) var(--table-footer-divider-color) var(--salt-size-fixed-100);
}

table.saltTable tfoot.saltTable-tfoot-primary tr {
  background: var(--salt-container-primary-background);
}

table.saltTable tfoot.saltTable-tfoot-secondary tr {
  background: var(--salt-container-secondary-background);
}

table.saltTable tfoot.saltTable-tfoot-tertiary tr {
  background: var(--salt-container-tertiary-background);
}

table.saltTable tfoot.saltTable-tfoot-divider-primary tr {
  --table-footer-divider-color: var(--salt-separable-primary-borderColor);
}

table.saltTable tfoot.saltTable-tfoot-divider-secondary tr {
  --table-footer-divider-color: var(--salt-separable-secondary-borderColor);
}

table.saltTable tfoot.saltTable-tfoot-divider-tertiary tr {
  --table-footer-divider-color: var(--salt-separable-tertiary-borderColor);
}

table.saltTable tfoot.saltTable-tfoot-divider-none tr {
  --table-footer-divider-color: transparent;
}

/* TH */
table.saltTable th {
  padding: calc(var(--salt-spacing-75) + var(--salt-spacing-50)) var(--salt-spacing-100);
  padding-top: calc(var(--salt-spacing-75) + var(--salt-spacing-50) + var(--salt-size-fixed-100));
  position: relative;
  text-align: start;
  vertical-align: top;
  font-weight: inherit;
}

table.saltTable th.saltTable-th-align-left {
  text-align: start;
}

table.saltTable th.saltTable-th-align-right {
  text-align: end;
}

table.saltTable tbody th[scope="row"] {
  font-weight: var(--salt-text-fontWeight-bolder);
  line-height: var(--salt-text-lineHeight);
}

table.saltTable th + th::before {
  background: var(--salt-separable-tertiary-borderColor);
  content: "";
  position: absolute;
  z-index: 1;
  display: block;
  width: var(--salt-size-fixed-100);
  height: calc(100% - var(--salt-spacing-200));
  left: 0;
  top: var(--salt-spacing-100);
}

/* TD */
table.saltTable td {
  height: 100%;
  vertical-align: top;
  padding: calc(var(--salt-spacing-75) + var(--salt-spacing-50)) var(--salt-spacing-100);
}

table.saltTable td.saltTable-td-align-left {
  text-align: start;
}

table.saltTable td.saltTable-td-align-right {
  text-align: end;
}

.saltTable-container {
  width: 100%;
  overflow: auto;
}
`;const R=S("TableContext",{id:void 0,setId:()=>{},labelledBy:void 0,setLabelledBy:()=>{}});function E(){return r.useContext(R)}const t=D("saltTable"),V=r.forwardRef(function(n,l){const o=v();h({testId:"salt-table",css:g,window:o});const{children:e,className:a,variant:s="primary",divider:d="tertiary",zebra:p=!1,"aria-labelledby":w,id:x,...k}=n,i=L(x),{setId:y,setLabelledBy:u}=E(),c=w??i;return I(()=>{i&&y(i),c&&u(c)},[i,c,y,u]),b.jsx("table",{id:i,className:f(t(),{[t(s)]:s,[t("zebra")]:p,[t(`divider-${d}`)]:d},a),"aria-labelledby":c,ref:l,...k,children:e})}),Z=r.forwardRef(function(n,l){const[o,e]=r.useState(!1),[a,s]=r.useState(),[d,p]=r.useState(),w=v();h({testId:"salt-table-container",css:g,window:w});const{children:x,className:k,"aria-labelledby":i,"aria-label":y,role:u,tabIndex:c,...W}=n,z=r.useRef(null),H=N(l,z),C=r.useCallback(()=>{const m=z.current;m&&e(m.scrollHeight>m.clientHeight||m.scrollWidth>m.clientWidth)},[]);O({ref:z,onResize:C}),I(()=>{C()},[C]);const j=o?{role:u??"region",tabIndex:c??0,"aria-label":y,...i===void 0&&y===void 0&&{"aria-labelledby":d??a},...i!==void 0&&{"aria-labelledby":i}}:{role:u,tabIndex:c,"aria-labelledby":i,"aria-label":y},B=r.useMemo(()=>({id:a,setId:s,labelledBy:d,setLabelledBy:p}),[a,d]);return b.jsx(R.Provider,{value:B,children:b.jsx("div",{ref:H,className:f(t("container"),k),...j,...W,children:x})})}),_=r.forwardRef(function({children:n,className:l,...o},e){const a=v();return h({testId:"salt-table-tbody",css:g,window:a}),b.jsx("tbody",{ref:e,className:f(t("tbody"),l),...o,children:n})}),q=r.forwardRef(function({children:n,className:l,textAlign:o="left",...e},a){const s=v();return h({testId:"salt-table-td",css:g,window:s}),b.jsx("td",{ref:a,className:f(t("td"),t("td","align",o),l),...e,children:n})}),A=r.forwardRef(function({children:n,className:l,textAlign:o="left",...e},a){const s=v();return h({testId:"salt-table-th",css:g,window:s}),b.jsx("th",{ref:a,className:f(t("th"),t("th","align",o),l),...e,children:n})}),G=r.forwardRef(function({children:n,className:l,sticky:o=!1,variant:e,divider:a="primary",...s},d){const p=v();return h({testId:"salt-table-thead",css:g,window:p}),b.jsx("thead",{ref:d,className:f(t("thead"),{[t(`thead-${e}`)]:e},{[t("thead-sticky")]:o},{[t(`thead-divider-${a}`)]:a},l),...s,children:n})}),J=r.forwardRef(function({children:n,className:l,...o},e){const a=v();return h({testId:"salt-table-tr",css:g,window:a}),b.jsx("tr",{ref:e,className:f(t("tr"),l),...o,children:n})});export{Z as T,V as a,G as b,J as c,A as d,_ as e,q as f,g,t as w};
