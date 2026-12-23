import{r as c,u as b,a as S,j as t,c as d}from"./index-DinP48vE.js";var h=`/* Style applied to the root element */
.saltCountrySymbol {
  --countrySymbol-size-multiplier: var(--saltCountrySymbol-size-multiplier, 1);
  --countrySymbol-base-size: var(--salt-size-base, 20px);
  --countrySymbol-size: calc(var(--countrySymbol-base-size) * var(--countrySymbol-size-multiplier));
}

.saltCountrySymbol {
  display: inline-block;
  margin: var(--saltCountrySymbol-margin, 0);
  position: relative;
  overflow: hidden;
  user-select: none;
}
.saltCountrySymbol-sharp {
  height: var(--countrySymbol-size);
  min-height: var(--countrySymbol-size);
}

.saltCountrySymbol-round {
  width: var(--countrySymbol-size);
  height: var(--countrySymbol-size);
  min-width: var(--countrySymbol-size);
  min-height: var(--countrySymbol-size);
  border-radius: 50%;
}
`;const p=o=>(...n)=>[o,...n].join("-"),r=p("saltCountrySymbol"),v=1,z=c.forwardRef(function({children:n,className:s,size:e=v,style:l,sharp:i,...a},y){const m=b();S({testId:"salt-country-symbol",css:h,window:m});const u={...l,"--saltCountrySymbol-size-multiplier":`${e}`};return t.jsx("svg",{className:d(r(),r(i?"sharp":"round"),s),style:u,role:"img",...a,ref:y,children:t.jsx("g",{"aria-hidden":!0,children:n})})});export{z as C};
