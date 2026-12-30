import { useCallback, useEffect, useRef, useState } from 'react';
import { Swords } from 'lucide-react';
import EgoGuardian from './EgoGuardian';

export type BlockedApp = {
  name: string;
  icon: string;
  url: string;
  line: string;
};

/** The two distractions the Reaper demonstrates on. Real, official brand marks. */
export const BLOCKED_APPS: BlockedApp[] = [
  {
    name: 'Instagram',
    icon: '/brand/instagram-color.svg',
    url: 'instagram.com',
    line: 'Reels, stories & the endless feed',
  },
  {
    name: 'YouTube',
    icon: '/brand/youtube-color.svg',
    url: 'youtube.com',
    line: 'Shorts, autoplay & recommendations',
  },
];

type Props = {
  /** Alternate between the blocked apps after every strike (hero showcase). */
  cycle?: boolean;
  /** Show the built-in arena header strip. */
  head?: boolean;
  className?: string;
  onHit?: (name: string) => void;
};

const HOLD_CUT = 2500;

export default function EgoArena({ head = true, className = '', onHit }: Props) {
  const [active, setActive] = useState(0);
  const [cut, setCut] = useState<string | null>(null);
  const [replayToken, setReplayToken] = useState(0);
  const timerRef = useRef<number | null>(null);
  const activeRef = useRef(0);
  activeRef.current = active;

  const clearTimer = () => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
  };

  useEffect(() => clearTimer, []);

  /* Clicking a blocked app points the Reaper at it and replays the strike. */
  const select = (index: number) => {
    const app = BLOCKED_APPS[index];
    clearTimer();
    setActive(index);
    setCut(app.name);
    setReplayToken((n) => n + 1);
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      setCut(null);
    }, HOLD_CUT);
  };

  /* The scythe connected: hold the sliced tile. */
  const handleHit = useCallback(
    (name: string) => {
      clearTimer();
      setCut(name);
      onHit?.(name);
      timerRef.current = window.setTimeout(() => {
        timerRef.current = null;
        setCut(null);
      }, HOLD_CUT - 300);
    },
    [onHit],
  );

  const app = BLOCKED_APPS[active];

  return (
    <div className={`ego-arena ${className}`.trim()}>
      {head && (
        <div className="ego-arena__head">
          <div className="ego-arena__heading">
            <span className="ego-arena__icon">
              <Swords size={17} />
            </span>
            <div>
              <div className="ego-arena__title">
                EGO Guardian <span>Reaper</span>
              </div>
              <div className="ego-arena__sub">Two-handed scythe · live 3D · runs on your device</div>
            </div>
          </div>
          <span className="ego-arena__live">
            <span className="ego-arena__live-dot" /> Hunting {app.name}
          </span>
        </div>
      )}

      <div
        className="ego-arena__stage"
        role="button"
        tabIndex={0}
        aria-label={`Slash ${app.name} with EGO Guardian`}
        onClick={() => select(active)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            select(active);
          }
        }}
      >
        <span className="ego-arena__corner ego-arena__corner--tl">REAPER · ONLINE</span>
        <span className="ego-arena__corner ego-arena__corner--br">
          Click to slash
        </span>
        <EgoGuardian
          wide
          loop={false}
          targetName={app.name}
          iconSrc={app.icon}
          action="block"
          replayToken={replayToken}
          onHit={handleHit}
          className="ego-arena__guardian"
        />
      </div>

      <div className="ego-arena__apps" role="group" aria-label="Blocked apps — click to replay the strike">
        {BLOCKED_APPS.map((item, i) => {
          const isActive = i === active;
          const isCut = cut === item.name;
          return (
            <button
              key={item.name}
              type="button"
              onClick={() => select(i)}
              className={`app-tile ${isActive ? 'is-active' : ''} ${isCut ? 'is-cut' : ''}`}
              aria-pressed={isActive}
              aria-label={`${isActive ? 'Replay strike on' : 'Strike'} ${item.name}`}
            >
              <span className="app-tile__icon">
                <img src={item.icon} alt="" width={30} height={30} draggable={false} />
              </span>
              <span className="app-tile__copy">
                <strong>{item.name}</strong>
                <small>{item.url}</small>
              </span>
              <span className="app-tile__tag">{isCut ? 'PAUSED' : isActive ? 'TARGET' : 'PAUSED'}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
