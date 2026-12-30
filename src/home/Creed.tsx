import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import ScrollWords from '../components/ScrollWords';

const WORDS = [
  { text: 'DISTRACTION.', cls: 'creed__word--destroy' },
  { text: 'TRACTION.', cls: 'creed__word--traction' },
  { text: 'ACTION.', cls: 'creed__word--action' },
];

function CreedWord({ text, cls, index }: { text: string; cls: string; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.92', 'start 0.52'] });
  const opacity = useTransform(scrollYProgress, [0, 1], [0.12, 1]);
  const y = useTransform(scrollYProgress, [0, 1], [56, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.95, 1]);

  return (
    <motion.div ref={ref} className={`creed__wordwrap creed__wordwrap--${index + 1}`}>
      <motion.div
        className={`creed__word ${cls}`}
        style={reduce ? undefined : { opacity, y, scale }}
      >
        {text}
      </motion.div>
    </motion.div>
  );
}

export default function Creed() {
  return (
    <section className="creed" aria-label="The SDOES creed">
      <div className="wrap">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6 }}
          className="eyebrow creed__label"
        >
          <span className="eyebrow__dot" /> The SDOES Creed
        </motion.div>

        <div className="creed__words">
          {WORDS.map((w, i) => (
            <CreedWord key={w.text} text={w.text} cls={w.cls} index={i} />
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="creed__text"
        >
          Destroy the distraction. Gain traction on the work that matters. Take action —
          every single day, whether you feel like it or not.
        </motion.p>

        <div className="creed__dream">
          <span className="creed__dream-mark" aria-hidden="true">
            “
          </span>
          <ScrollWords
            as="p"
            className="creed__dream-text"
            dim={0.14}
            chunks={[
              { text: 'Let your' },
              { text: 'ego', className: 'creed__hl creed__hl--ego' },
              { text: 'and' },
              { text: 'obsession', className: 'creed__hl creed__hl--obs' },
              { text: 'make you achieve your' },
              { text: 'dream.', className: 'creed__hl creed__hl--dream' },
            ]}
          />
        </div>
      </div>
    </section>
  );
}
