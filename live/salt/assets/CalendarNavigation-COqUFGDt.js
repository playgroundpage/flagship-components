import{r as u,s as K,c as _,i as Le,u as se,a as le,j as g,e as Ke}from"./index-DinP48vE.js";import{u as Ge}from"./useAriaAnnouncer-CsAr6vq1.js";import{u as ie}from"./useControlled-C4ZDwDBQ.js";import{r as Ue}from"./useResponsiveProp-BkqFNZHG.js";import{m as ae}from"./makePrefixer-CBS7WdFM.js";import{T as Pe}from"./Text-Bs3DIqjj.js";import{r as _e}from"./renderProps-JItLlL_r.js";import{u as je}from"./useForkRef-BO3eHP28.js";import{T as He}from"./Tooltip-2oHu9IpY.js";import{G as qe}from"./GridItem-_mnttg6h.js";import{G as Je}from"./GridLayout-Bud-Fwuh.js";import{u as Qe}from"./SemanticIconProvider-Co3YmJPe.js";import{B as xe}from"./Button-Bwz4E-OF.js";import{b as Xe,O as Ze}from"./Option-DKycd2qg.js";import{D as ke}from"./Dropdown-CC_EAf4I.js";const Fe=u.createContext(null);function re(){const a=u.useContext(Fe);if(!a)throw new Error("useCalendarContext should be called inside CalendarContext.Provider");return a}function ee(a){return!!a&&!Array.isArray(a)&&typeof a=="object"&&("startDate"in a||"endDate"in a)}function Ve(a,e,t){return e?.startDate&&e?.endDate?{startDate:t}:e?.startDate&&a.compare(t,e?.startDate)>=0?{...e,endDate:t}:{startDate:t}}function ea(a,e,t){const l=e.length?e[e.length-1]:void 0;if(!l?.endDate){if(e.length===0)return[{startDate:t}];const n=Ve(a,e[e.length-1],t);return[...e.slice(0,-1),n]}return[...e,{startDate:t}]}function aa(a){const{selectedDate:e,defaultSelectedDate:t,onSelectionChange:l,isDaySelectable:n=()=>!0,isOutsideAllowedDates:s=()=>0,select:c,selectionVariant:o,startDateOffset:h,endDateOffset:C,multiselect:Y}=a,{dateAdapter:m}=K(),[y,p]=ie({controlled:e,default:t,name:"Calendar",state:"selectedDate"}),x=u.useCallback((S,r)=>{if(!n||n(r)){const H=(O,f)=>{f?.(S,O),p(O)};switch(o){case"single":if(Y){const O=y,f=c;H(f?f(O??[],r):[...O??[],r],l)}else{const O=y,f=c;H(f?f(O,r):r,l)}break;case"range":if(Y){const O=y,f=c;H(f?f(O??[],r):ea(m,O??[],r),l)}else{const O=y,f=c;H(f?f(O,r):Ve(m,O,r),l)}break;case"offset":if(Y){const O=y,f=c;H(f?f(O??[],r):[...O??[],{startDate:r,endDate:C?C(r):r}],l)}else{const O=y,f=c;H(f?f(O,r):{startDate:h?h(r):r,endDate:C?C(r):r},l)}}}},[m,n,c,y,o,l,Y,h,C]),M=u.useCallback(S=>y&&o==="single"?(Array.isArray(y)?y:[y]).some(r=>m.isSame(r,S,"day")):!1,[m,y,o]),E=u.useCallback(S=>(Array.isArray(y)?y:[y]).some(r=>(o==="range"||o==="offset")&&ee(r)&&r?.startDate&&r?.endDate&&m.isSame(r?.startDate,S,"day")?m.isSame(r?.startDate,r?.endDate,"day"):!1),[m,o,y]),P=u.useCallback(S=>o==="single"?!1:(Array.isArray(y)?y:[y]).some(r=>(o==="range"||o==="offset")&&ee(r)&&m.isValid(r.startDate)&&s(r.startDate)===0?m.isSame(r.startDate,S,"day"):!1),[m,s,o,y]),b=u.useCallback(S=>o==="single"?!1:(Array.isArray(y)?y:[y]).some(r=>(o==="range"||o==="offset")&&ee(r)&&m.isValid(r.startDate)&&m.isValid(r.endDate)&&s(r.startDate)===0&&s(r.endDate)===0?m.compare(S,r.startDate)>0&&m.compare(S,r.endDate)<0:!1),[m,s,o,y]),w=u.useCallback(S=>o==="single"?!1:(Array.isArray(y)?y:[y]).some(r=>(o==="range"||o==="offset")&&ee(r)&&m.isValid(r.endDate)&&s(r.endDate)===0?m.isSame(r.endDate,S,"day"):!1),[m,s,o,y]);return u.useMemo(()=>({state:{selectedDate:y},helpers:{isSelected:M,isSameDay:E,setSelectedDate:x,isSelectedStart:P,isSelectedSpan:b,isSelectedEnd:w}}),[y,M,E,P,b,w,x])}const J=ae("saltCalendarDay");function ta({date:a}){const{dateAdapter:e}=K(),{state:{selectionVariant:t,minDate:l,maxDate:n},helpers:{setSelectedDate:s,isSameDay:c,isSelected:o,isSelectedStart:h,isSelectedSpan:C,isSelectedEnd:Y,isHovered:m,isHoveredStart:y,isHoveredSpan:p,isHoveredEnd:x,isDaySelectable:M}}=re(),E=u.useCallback(V=>{s(V,a)},[a,s]),P=u.useCallback(V=>{switch(V.key){case"Space":case"Enter":s(V,a),V.preventDefault()}},[a,s]),b=o(a),w=h(a),S=C(a),r=Y(a),H=c(a),O=m(a),f=y(a),j=p(a),R=x(a),N=e.format(a,"dddd DD MMMM YYYY");let W=N;return t==="single"?b&&(W=`${W}, selected`):w?W=`Start date: ${N}, selected`:r?W=`End range: ${N}, selected`:S?W=`In range: ${N}, selected`:f?W=`Start new range: ${N}`:R?W=`${N}, select as end date`:e.isSame(l,a,"day")?W=`${N}, minimum date`:e.isSame(n,a,"day")&&(W=`${N}, maximum date`),{handleClick:E,handleKeyDown:P,status:{hovered:O,selected:b,selectedStart:w,selectedSpan:S,selectedEnd:r,hoveredStart:f,hoveredSpan:j,hoveredEnd:R},dayProps:{className:_({[J("selected")]:t==="single"?b:void 0,[J("selectedStart")]:t!=="single"?w:void 0,[J("selectedSpan")]:t!=="single"?S:void 0,[J("selectedEnd")]:t!=="single"?r:void 0,[J("selectedSameDay")]:t!=="single"&&H,[J("hoveredStart")]:t!=="single"&&f,[J("hoveredSpan")]:t!=="single"&&j,[J("hoveredEnd")]:t!=="single"&&R}),"aria-disabled":M&&!M(a)?"true":void 0,"aria-label":W}}}function na(a,e){const{announce:t}=Ge(),l=u.useRef(a);l.current=a;const n=u.useRef(e);return n.current=e,{announce:u.useCallback((s,c,o)=>{const h=l.current;if(!h)return;const C=h(s,c??{},n.current);C&&t(C,o)},[t])}}function We(a,e,t){switch(a){case"minFocusableDateExceeded":return"cannot focus before minimum date";case"maxFocusableDateExceeded":return"cannot focus beyond maximum date";case"dateSelected":{const{multiselect:l,selectedDate:n}=e;if(!n||l&&Array.isArray(n)&&!n.length)return"cleared date selection";if(l&&Array.isArray(n)){const s=n[n.length-1];return`${t.format(s,"dddd DD MMMM YYYY")}, selected, ${n.length} dates in selection`}if(!l&&n)return`${t.format(n,"dddd DD MMMM YYYY")}, selected`;break}case"visibleMonthChanged":{const{startVisibleMonth:l,endVisibleMonth:n}=e;return t.isSame(l,n,"month")?`${t.format(l,"MMMM YYYY")}.`:`${t.format(l,"MMMM YYYY")} and ${t.format(n,"MMMM YYYY")}.`}}}function Ie(a,e,t){switch(a){case"minFocusableDateExceeded":return"cannot focus before minimum date";case"maxFocusableDateExceeded":return"cannot focus beyond maximum date";case"dateSelected":{const{multiselect:l,selectedDate:n}=e;if(!n||l&&Array.isArray(n)&&!n.length)return"cleared date selection";let s,c;if(l&&Array.isArray(n)){const o=n[n.length-1];s=o.startDate,c=o.endDate}else if(!l&&n&&typeof n=="object"){const o=n;s=o.startDate,c=o.endDate}if(s&&!c)return"Select end date.";if(!s&&c)return"Select start date.";if(s&&c){const o=l&&Array.isArray(n)?`, ${n.length>1?`${n.length} date ranges in selection`:""}`:"";return`Date range ${t.format(s,"dddd DD MMMM YYYY")} to ${t.format(c,"dddd DD MMMM YYYY")}, selected${o}`}break}case"visibleMonthChanged":{const{startVisibleMonth:l,endVisibleMonth:n}=e;return t.isSame(l,n,"month")?`${t.format(l,"MMMM YYYY")}.`:`${t.format(l,"MMMM YYYY")} and ${t.format(n,"MMMM YYYY")}.`}}}function Ia(a,e,t){if(a!=="dateSelected")return We(a,e,t)}function $a(a,e,t){if(a!=="dateSelected")return Ie(a,e,t)}function we(a,e){return Array.from({length:7},(t,l)=>a.getDayOfWeekName(l,e))}function Ye(a,e){const t=a.startOf(e,"year");return Array.from({length:12},(l,n)=>a.add(t,{months:n}))}function sa(a,e,t){const n=a.startOf(a.startOf(e,"month"),"week");return[...Array(42).keys()].map(s=>{let c=a.add(n,{days:s});return c=a.setTimezone(c,t),c})}function Oe(a,e,t){const l=a.getMonth(e),n=a.getYear(e),s=a.getMonth(t),c=a.getYear(t);return s-l+12*(c-n)}function Ee(a,e){const t=a.startOf(e,"month"),l=a.endOf(e,"month"),n=[];for(let s=t;a.compare(s,l)<=0;s=a.add(s,{days:1}))n.push(s);return n}const la=()=>!1,ra=()=>!1;function oa(a){const{dateAdapter:e,defaultDates:{minDate:t,maxDate:l}}=K(),{createAnnouncement:n,timezone:s,defaultSelectedDate:c,defaultVisibleMonth:o=e.today(s),hideOutOfRangeDates:h,hoveredDate:C,focusedDate:Y,focusedDateRef:m,isDayHighlighted:y=ra,isDayUnselectable:p=la,multiselect:x,maxDate:M=l,minDate:E=t,numberOfVisibleMonths:P=1,onHoveredDateChange:b,onSelectionChange:w,onVisibleMonthChange:S,onFocusedDateChange:r,select:H,selectedDate:O,selectionVariant:f,visibleMonth:j,startDateOffset:R,endDateOffset:N}=a,{matchedBreakpoints:W}=Le(),V=Ue(P,W)??1,[v,te]=ie({controlled:C,default:void 0,name:"Calendar",state:"hoveredDate"}),X=u.useCallback((d,i)=>{te(i),b?.(d,i)},[b]),[I,Z]=ie({controlled:u.useMemo(()=>j?e.startOf(j,"month"):void 0,[j,e]),default:u.useMemo(()=>e.startOf(o,"month"),[]),name:"Calendar",state:"visibleMonth"}),$=u.useCallback(d=>e.compare(d,E)<0?-1:e.compare(d,M)>0?1:0,[e,M,E]),q=u.useCallback(d=>{const i=e.startOf(d,"month"),A=e.endOf(d,"month");return e.compare(A,E)<0||e.compare(i,M)>0},[e,E,M]),ne=u.useCallback(d=>{const i=e.startOf(d,"year"),A=e.endOf(d,"year");return e.compare(A,E)<0||e.compare(i,M)>0},[e,E,M]),D=u.useCallback(d=>!(d&&(p(d)||$(d)!==0)),[p,$]),z=u.useCallback(d=>{if(!d)return!1;const i=e.startOf(I,"month");if(e.compare(d,i)<0)return!1;const A=e.add(I,{months:V-1}),F=e.endOf(A,"month");return!(e.compare(d,F)>0)},[e,V,I]),{announce:G}=na(n===void 0?f==="single"?We:Ie:n,e),$e=u.useCallback((d,i)=>{w?.(d,i),n!==null&&G("dateSelected",f==="single"?{multiselect:x??!1,selectedDate:i??null}:{multiselect:x??!1,selectedDate:i??null})},[G,n,x,w,f]),{state:{selectedDate:k},helpers:{isSelected:fe,isSameDay:he,setSelectedDate:De,isSelectedStart:ye,isSelectedSpan:me,isSelectedEnd:ve}}=aa({defaultSelectedDate:c,selectedDate:O,isDaySelectable:D,isOutsideAllowedDates:$,multiselect:x,onSelectionChange:$e,select:H,selectionVariant:f,startDateOffset:R,endDateOffset:N}),Ce=u.useCallback(d=>!!v&&e.isSame(d,v,"day"),[e,v]),be=u.useCallback(d=>{if(f==="range"&&v&&e.isSame(d,v,"day")){const i=Array.isArray(k)?k:[k],A=i.every(B=>B?.startDate&&B?.endDate),F=i.some(B=>B?.startDate&&e.isSame(d,B.startDate,"day")),U=i.find(B=>B?.startDate&&!B?.endDate),L=U?.startDate&&e.compare(d,U.startDate)<0;return A||F||L}if(f==="offset"&&v){const i=R?R(v):v;return e.isSame(d,i,"day")&&(!D||D(d))}return!1},[e,f,k,v,D,R]),Be=()=>{if(k&&(f==="range"||f==="offset")){const i=(U,L)=>L?.startDate&&z(L.startDate)?[...U,L.startDate]:L?.endDate&&z(L.endDate)?[...U,L.endDate]:U;let A;x?A=k:A=[k];const F=A.reduce(i,[]).sort((U,L)=>e.compare(U,L));if(F.length>0)return F[0]}else if(k&&f==="single"){const i=x?k?.[0]:k;if(i&&z(i))return i}if(D?.(e.today(s))&&z(e.today(s)))return e.today(s);const d=Ee(e,I).find(i=>i&&D?.(i));return d||null},[T,Te]=ie({controlled:Y,default:u.useMemo(()=>Be(),[]),name:"Calendar",state:"focusedDate"}),ge=u.useMemo(()=>{const d=[];if(Array.isArray(k))for(const i of k)ee(i)?i.startDate&&z(i.startDate)?d.push(i.startDate):i.endDate&&z(i.endDate)&&d.push(i.endDate):z(i)&&d.push(i);else k&&(ee(k)?k.startDate&&z(k.startDate)?d.push(k.startDate):k.endDate&&z(k.endDate)&&d.push(k.endDate):z(k)&&d.push(k));if(T&&I&&e.isSame(T,I,"month"))return d.push(T),d[0];if(d.length===0&&D(e.today(s))&&z(e.today(s))&&d.push(e.today(s)),d.length===0||!d.some(z)){const i=Ee(e,I).find(A=>A&&D(A));i&&d.push(i)}return d.length?d[0]:null},[e,T,D,z,k,s,I]),pe=u.useCallback(d=>{if(f==="range")return(Array.isArray(k)?k:[k]).some(i=>{if(ee(i)&&e.isValid(i.startDate)&&!e.isValid(i.endDate)&&$(i.startDate)===0&&v){const A=e.compare(v,i.startDate)>0&&e.compare(d,i.startDate)>0&&e.compare(d,v)<0,F=!D||D(v);return A&&F}return!1});if(f==="offset"&&v){const i=R?R(v):v,A=N?N(v):v;return e.compare(d,i)>0&&e.compare(d,A)<0&&(!D||D(d))}return!1},[e,N,$,f,k,v,D,R]),Me=u.useCallback(d=>{if(f==="range"&&v&&e.isSame(d,v,"day")){const i=Array.isArray(k)?k:[k],A=i.some(F=>F?.startDate&&!F?.endDate&&v&&e.compare(v,F.startDate)>=0);return i.some(F=>F?.endDate&&e.isSame(F.endDate,d,"day"))||A}if(f==="offset"&&v){const i=N?N(v):v;return e.isSame(d,i,"day")&&(!D||D(d))}return!1},[e,f,k,v,N,D]),Se=u.useCallback((d,i)=>{m&&d?.target instanceof HTMLElement&&(m.current=d.target);const A=i?$(i):0;if(i&&(T&&e.isSame(i,T,"day")||A!==0)){A!==0&&G(A<0?"minFocusableDateExceeded":"maxFocusableDateExceeded");return}Te(i),r?.(d,i)},[G,e,T,m,$,r]);u.useEffect(()=>{T&&Y===void 0&&!z(T)&&$(T)===0&&ce(null,e.startOf(T,"month"))},[e,Y,$,T]);const ce=u.useCallback((d,i)=>{Z(i),G("visibleMonthChanged",{startVisibleMonth:i,endVisibleMonth:e.add(i,{months:V-1})}),S?.(d,i)},[G,e,S,V]);return u.useMemo(()=>({state:{visibleMonth:I,timezone:s,multiselect:x,minDate:E,maxDate:M,numberOfVisibleMonths:V,selectionVariant:f,hideOutOfRangeDates:h,focusedDate:T,focusableDate:ge,focusedDateRef:m},helpers:{setVisibleMonth:ce,isDayUnselectable:p,isDayHighlighted:y,isDayVisible:z,isHovered:Ce,isHoveredStart:be,isHoveredSpan:pe,isHoveredEnd:Me,isOutsideAllowedDates:$,isOutsideAllowedMonths:q,isOutsideAllowedYears:ne,setFocusedDate:Se,setHoveredDate:X,isDaySelectable:D,isSelected:fe,isSameDay:he,setSelectedDate:De,isSelectedStart:ye,isSelectedSpan:me,isSelectedEnd:ve}}),[I,s,x,E,M,V,f,h,T,m,ge,ce,p,y,z,Ce,be,pe,Me,$,q,ne,Se,X,D,fe,he,De,ye,me,ve])}var da=`.saltCalendar {
  --calendar-gap: var(--salt-spacing-fixed-100);
  --calendar-day-size: var(--salt-size-base);

  background: var(--salt-container-primary-background);
  padding: var(--salt-spacing-100);
}
`;const ia=ae("saltCalendar");function Ne(a){return a.multiselect===!0}function ze(a,e){if(e){var t,l;const s=a;return(s==null||(t=s[0])===null||t===void 0?void 0:t.startDate)??(s==null||(l=s[0])===null||l===void 0?void 0:l.endDate)}const n=a;return n?.startDate??n?.endDate}const Ba=u.forwardRef(function(e,t){const l=se(),{dateAdapter:n}=K();le({testId:"salt-calendar",css:da,window:l});const{createAnnouncement:s,children:c,className:o,selectedDate:h,defaultSelectedDate:C,visibleMonth:Y,defaultVisibleMonth:m,onFocusedDateChange:y,onSelectionChange:p,onVisibleMonthChange:x,hideOutOfRangeDates:M,focusedDate:E,focusedDateRef:P,isDayUnselectable:b,isDayHighlighted:w,minDate:S,maxDate:r,multiselect:H,numberOfVisibleMonths:O=1,select:f,selectionVariant:j,onHoveredDateChange:R,hoveredDate:N,timezone:W,...V}=e;let v="default";if(W)v=W;else{let D;if(j==="range"||j==="offset"){const z=Ne(e);D=ze(h,z)??ze(C,z)}else j==="single"&&(Ne(e)?D=C?.[0]??void 0:D=h??C);D&&(v=n.getTimezone(D))}let te,X,I;j==="offset"?{startDateOffset:te,endDateOffset:X,...I}=V:I=V;const Z=u.useRef(null),{state:$,helpers:q}=oa({createAnnouncement:s,selectedDate:h,defaultSelectedDate:C,visibleMonth:Y,defaultVisibleMonth:m,onSelectionChange:p,onVisibleMonthChange:x,focusedDate:E,focusedDateRef:P!==void 0?P:Z,isDayUnselectable:b,isDayHighlighted:w,multiselect:H,minDate:S,maxDate:r,numberOfVisibleMonths:O,select:f,selectionVariant:j,onFocusedDateChange:y,onHoveredDateChange:R,hideOutOfRangeDates:M,hoveredDate:N,startDateOffset:te,endDateOffset:X,timezone:v}),ne=n.format($.visibleMonth,"MMMM YYYY");return g.jsx(Fe.Provider,{value:{state:$,helpers:q},children:g.jsx("div",{className:_(ia(),o),role:"application","aria-label":ne,ref:t,...I,children:c})})});var ca=`.saltCalendarWeekHeader {
  display: flex;
  text-align: center;
  align-items: center;
  height: var(--salt-size-base);
  gap: var(--calendar-gap);
}

.saltCalendarWeekHeader-dayOfWeek {
  width: var(--calendar-day-size);
  color: var(--salt-content-secondary-foreground);
  font-family: var(--salt-text-fontFamily);
  font-weight: var(--salt-text-fontWeight);
  font-size: var(--salt-text-fontSize);
  line-height: var(--salt-text-lineHeight);
  letter-spacing: var(--salt-text-letterSpacing);
}
`;const Re=ae("saltCalendarWeekHeader"),ua=u.forwardRef(function(e,t){const{className:l,...n}=e,{dateAdapter:s}=K(),c=we(s,"narrow"),o=we(s,"long"),h=se();return le({testId:"salt-calendar-week-header",css:ca,window:h}),g.jsx("div",{"data-testid":"CalendarWeekHeader",className:_(Re(),l),ref:t,...n,children:c.map((C,Y)=>g.jsx(Pe,{"aria-hidden":!0,className:Re("dayOfWeek"),children:C},o[Y]))})});function fa({date:a}){const{dateAdapter:e}=K(),{helpers:{setFocusedDate:t}}=re();return{handleClick:c=>{t(c,a)},handleKeyDown:c=>{let o;switch(c.key){case"ArrowUp":o=e.subtract(a,{weeks:1});break;case"ArrowDown":o=e.add(a,{weeks:1});break;case"ArrowLeft":o=e.subtract(a,{days:1});break;case"ArrowRight":o=e.add(a,{days:1});break;case"Home":o=e.startOf(a,"week");break;case"End":o=e.endOf(a,"week");break;case"PageUp":c.shiftKey?o=e.subtract(a,{years:1}):o=e.subtract(a,{months:1});break;case"PageDown":c.shiftKey?o=e.add(a,{years:1}):o=e.add(a,{months:1})}o&&e.compare(o,a)!==0&&(c.preventDefault(),t(c,o))},handleFocus:c=>{t(c,a)}}}function ha(a){const{date:e,month:t}=a,{dateAdapter:l}=K(),{state:{focusedDate:n,focusedDateRef:s,hideOutOfRangeDates:c,timezone:o,focusableDate:h},helpers:{setHoveredDate:C,isDayUnselectable:Y,isDayHighlighted:m,isOutsideAllowedMonths:y,isOutsideAllowedDates:p}}=re(),x=ta({date:e}),M=fa({date:e}),S={onClick:v=>{x.handleClick(v),M.handleClick(v)},onKeyDown:v=>{M.handleKeyDown(v),x.handleKeyDown(v)},onFocus:v=>{M.handleFocus(v),C(v,e)},onMouseMove:v=>{C(v,e)}},r=n&&l.isSame(e,n,"day"),H=h&&l.isSame(e,h,"day")?0:-1,O=l.isSame(l.today(o),e,"day"),f=Y(e),j=m(e),R=!l.isSame(e,t,"month"),N=!!f||!!y(e)||!!p(e),W=!!j,V=c?R:!1;return{status:{outOfRange:R,today:O,unselectable:N,focused:r,hidden:V,highlighted:W,...x.status},dayProps:{tabIndex:H,"aria-current":O?"date":void 0,"aria-hidden":V?"true":void 0,...S,...x.dayProps},focusedDateRef:r?s:null,unselectableReason:f,highlightedReason:j}}var Da=`.saltCalendarMonthHeader {
  width: 100%;
  text-align: center;
}
`;const ya=ae("saltCalendarMonthHeader"),ma=u.forwardRef(function(e,t){const{className:l,format:n="MMMM",month:s,...c}=e,{dateAdapter:o}=K(),h=se();le({testId:"salt-calendar-month-header",css:Da,window:h});const C=u.useCallback(Y=>o.format(Y,n),[o,n]);return g.jsx("div",{"data-testid":"CalendarMonthHeader",className:_(ya(),l),ref:t,...c,children:g.jsx(Pe,{children:C(s)})})});var va=`.salt-density-touch {
  --calendar-day-highlight-size: 14px;
}
.salt-density-low {
  --calendar-day-highlight-size: 12px;
}
.salt-density-medium {
  --calendar-day-highlight-size: 10px;
}
.salt-density-high {
  --calendar-day-highlight-size: 8px;
}

.saltCalendarDay {
  --calendar-day-zIndex-content: calc(var(--salt-zIndex-default) + 1);
  --calendar-day-zIndex-highlight: calc(var(--calendar-day-zIndex-content) + 2);
  font-family: var(--salt-text-fontFamily);
  font-weight: var(--salt-text-fontWeight);
  line-height: var(--salt-text-lineHeight);
  font-size: var(--salt-text-fontSize);
  letter-spacing: var(--salt-text-letterSpacing);
  width: var(--salt-size-base);
  height: var(--salt-size-base);
  color: var(--salt-content-primary-foreground);
  background: var(--salt-selectable-background);
  cursor: var(--salt-cursor-hover);
  border: none;
  padding: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  position: relative;
}

.saltCalendarDay-content {
  margin: 0 var(--salt-spacing-50);
  width: 100%;
  z-index: var(--calendar-day-zIndex-content);
}

.saltCalendarDay:hover {
  color: var(--salt-content-primary-foreground);
  background: var(--salt-selectable-background-hover);
  border-radius: var(--salt-palette-corner-weak, 0);
}

.saltCalendarDay-hoveredSpan:not(.saltCalendarDay-selectedStart):not(.saltCalendarDay-selectedEnd),
.saltCalendarDay-hoveredSpan:not(.saltCalendarDay-selectedStart):not(.saltCalendarDay-selectedEnd)::before,
.saltCalendarDay-selectedSpan:not(.saltCalendarDay-selectedStart):not(.saltCalendarDay-selectedEnd),
.saltCalendarDay-selectedSpan:not(.saltCalendarDay-selectedStart):not(.saltCalendarDay-selectedEnd)::before {
  border-radius: 0;
}

.saltCalendarDay-focused,
.saltCalendarDay:focus,
.saltCalendarDay:focus-visible {
  outline: none;
  z-index: var(--calendar-day-zIndex-content);
}

.saltCalendarDay-focused:focus-visible::before {
  content: "";
  position: absolute;
  box-sizing: border-box;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  outline: var(--salt-focused-outline);
  outline-offset: calc(var(--salt-focused-outlineWidth) * -1);
  border-radius: var(--salt-palette-corner-weak, 0);
}

.saltCalendarDay-selected .saltCalendarDay-content,
.saltCalendarDay-selected:hover .saltCalendarDay-content,
.saltCalendarDay-selectedStart .saltCalendarDay-content,
.saltCalendarDay-hoveredStart .saltCalendarDay-content,
.saltCalendarDay-selectedSpan .saltCalendarDay-content,
.saltCalendarDay-hoveredSpan .saltCalendarDay-content,
.saltCalendarDay-selectedEnd .saltCalendarDay-content,
.saltCalendarDay-hoveredEnd .saltCalendarDay-content {
  color: var(--salt-content-primary-foreground);
}

.saltCalendarDay-selectedSpan:not(.saltCalendarDay-selectedStart):not(.saltCalendarDay-selectedEnd)::before,
.saltCalendarDay-hoveredSpan:not(.saltCalendarDay-selectedSpan):not(.saltCalendarDay-selectedStart):not(.saltCalendarDay-selectedEnd)::before {
  content: "";
  position: absolute;
  box-sizing: border-box;
  top: 0;
  left: calc(var(--calendar-gap) * -1);
  right: calc(var(--calendar-gap) * -1);
  bottom: 0;
  background: var(--salt-selectable-background-hover);
  border-top: var(--salt-size-fixed-100) var(--salt-borderStyle-solid) var(--salt-selectable-borderColor-selected);
  border-bottom: var(--salt-size-fixed-100) var(--salt-borderStyle-solid) var(--salt-selectable-borderColor-selected);
}

.saltCalendarDay-selectedStart::before,
.saltCalendarDay-selectedEnd::before {
  content: "";
  position: absolute;
  box-sizing: border-box;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: var(--salt-selectable-background-selected);
  border: var(--salt-size-fixed-100) var(--salt-borderStyle-solid) var(--salt-selectable-borderColor-selected);
}

.saltCalendarDay-selectedStart,
.saltCalendarDay-selectedStart::before,
.saltCalendarDay-focused.saltCalendarDay-selectedStart,
.saltCalendarDay-focused.saltCalendarDay-selectedStart::before {
  border-radius: var(--salt-palette-corner-weak, 0) 0 0 var(--salt-palette-corner-weak, 0);
}

.saltCalendarDay-focused.saltCalendarDay-selectedEnd:not(.saltCalendarDay-selectedStart),
.saltCalendarDay-focused.saltCalendarDay-selectedEnd:not(.saltCalendarDay-selectedStart)::before,
.saltCalendarDay-selectedEnd:not(.saltCalendarDay-selectedStart),
.saltCalendarDay-selectedEnd:not(.saltCalendarDay-selectedStart)::before {
  border-radius: 0 var(--salt-palette-corner-weak, 0) var(--salt-palette-corner-weak, 0) 0;
}

.saltCalendarDay-focused.saltCalendarDay-selectedSameDay,
.saltCalendarDay-focused.saltCalendarDay-selectedSameDay::before,
.saltCalendarDay-selectedSameDay,
.saltCalendarDay-selectedSameDay::before {
  border-radius: var(--salt-palette-corner-weak, 0);
}

/** Single selection styles */

.saltCalendarMonth-single .saltCalendarDay:hover:not(.saltCalendarDay-selected) {
  color: var(--salt-content-primary-foreground);
  background: var(--salt-selectable-background-hover);
  border-radius: var(--salt-palette-corner-weak, 0);
}

.saltCalendarMonth-single .saltCalendarDay-selected::before {
  content: "";
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  color: var(--salt-content-primary-foreground);
  background: var(--salt-selectable-background-selected);
  border: var(--salt-size-fixed-100) var(--salt-borderStyle-solid) var(--salt-selectable-borderColor-selected);
  border-radius: var(--salt-palette-corner-weak, 0);
}

/** Range selection styles */
.saltCalendarMonth-range .saltCalendarDay-focused.saltCalendarDay-selectedSpan,
.saltCalendarMonth-range .saltCalendarDay-focused.saltCalendarDay-hoveredSpan {
  outline-offset: calc(calc(var(--salt-focused-outlineWidth) * -1));
}

.saltCalendarMonth-range .saltCalendarDay:hover:not(.saltCalendarDay-selectedStart):not(.saltCalendarDay-selectedSpan):not(.saltCalendarDay-selectedEnd) {
  color: var(--salt-content-primary-foreground);
  background: var(--salt-selectable-background-hover);
  border-radius: var(--salt-palette-corner-weak, 0);
}

.saltCalendarMonth-range .saltCalendarDay:hover.saltCalendarDay-selectedSpan::before,
.saltCalendarMonth-range .saltCalendarDay:hover.saltCalendarDay-hoveredSpan::before,
.saltCalendarMonth-range .saltCalendarDay-focused.saltCalendarDay-hoveredEnd:not(.saltCalendarDay-selectedEnd):not(.saltCalendarDay-selectedStart)::before,
.saltCalendarMonth-range .saltCalendarDay-focused.saltCalendarDay-hoveredEnd:not(.saltCalendarDay-selectedEnd):not(.saltCalendarDay-selectedStart)::before {
  border-radius: 0;
}

.saltCalendarMonth-range .saltCalendarDay-hoveredEnd:not(.saltCalendarDay-selectedStart):not(.saltCalendarDay-selectedEnd) {
  border-radius: 0;
}

.saltCalendarMonth-range .saltCalendarDay-hoveredEnd:not(.saltCalendarDay-selectedStart):not(.saltCalendarDay-selectedEnd):not(.saltCalendarDay-unselectable)::before {
  content: "";
  position: absolute;
  top: 0;
  left: calc(var(--calendar-gap) * -1);
  right: 0;
  bottom: 0;
  background: var(--salt-selectable-background-hover);
  border-radius: 0;
  border-top: var(--salt-size-fixed-100) var(--salt-borderStyle-solid) var(--salt-selectable-borderColor-selected);
  border-bottom: var(--salt-size-fixed-100) var(--salt-borderStyle-solid) var(--salt-selectable-borderColor-selected);
}

/** Offset range styles */

.saltCalendarMonth-offset .saltCalendarDay-hoveredSpan,
.saltCalendarMonth-offset .saltCalendarDay-hoveredSpan::before {
  border-radius: 0;
}

.saltCalendarMonth-offset .saltCalendarDay-focused.saltCalendarDay-hoveredStart:not(.saltCalendarDay-selectedStart),
.saltCalendarMonth-offset .saltCalendarDay-focused.saltCalendarDay-hoveredStart:not(.saltCalendarDay-selectedStart)::before {
  border-radius: var(--salt-palette-corner-weak, 0) 0 0 var(--salt-palette-corner-weak, 0);
}

.saltCalendarMonth-offset .saltCalendarDay:hover:not(.saltCalendarDay-selectedStart):not(.saltCalendarDay-selectedSpan):not(.saltCalendarDay-selectedEnd),
.saltCalendarMonth-offset .saltCalendarDay-hoveredStart:not(.saltCalendarDay-selectedStart):not(.saltCalendarDay-selectedSpan):not(.saltCalendarDay-selectedEnd),
.saltCalendarMonth-offset .saltCalendarDay-hoveredSpan:not(.saltCalendarDay-selectedStart):not(.saltCalendarDay-selectedSpan):not(.saltCalendarDay-selectedEnd),
.saltCalendarMonth-offset .saltCalendarDay-hoveredEnd:not(.saltCalendarDay-selectedStart):not(.saltCalendarDay-selectedSpan):not(.saltCalendarDay-selectedEnd) {
  color: var(--salt-content-primary-foreground);
  background: var(--salt-selectable-background-hover);
}

.saltCalendarMonth-offset .saltCalendarDay-hoveredSpan:not(.saltCalendarDay-selectedStart):not(.saltCalendarDay-selectedSpan):not(.saltCalendarDay-selectedEnd)::before {
  border-top: var(--salt-size-fixed-100) var(--salt-borderStyle-solid) var(--salt-selectable-background-hover);
  border-bottom: var(--salt-size-fixed-100) var(--salt-borderStyle-solid) var(--salt-selectable-background-hover);
}

.saltCalendarMonth-offset .saltCalendarDay-hoveredStart,
.saltCalendarMonth-offset .saltCalendarDay-selectedStart {
  border-radius: var(--salt-palette-corner-weak, 0) 0 0 var(--salt-palette-corner-weak, 0);
}

.saltCalendarMonth-offset .saltCalendarDay.saltCalendarDay-hoveredEnd,
.saltCalendarMonth-offset .saltCalendarDay-selectedEnd {
  border-radius: 0 var(--salt-palette-corner-weak, 0) var(--salt-palette-corner-weak, 0) 0;
}

.saltCalendarMonth-offset .saltCalendarDay-hoveredSpan,
.saltCalendarMonth-offset .saltCalendarDay-selectedSpan {
  border-radius: 0;
}

.saltCalendarMonth-offset .saltCalendarDay-selectedStart.saltCalendarDay-selectedEnd {
  border-radius: var(--salt-palette-corner-weak, 0);
}

.saltCalendarDay-outOfRange {
  color: var(--salt-content-secondary-foreground);
}
.saltCalendarDay-outOfRange:hover {
  color: var(--salt-content-primary-foreground);
}

.saltCalendarDay-outOfRange .saltCalendarDay-today > span:last-of-type {
  border-bottom: var(--salt-size-indicator) var(--salt-borderStyle-solid) var(--salt-content-secondary-foreground);
}

.saltCalendarDay-outOfRange .saltCalendarDay-highlighted::after {
  background: var(--salt-content-secondary-foreground);
}

.saltCalendarDay-unselectable,
.saltCalendarDay-unselectable:hover {
  background: var(--salt-selectable-background);
  cursor: var(--salt-cursor-disabled);
}

.saltCalendarDay-highlighted {
  position: absolute;
  left: 0;
  right: -1px;
  height: 100%;
  overflow: hidden;
  border-radius: var(--salt-palette-corner-weak, 0);
}
.saltCalendarDay-selectedStart .saltCalendarDay-highlighted {
  right: 0;
}

.saltCalendarDay-selectedEnd .saltCalendarDay-highlighted {
  right: 1px;
}

.saltCalendarDay-selectedStart .saltCalendarDay-highlighted,
.saltCalendarDay-hoveredEnd:not(.saltCalendarDay-selectedEnd) .saltCalendarDay-highlighted,
.saltCalendarDay-hoveredSpan .saltCalendarDay-highlighted,
.saltCalendarDay-selectedSpan .saltCalendarDay-highlighted {
  border-radius: 0;
}

.saltCalendarDay-selectedSameDay .saltCalendarDay-highlighted {
  border-radius: var(--salt-palette-corner-weak, 0);
}

.saltCalendarDay-highlighted::after {
  content: "";
  top: 0;
  right: 0;
  box-sizing: border-box;
  height: var(--calendar-day-highlight-size); /* TODO: change for size-modifier when available */
  width: var(--calendar-day-highlight-size);
  background: var(--salt-sentiment-accent-background);
  position: absolute;
  clip-path: polygon(100% 0, 100% 100%, 0 0);
  z-index: var(--calendar-day-zIndex-highlight);
}
.saltCalendarDay-focused:focus-visible .saltCalendarDay-highlighted::after {
  border: var(--salt-focused-outline);
}

.saltCalendarDay-unselectable::after {
  content: "";
  height: var(--salt-size-fixed-100);
  width: calc(100% - var(--salt-spacing-100));
  background: var(--salt-content-secondary-foreground);
  position: absolute;
}

.saltCalendarDay-today > span:last-of-type::after {
  content: "";
  display: block;
  width: calc(100% - calc(var(--salt-spacing-50) * 2));
  height: var(--salt-size-indicator);
  background: var(--salt-sentiment-accent-borderColor);
  border-radius: var(--salt-palette-corner-weak);
  position: absolute;
  bottom: var(--salt-spacing-50);
  left: var(--salt-spacing-50);
  right: var(--salt-spacing-50);
}

.saltCalendarDay-hidden {
  visibility: hidden;
}
`;const Q=ae("saltCalendarDay"),Ca=u.forwardRef(function(e,t){const{className:l,date:n,render:s,month:c,TooltipProps:o,format:h="DD",...C}=e,{dateAdapter:Y}=K(),m=se();le({testId:"salt-calendar-day",css:va,window:m});const{status:y,focusedDateRef:p=null,dayProps:x,unselectableReason:M,highlightedReason:E}=ha({date:n,month:c}),{focused:P,today:b,unselectable:w,highlighted:S,hidden:r,outOfRange:H}=y,O=je(t,p);Ke(()=>{if(P){var N;p==null||(N=p.current)===null||N===void 0||N.focus({preventScroll:!0})}},[P]);const f={children:g.jsxs(g.Fragment,{children:[S?g.jsx("div",{className:Q("highlighted")}):null,g.jsx("span",{"aria-hidden":!0,className:Q("content"),children:Y.format(n,h)})]}),...x,ref:O,...C,className:_(Q(),{[Q("hidden")]:r,[Q("unselectable")]:!!w,[Q("outOfRange")]:H,[Q("focused")]:!!P,[Q("today")]:b},x.className,l)},j=s?_e("button",{render:s,...f,status:y,date:n}):g.jsx("button",{...f}),R=M||E;return R&&R?.length>0?g.jsx(He,{hideIcon:!0,status:"info",content:R,placement:"top",enterDelay:0,leaveDelay:0,...o,children:j}):j});var ba=`.saltCalendarMonth-grid {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  width: calc(var(--calendar-day-size) * 7 + var(--calendar-gap) * 6);
  text-align: center;
  gap: var(--calendar-gap);
}

.saltCalendarMonth-grid > .saltCalendarMonth-week {
  display: flex;
  justify-content: flex-start;
  gap: var(--calendar-gap);
  width: 100%;
}

.saltCalendarMonth-grid > .saltCalendarMonth-week > .saltCalendarDay:last-child::before {
  right: 0;
}

.saltCalendarMonth-grid > .saltCalendarMonth-week > .saltCalendarDay:first-child::before {
  left: 0;
}

.saltCalendarMonth-grid > .saltCalendarMonth-week > * {
  width: var(--calendar-day-size);
  height: var(--calendar-day-size);
  box-sizing: border-box;
}
`;function ga(a,e){const t=[];for(let l=0;l<a.length;l+=e)t.push(a.slice(l,l+e));return t}const oe=ae("saltCalendarMonth"),pa=u.forwardRef(function(e,t){const{className:l,date:n,onMouseLeave:s,CalendarDayProps:c,...o}=e,{dateAdapter:h}=K(),C=se();le({testId:"salt-calendar-month",css:ba,window:C});const{state:{selectionVariant:Y,timezone:m="default"},helpers:{setHoveredDate:y}}=re(),p=M=>{y(M,null),s?.(M)},x=u.useMemo(()=>ga(sa(h,n,m),7),[h,n,m]);return g.jsx("div",{className:_(oe(),l),ref:t,onMouseLeave:p,...o,children:g.jsx("div",{"data-testid":"CalendarGrid",className:_(oe("grid"),oe(Y)),children:x.map(M=>g.jsx("div",{className:oe("week"),children:M.map(E=>u.createElement(Ca,{...c,key:h.format(E,"DD MMM YYYY"),date:E,month:n}))},`row-${h.format(M[0],"DD MMM YYYY")}`))})})}),Ta=u.forwardRef(function(e,t){const{CalendarDayProps:l,CalendarWeekHeaderProps:n,CalendarMonthHeaderProps:s,columns:c=1,onBlur:o,...h}=e,{dateAdapter:C}=K(),{helpers:{setFocusedDate:Y,setHoveredDate:m},state:{visibleMonth:y,numberOfVisibleMonths:p=1}}=re(),x=u.useRef(null),M=je(t,x),E=b=>{b.stopPropagation();const w=b.relatedTarget;x.current&&w&&x.current.contains(w)||(Y(b,null),m(b,null),o?.(b))},P=u.useMemo(()=>Array.from({length:p},(b,w)=>C.add(y,{months:w})),[C,p,y]);return g.jsx(Je,{columns:c,gap:1,ref:M,onBlur:E,...h,children:P.map(b=>g.jsxs(qe,{children:[p>1?g.jsx(ma,{...s,month:b}):null,g.jsx(ua,{...n}),g.jsx(pa,{date:b,CalendarDayProps:l})]},`calendar-grid-item-${C.format(b,"MMMM YYYY")}`))})});var Ma=`.saltCalendarNavigation {
  --calendarNavigation-calendarWidth: calc(var(--calendar-day-size) * 7 + var(--calendar-gap) * 6);

  display: grid;
  grid-template-columns: min-content auto min-content;
  padding-bottom: var(--salt-spacing-100);
  grid-gap: var(--salt-spacing-fixed-200);
  align-items: center;
  box-sizing: border-box;
  max-width: var(--calendarNavigation-maxWidth, none);
}

.saltDropdown.saltCalendarNavigation-yearDropdown {
  min-width: min-content;
}

.saltCalendarNavigation-hideYearDropdown {
  grid-template-columns: min-content auto min-content;
  grid-gap: var(--salt-spacing-300);
}

.saltCalendarNavigation-dropdowns {
  display: grid;
  grid-template-columns: 1fr 1fr;
  grid-gap: var(--salt-spacing-fixed-400);
}
`;const de=ae("saltCalendarNavigation"),ue=({children:a,disabled:e=!0,...t})=>e?g.jsx(g.Fragment,{children:a}):g.jsx(He,{...t,children:a});function Sa(a,e,t,l="default"){const n=[];let s=a.today(l);for(let c=e;c<=t;c++)s=a.set(s,{day:1,month:1,year:c}),n.push(s);return n}function xa(){const{state:{visibleMonth:a,timezone:e,minDate:t,maxDate:l,numberOfVisibleMonths:n=1},helpers:{setVisibleMonth:s,isDayVisible:c,isOutsideAllowedMonths:o}}=re(),{dateAdapter:h}=K(),C=c(t),Y=c(l),m=u.useCallback((b,w=1)=>{s(b,h.add(a,{months:w}))},[h,s,a]),y=u.useCallback((b,w=1)=>{s(b,h.subtract(a,{months:w}))},[h,s,a]),p=u.useCallback((b,w)=>{let S=w;o(S)&&(S=Ye(h,S).filter(r=>!o(r)).reduce((r,H)=>Math.abs(Oe(h,H,S))<Math.abs(Oe(h,r,S))?H:r,t)),s(b,S)},[h,o,s,t]),x=u.useMemo(()=>Ye(h,a),[h,a]),M=u.useMemo(()=>Sa(h,Math.min(h.getYear(t),h.getYear(a)),Math.max(h.getYear(l),h.getYear(a)),e),[h,t,l,a,e]),E=x.find(b=>h.isSame(b,a,"month")),P=M.find(b=>h.isSame(b,a,"year"));return u.useMemo(()=>({moveToNextMonth:m,moveToPreviousMonth:y,moveToMonth:p,visibleMonth:a,months:x,years:M,disableNavigateNext:Y,disableNavigatePrevious:C,selectedMonth:E,selectedYear:P,isOutsideAllowedMonths:o,numberOfVisibleMonths:n}),[x,y,m,p,a,M,Y,C,E,P,o,n])}function Ae({value:a,children:e,disabled:t=!1,tooltipContent:l,...n}){const{activeState:s,openState:c}=Xe();return g.jsx(ue,{placement:"right",open:s?.value===a&&c,disabled:!t,content:l,enterDelay:0,leaveDelay:0,children:g.jsx(Ze,{value:a,disabled:t,...n,children:e})})}const La=u.forwardRef(function(e,t){const{className:l,formatMonth:n,formatYear:s,MonthDropdownProps:c,NextButtonProps:o,PreviousButtonProps:h,YearDropdownProps:C,hideYearDropdown:Y,step:m=1,...y}=e,{dateAdapter:p}=K(),x=se();le({testId:"salt-calendar-navigation",css:Ma,window:x});const{NextIcon:M,PreviousIcon:E}=Qe(),{moveToPreviousMonth:P,moveToNextMonth:b,moveToMonth:w,months:S,years:r,disableNavigateNext:H,disableNavigatePrevious:O,selectedMonth:f,selectedYear:j,isOutsideAllowedMonths:R,visibleMonth:N,numberOfVisibleMonths:W}=xa(),V=u.useCallback(D=>{P(D,m)},[P,m]),v=u.useCallback(D=>{b(D,m)},[b,m]),te=u.useCallback((D,z)=>{w(D,z[0])},[w]),X=u.useCallback((D,z)=>{let G=p.clone(N);G=p.set(G,{year:p.getYear(z[0])}),w(D,G)},[p,w,N]),I=u.useCallback((D,z)=>{const G=z||n||"MMM";return D?p.format(D,G):""},[p,n]),Z=u.useCallback(D=>D&&s?p.format(D,s):D?`${p.format(D,"YYYY")}`:"",[p,s]),$=h?.disabled||O,q=o?.disabled||H,ne=W>=2?{"--calendarNavigation-maxWidth":"calc(var(--calendarNavigation-calendarWidth) * 2 + var(--salt-spacing-100))",...y.style}:y.style;return g.jsxs("div",{className:_(de(),{[de("hideYearDropdown")]:Y},l),ref:t,...y,style:ne,children:[g.jsx(ue,{placement:"top",disabled:!$,content:"Past dates are out of range",enterDelay:0,leaveDelay:0,children:g.jsx(xe,{"aria-label":$?"Past dates are out of range":"Previous Month",appearance:"transparent",sentiment:"neutral",onClick:V,focusableWhenDisabled:!0,...h,disabled:$,children:g.jsx(E,{"aria-hidden":!0})})}),g.jsxs("div",{className:_({[de("dropdowns")]:!Y}),children:[g.jsx(ke,{"aria-label":"Month Dropdown",selected:f?[f]:[],value:I(f),onSelectionChange:te,...c,children:S.map(D=>g.jsx(Ae,{value:D,"aria-label":I(D,"MMMM"),disabled:R(D),tooltipContent:"This month is out of range",children:I(D)},I(D)))}),Y?null:g.jsx(ke,{"aria-label":"Year Dropdown",selected:j?[j]:[],value:Z(j),onSelectionChange:X,...C,className:_(de("yearDropdown"),C?.className),children:r.map(D=>g.jsx(Ae,{value:D,children:Z(D)},Z(D)))})]}),g.jsx(ue,{placement:"top",disabled:!q,content:"Future dates are out of range",enterDelay:0,leaveDelay:0,children:g.jsx(xe,{"aria-label":q?"Future dates are out of range":"Next Month",appearance:"transparent",sentiment:"neutral",onClick:v,focusableWhenDisabled:!0,...o,disabled:q,children:g.jsx(M,{"aria-hidden":!0})})})]})});export{Ba as C,La as a,Ta as b,We as c,Ie as d,Ia as e,$a as f,Ee as g,na as u};
