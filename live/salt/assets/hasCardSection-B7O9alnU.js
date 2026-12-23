import{m as o}from"./makePrefixer-CBS7WdFM.js";import{r,u as l,a as C,j as i,c}from"./index-DinP48vE.js";var p=`.saltCardContent {
  padding: var(--saltCardContent-padding, var(--salt-spacing-200));
  box-sizing: border-box;
}

/* Collapse vertical padding when rendered as a closed CollapsiblePanel */
.saltCardContent.saltCollapsiblePanel[aria-hidden="true"] {
  padding-top: 0;
  padding-bottom: 0;
}

.saltCard-sectioned > .saltCardHeader + .saltCardContent,
.saltCard-sectioned > .saltCardContent + .saltCardContent,
.saltLinkCard-sectioned > .saltCardHeader + .saltCardContent,
.saltLinkCard-sectioned > .saltCardContent + .saltCardContent,
.saltInteractableCard-sectioned > .saltCardHeader + .saltCardContent,
.saltInteractableCard-sectioned > .saltCardContent + .saltCardContent {
  padding-top: 0;
}

.saltCard-sectioned > .saltCardContent,
.saltLinkCard-sectioned > .saltCardContent,
.saltInteractableCard-sectioned > .saltCardContent {
  flex: 1 1 auto;
}

@supports selector(:has(*)) {
  .saltCard > .saltCardHeader + .saltCardContent,
  .saltCard > .saltCardContent + .saltCardContent,
  .saltLinkCard > .saltCardHeader + .saltCardContent,
  .saltLinkCard > .saltCardContent + .saltCardContent,
  .saltInteractableCard > .saltCardHeader + .saltCardContent,
  .saltInteractableCard > .saltCardContent + .saltCardContent {
    padding-top: 0;
  }

  .saltCard > .saltCardContent,
  .saltLinkCard > .saltCardContent,
  .saltInteractableCard > .saltCardContent {
    flex: 1 1 auto;
  }
}
`;const b=o("saltCardContent"),f=r.forwardRef(function(t,n){const{className:e,...s}=t,d=l();return C({testId:"salt-card-content",css:p,window:d}),i.jsx("div",{ref:n,className:c(b(),e),...s})});var g=`.saltCardFooter {
  padding: var(--saltCardFooter-padding, var(--salt-spacing-200));
  display: flex;
  align-items: center;
  gap: var(--salt-spacing-100);
  box-sizing: border-box;
}

.saltCard-sectioned > .saltCardHeader + .saltCardFooter,
.saltCard-sectioned > .saltCardContent + .saltCardFooter,
.saltLinkCard-sectioned > .saltCardHeader + .saltCardFooter,
.saltLinkCard-sectioned > .saltCardContent + .saltCardFooter,
.saltInteractableCard-sectioned > .saltCardHeader + .saltCardFooter,
.saltInteractableCard-sectioned > .saltCardContent + .saltCardFooter {
  padding-top: 0;
}

.saltCard-sectioned > .saltCardFooter,
.saltLinkCard-sectioned > .saltCardFooter,
.saltInteractableCard-sectioned > .saltCardFooter {
  flex-shrink: 0;
  margin-top: auto;
}

@supports selector(:has(*)) {
  .saltCard > .saltCardHeader + .saltCardFooter,
  .saltCard > .saltCardContent + .saltCardFooter,
  .saltLinkCard > .saltCardHeader + .saltCardFooter,
  .saltLinkCard > .saltCardContent + .saltCardFooter,
  .saltInteractableCard > .saltCardHeader + .saltCardFooter,
  .saltInteractableCard > .saltCardContent + .saltCardFooter {
    padding-top: 0;
  }

  .saltCard > .saltCardFooter,
  .saltLinkCard > .saltCardFooter,
  .saltInteractableCard > .saltCardFooter {
    flex-shrink: 0;
    margin-top: auto;
  }
}
`;const u=o("saltCardFooter"),m=r.forwardRef(function(t,n){const{className:e,...s}=t,d=l();return C({testId:"salt-card-footer",css:g,window:d}),i.jsx("div",{ref:n,className:c(u(),e),...s})});var F=`.saltCardHeader {
  padding: var(--saltCardHeader-padding, var(--salt-spacing-200));
  box-sizing: border-box;
}

.saltCard-sectioned > .saltCardHeader,
.saltLinkCard-sectioned > .saltCardHeader,
.saltInteractableCard-sectioned > .saltCardHeader {
  flex-shrink: 0;
}

@supports selector(:has(*)) {
  .saltCard > .saltCardHeader,
  .saltLinkCard > .saltCardHeader,
  .saltInteractableCard > .saltCardHeader {
    flex-shrink: 0;
  }
}
`;const H=o("saltCardHeader"),x=r.forwardRef(function(t,n){const{className:e,...s}=t,d=l();return C({testId:"salt-card-header",css:F,window:d}),i.jsx("div",{ref:n,className:c(H(),e),...s})}),k=[x,f,m];function I(a){if(!r.isValidElement(a))return!1;const t=a.props.render,n=r.isValidElement(t)?t:a;return k.some(e=>n.type===e)}function v(a){return r.Children.toArray(a).some(I)}export{f as C,m as a,x as b,v as h};
