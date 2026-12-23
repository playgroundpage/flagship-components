import{u as S}from"./useFormFieldProps-BYidiYeV.js";import{m as B}from"./makePrefixer-CBS7WdFM.js";import{u as N}from"./useControlled-C4ZDwDBQ.js";import{a as k}from"./Pill-ejPUIbC-.js";import{r,u as D,a as E,j as c,c as i}from"./index-DinP48vE.js";var I=`.saltPillGroup {
  border: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-wrap: wrap;
  gap: var(--salt-spacing-50);
}
`;const R=B("saltPillGroup"),z=r.forwardRef(function(p,u){const{"aria-labelledby":m,"aria-describedby":b,disabled:f,children:P,selected:x,defaultSelected:v,onSelectionChange:a,className:y,selectionVariant:t="none",...g}=p,w=D();E({testId:"salt-pill-group",css:I,window:w});const{a11yProps:e,disabled:G}=S(),s=G||f,[l,C]=N({controlled:x,default:v||[],name:"PillGroup",state:"selected"}),d=r.useCallback((h,o)=>{if(s)return;const n=l.includes(o)?l.filter(F=>F!==o):l.concat(o);C(n),a?.(h,n)},[s,l,a]),j=r.useMemo(()=>({disabled:s,select:d,selected:l,selectionVariant:t}),[s,d,l,t]);return c.jsx(k.Provider,{value:j,children:c.jsx("fieldset",{"aria-labelledby":i(e?.["aria-labelledby"],m)||void 0,"aria-describedby":i(e?.["aria-describedby"],b)||void 0,className:i(R(),y),ref:u,...g,children:P})})});export{z as P};
