import React from 'react';
export default React.forwardRef<any, any>(({src, fill, priority, quality, placeholder, blurDataURL, unoptimized, loader, ...p}, r) => <img ref={r} src={src?.src ?? src} {...p} style={fill ? {position: 'absolute', inset: 0, width: '100%', height: '100%', ...p.style} : p.style} />);
