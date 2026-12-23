import{m as i}from"./makePrefixer-CBS7WdFM.js";import{r as o,u as c,a as l,j as r,c as m}from"./index-DinP48vE.js";var p=`.saltStaticList {
  overflow-y: auto;
  padding: 0;
  margin: 0;
}
`;const f=i("saltStaticList"),v=o.forwardRef(function({children:t,className:a,...e},n){const s=c();return l({testId:"salt-static-list",css:p,window:s}),r.jsx("ol",{className:m(f(),a),ref:n,...e,children:t})});var u=`.saltStaticListItem {
  list-style-type: none;
  display: flex;
  gap: var(--salt-spacing-100);
  box-sizing: border-box;
  padding: var(--salt-spacing-50) var(--salt-spacing-100);
  min-height: calc(var(--salt-size-base) + var(--salt-spacing-100));
}

.saltStaticListItem > .saltIcon {
  /* Workaround to ensure the icon and button are aligned.*/
  min-height: var(--salt-size-base);
}
`;const h=i("saltStaticListItem"),S=o.forwardRef(function(t,a){const{className:e,children:n,...s}=t,d=c();return l({testId:"salt-static-list-item",css:u,window:d}),r.jsx("li",{className:m(h(),e),ref:a,...s,children:n})}),L=["Team meeting","Meeting with John","Optional meeting","External meeting","Team lunch","Training event","Coffee break","Conference","Meeting with Jane"],I=[{title:"Team meeting",time:"09:00 to 10:00",link:"#"},{title:"Meeting with John",time:"10:00 to 11:00",link:"#"},{title:"Optional meeting",time:"11:00 to 12:00",link:"#"},{title:"Team lunch",time:"12:00 to 13:00"}];export{v as S,S as a,I as c,L as e};
