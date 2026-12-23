// @ts-nocheck
import {Meter} from 'vanilla-starter/Meter';import {ProgressBar} from 'vanilla-starter/ProgressBar';import {Separator} from 'vanilla-starter/Separator';
export const MeterDemo=()=><Meter label="Storage space" value={80}/>;
export const ProgressBarDemo=()=><ProgressBar label="Loading…" value={80}/>;
export const ProgressBarBusy=()=><ProgressBar label="Loading…" isIndeterminate/>;
export const SeparatorDemo=()=><div style={{width:320}}><p>Content above</p><Separator/><p>Content below</p></div>;
