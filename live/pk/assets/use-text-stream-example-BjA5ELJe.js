import{j as e}from"./index-Dp_OZhUB.js";import{u as i}from"./response-stream-BWaCPrz0.js";import{c as r}from"./utils-CLIlvrWG.js";function u(){const a="This example demonstrates direct use of the useTextStream hook with fade animation. Each word fades in sequentially, creating a smooth reading experience. The hook doesn't interfere with the UI rendering, so you can use it in combination with other components. You can customize the fadeIn effect as you want. You can use getFadeDuration or getSegmentDelay to control the animation speed. Or you can just set speed and control everything with CSS.",{segments:n}=i({textStream:a,mode:"fade",speed:100});return e.jsxs("div",{className:"w-full min-w-full",children:[e.jsx("style",{children:`
    @keyframes fadeIn {
      from { opacity: 0; filter: blur(2px); }
      to { opacity: 1; filter: blur(0px); }
    }
    
    .custom-fade-segment {
      display: inline-block;
      opacity: 0;
      animation: fadeIn 1000ms ease-out forwards;
    }

    .custom-fade-segment-space {
      white-space: pre;
    }
  `}),e.jsx("div",{className:"min-h-[100px] rounded-md p-4 text-sm",children:e.jsx("div",{className:"relative",children:n.map((t,s)=>{const o=/^\s+$/.test(t.text);return e.jsx("span",{className:r("custom-fade-segment",o&&"custom-fade-segment-space"),style:{animationDelay:`${s*2}ms`},children:t.text},`${t.text}-${s}`)})})})]})}export{u as UseTextStreamExample};
