import{r as t,j as i}from"./index-Dp_OZhUB.js";import{J as f}from"./jsx-preview-fDVakEZD.js";function u(){const[n,s]=t.useState(""),[o,l]=t.useState(!0);return t.useEffect(()=>{const a=`
    <div className="w-full max-w-md overflow-hidden rounded-3xl bg-[#1d1d1d] shadow-sm">
      <div className="px-8 pb-8 pt-5 text-center">
        <h2 className="mb-2 text-lg font-medium text-white">Video creation now in jul.chat</h2>
        <p className="mb-6 text-sm text-[#ffffff99]">
          Create beautiful videos using just a prompt.
          <br />
          Powered by gpt-4o video generation.
          <br />
          <a href="#" className="text-white no-underline">
            Learn more
          </a>
        </p>
        <div className="flex gap-4">
          <button className="flex-1 rounded-full bg-[#242424] py-2 text-sm font-normal text-white hover:bg-[#ffffff33] transition-all duration-200">
            Not now
          </button>
          <button className="flex-1 rounded-full bg-white py-2 text-sm font-normal text-black hover:bg-gray-100 transition-all duration-200">
            Explore
          </button>
        </div>
      </div>
    </div>
    `;let e=0;const r=setInterval(()=>{e<a.length?(s(a.slice(0,e+1)),e++):(l(!1),clearInterval(r))},1);return()=>clearInterval(r)},[]),i.jsx(f,{jsx:n,isStreaming:o})}export{u as JSXPreviewStreaming};
