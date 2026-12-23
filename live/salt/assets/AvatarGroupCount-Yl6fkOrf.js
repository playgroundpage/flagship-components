import{m as l}from"./makePrefixer-CBS7WdFM.js";import{r as u,u as v,a as p,j as c,c as d}from"./index-DinP48vE.js";var m=`.saltAvatarGroupCount {
  --avatarGroupCount-size: var(--avatarGroup-item-size, var(--salt-size-base));
  color: var(--salt-content-bold-foreground);
  background: var(--salt-sentiment-neutral-background);
  font-family: var(--salt-text-fontFamily);
  font-size: calc(var(--salt-text-notation-fontSize) * var(--avatarGroup-size-multiplier, 1));
  font-weight: var(--salt-text-notation-fontWeight);
  line-height: var(--salt-text-notation-lineHeight);
  letter-spacing: var(--salt-text-letterSpacing);
  width: var(--avatarGroupCount-size);
  min-width: var(--avatarGroupCount-size);
  height: var(--avatarGroupCount-size);
  min-height: var(--avatarGroupCount-size);
  border-radius: var(--salt-palette-corner-strongest, 50%);
  position: relative;

  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  user-select: none;
}

.saltAvatarGroupCount-entity {
  border-radius: var(--salt-palette-corner-weak, 0);
}
`;const a=l("saltAvatarGroupCount"),x=u.forwardRef(function({className:n,count:t,kind:r="person","aria-label":e=`${t} more`,...o},s){const i=v();return p({testId:"salt-avatar-group-count",css:m,window:i}),c.jsx("div",{ref:s,role:"img","aria-label":e,className:d(a(),a(r),n),...o,children:`+${t}`})});export{x as A};
