const noop = () => {};
export const useRouter = () => ({push: noop, replace: noop, back: noop, refresh: noop, prefetch: noop});
export const usePathname = () => '/'; export const useSearchParams = () => new URLSearchParams(); export const useParams = () => ({});
export const redirect = noop, notFound = noop, useSelectedLayoutSegment = () => null;
