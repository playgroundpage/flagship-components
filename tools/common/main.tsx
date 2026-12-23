// Runs one library's demos. The platform picks one with the URL hash: #slug/index/theme
import React from 'react';
import {createRoot} from 'react-dom/client';
import {demos} from '@live/demos';
import {Wrap, setTheme} from '@live/setup';
const say = (state: string, more = {}) => { document.documentElement.dataset.state = state; parent.postMessage({live: 1, state, hash: location.hash, ...more}, location.origin === 'null' ? '*' : location.origin); };
class Guard extends React.Component<{children: any}, {e: any}> {
  state = {e: null as any};
  static getDerivedStateFromError(e: any) { return {e}; }
  componentDidCatch(e: any) { console.error('DEMO', e); say('error', {message: String(e?.message ?? e)}); }
  render() { return this.state.e ? <p style={{font: '15px system-ui', padding: 24}}>This demo stopped working. Reload it to try again.</p> : this.props.children; }
}
const root = createRoot(document.getElementById('root')!);
let shown = '', n = 0;
async function show() {
  const [slug, i = '0', theme = 'light'] = location.hash.slice(1).split('/').map(decodeURIComponent);
  document.documentElement.style.colorScheme = theme; document.documentElement.classList.toggle('dark', theme === 'dark'); setTheme(theme as any);
  if (shown === slug + i + theme) return; shown = slug + i + theme;
  const d = demos[slug]?.[+i]; const run = ++n;
  if (!d) { root.render(null); return say('missing'); }
  say('loading');
  try {
    const C = await d[1]();
    if (run !== n) return;
    if (!C) throw new Error('No component exported');
    root.render(<Guard key={run}><Wrap theme={theme as any} slug={slug}><React.Suspense fallback={null}>{React.isValidElement(C) ? C : <C />}</React.Suspense></Wrap></Guard>);
    requestAnimationFrame(() => setTimeout(() => { if (document.documentElement.dataset.state !== 'error') say('ok'); }, 60));
  } catch (e: any) { console.error('DEMO', e); say('error', {message: String(e?.message ?? e)}); }
}
addEventListener('hashchange', show);
// Links inside demos must not navigate the preview away.
document.addEventListener('click', e => { const a = (e.target as Element).closest?.('a[href]'); if (a) e.preventDefault(); }, true);
document.addEventListener('submit', e => e.preventDefault(), true);
show();
