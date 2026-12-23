import React from 'react';
const L = React.forwardRef<any, any>(({href, prefetch, replace, scroll, shallow, legacyBehavior, passHref, ...p}, r) => <a ref={r} href={typeof href === 'string' ? href : '#'} {...p} />);
export default L; export {L as Link};
export const useLinkStatus = () => ({pending: false});
