import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { ArrowUpRight, Check, Globe, Laptop, LockKeyhole, Play, RotateCcw, Smartphone } from 'lucide-react';
import ScytheArea from './ScytheArea';

const EgoStage = lazy(() => import('./EgoStage'));

const platforms = {
  desktop: { label: 'Desktop', icon: Laptop, target: 'Arcade', location: 'Desktop app', glyph: 'A' },
  browser: { label: 'Browser', icon: Globe, target: 'Social feed', location: 'Browser tab', glyph: 'S' },
  mobile: { label: 'Mobile', icon: Smartphone, target: 'Short videos', location: 'Mobile app', glyph: 'V' },
};

type Platform = keyof typeof platforms;
type DemoState = 'ready' | 'swing' | 'cut' | 'blocked';

export default function EgoDemo({ motion }: { motion: boolean }) {
  const [platform, setPlatform] = useState<Platform>('desktop');
  const [state, setState] = useState<DemoState>('ready');
  const strike = useRef<number | null>(null);
  const timers = useRef<ReturnType<typeof setTimeout>[]>([]);
  const target = platforms[platform];

  useEffect(() => {
    const pending = timers.current;
    return () => pending.forEach(clearTimeout);
  }, []);

  const selectPlatform = (next: Platform) => {
    timers.current.forEach(clearTimeout);
    timers.current.length = 0;
    strike.current = null;
    setPlatform(next);
    setState('ready');
  };

  const tryOpen = () => {
    if (state === 'swing' || state === 'cut') return;
    if (!motion) {
      setState('blocked');
      return;
    }

    strike.current = performance.now();
    setState('swing');
    timers.current.push(
      setTimeout(() => setState('cut'), 405),
      setTimeout(() => {
        setState('blocked');
        timers.current.length = 0;
      }, 990),
    );
  };

  const tileContent = <>
    <span className="ego-app-icon">{target.glyph}</span>
    <span><strong>{target.target}</strong><small>{target.location}</small></span>
    <ArrowUpRight size={16} />
  </>;

  return (
    <div className="ego-interactive">
      <div className="ego-demo-toolbar">
        <div className="site-segment" role="group" aria-label="Demo platform">
          {(Object.keys(platforms) as Platform[]).map(key => {
            const { label, icon: Icon } = platforms[key];
            return <button key={key} type="button" aria-pressed={platform === key} onClick={() => selectPlatform(key)}>
              <Icon size={16} aria-hidden="true" />{label}
            </button>;
          })}
        </div>
        <span className="demo-note">Interactive preview</span>
      </div>
      <ScytheArea className="ego-demo-art" data-platform={platform} data-state={state} motion={motion}>
        <Suspense fallback={null}><EgoStage variant="demo" strike={strike} motion={motion} /></Suspense>
        <div className="ego-demo-chrome" aria-hidden="true">
          <span className="site-diamond" /> <span>Focus rules active</span>
        </div>
        <div className="ego-target-stage">
          <div className="ego-target-frame">
            <div className="ego-target-top" aria-hidden="true"><span /><span /><span /></div>
            {state !== 'blocked' && <button type="button" className="ego-tile-stack" aria-label={`Open ${target.target}`}
              aria-disabled={state !== 'ready'} onClick={tryOpen}>
              <div className="ego-app-tile ego-app-left" aria-hidden="true">{tileContent}</div>
              <div className="ego-app-tile ego-app-right" aria-hidden="true">{tileContent}</div>
              <div className="ego-cut-line" aria-hidden="true" />
            </button>}
            {state === 'blocked' && <div className="ego-blocked">
              <LockKeyhole size={22} aria-hidden="true" />
              <strong>{target.target} blocked</strong>
              <small>Your focus block is still active.</small>
            </div>}
          </div>
        </div>
      </ScytheArea>
      <div className="ego-demo-footer">
        <span className="ego-demo-status" role="status">
          {state === 'blocked'
            ? <><Check size={16} aria-hidden="true" /> Focus block protected</>
            : <>Simulated {target.location.toLowerCase()} restriction</>}
        </span>
        <button className="site-button site-button-primary" type="button" onClick={tryOpen}
          aria-disabled={state === 'swing' || state === 'cut'}>
          {state === 'blocked'
            ? <><RotateCcw size={16} aria-hidden="true" /> Replay block</>
            : <><Play size={15} aria-hidden="true" /> Try opening {target.target}</>}
        </button>
      </div>
    </div>
  );
}
