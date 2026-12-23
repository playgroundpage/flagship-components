import React from 'react';
export default (f: any) => { const L = React.lazy(async () => { const m = await f(); return m.default ? m : {default: m}; }); return (p: any) => <React.Suspense fallback={null}><L {...p} /></React.Suspense>; };
