import type { HTMLAttributes, PointerEvent } from 'react';

export default function ScytheArea({ motion, children, ...props }: HTMLAttributes<HTMLDivElement> & { motion: boolean }) {
  const track = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== 'mouse') return;
    const area = event.currentTarget;
    const bounds = area.getBoundingClientRect();
    area.style.setProperty('--cursor-x', `${event.clientX - bounds.left}px`);
    area.style.setProperty('--cursor-y', `${event.clientY - bounds.top}px`);
    area.dataset.pointer = 'scythe';
  };

  return <div {...props} data-scythe-motion={motion} onPointerMove={motion ? track : undefined}
    onPointerLeave={event => delete event.currentTarget.dataset.pointer}>
    {children}
    {motion && <svg aria-hidden="true" className="ego-cursor" viewBox="0 0 36 40">
      <path d="M26 9 14 39" stroke="#01130e" strokeWidth="4" />
      <path d="M26 9 14 39" stroke="#bbd9cd" strokeWidth="2" />
      <path d="M1 2Q16 -2 26 6L26 2Q36 11 28 24Q30 12 24 12L21 15Q18 6 1 2Z"
        fill="#132620" stroke="#def8f0" strokeLinejoin="round" />
      <path d="M1 2Q18 6 21 15M28 24Q30 12 24 12" fill="none" stroke="#32ffab" strokeWidth="1.8" />
      <path d="M24 6 27 10 23 12 21 8Z" fill="#afffd8" />
    </svg>}
  </div>;
}
