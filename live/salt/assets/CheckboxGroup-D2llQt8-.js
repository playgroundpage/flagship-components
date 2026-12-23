import{u as z}from"./useFormFieldProps-BYidiYeV.js";import{m as E}from"./makePrefixer-CBS7WdFM.js";import{u as I}from"./useControlled-C4ZDwDBQ.js";import{a as N}from"./Checkbox-DU26vJwm.js";import{r as B,u as D,a as L,j as i,c as t}from"./index-DinP48vE.js";var _=`/* Styles applied to root component */
.saltCheckboxGroup {
  border: none;
  margin: 0;
  padding: 0;
}

/* Styles applied to root component if \`direction={"horizontal"}\` */
.saltCheckboxGroup-horizontal {
  display: flex;
  gap: var(--salt-spacing-200);
  flex-direction: row;
  flex-wrap: wrap;
}

/* Styles applied to root component if \`direction={"vertical"}\` */
.saltCheckboxGroup-vertical {
  display: flex;
  gap: var(--salt-spacing-100);
  flex-direction: column;
}

.saltCheckboxGroup-noWrap {
  flex-wrap: nowrap;
}

.saltCheckboxGroup-noWrap .saltCheckbox {
  white-space: break-spaces;
}

/* Styles applied when checkbox button group is inside a form field with label left or right */
.saltFormField-labelLeft .saltCheckboxGroup,
.saltFormField-labelRight .saltCheckboxGroup {
  padding-top: var(--salt-spacing-100);
}
`;const r=E("saltCheckboxGroup"),Q=B.forwardRef(function({"aria-labelledby":s,"aria-describedby":d,checkedValues:c,defaultCheckedValues:p=[],children:u,className:b,disabled:x,direction:h="vertical",name:m,onChange:a,readOnly:f,wrap:k,validationStatus:C,...v},y){const g=D();L({testId:"salt-checkbox-group",css:_,window:g});const{a11yProps:e,disabled:w,readOnly:G,validationStatus:F}=z(),S=w||x,j=G||f,W=F??C,[O,P]=I({controlled:c,default:p,name:"CheckboxGroup",state:"checkedValues"}),R=l=>{const o=l.target.value;P((n=[])=>n.includes(o)?n.filter(V=>V!==o):n.concat(o)),a?.(l)};return i.jsx("fieldset",{"aria-labelledby":t(e?.["aria-labelledby"],s)||void 0,"aria-describedby":t(e?.["aria-describedby"],d)||void 0,className:t(r(),r(h),{[r("noWrap")]:!k},b),ref:y,...v,children:i.jsx(N.Provider,{value:{disabled:S,name:m,onChange:R,checkedValues:O,readOnly:j,validationStatus:W},children:u})})});export{Q as C};
