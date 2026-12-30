import { motion } from 'framer-motion';
import { Flame, Crown, Compass, Quote } from 'lucide-react';
import ScrollWords from '../components/ScrollWords';

const PILLARS = [
  {
    n: '01',
    icon: Crown,
    color: '#ff2d55',
    title: 'Your ego is fuel.',
    text: 'It is the voice that says you were meant for more than an average life. Don’t apologise for it. Don’t shrink it. Aim it at the dream — not at the noise.',
  },
  {
    n: '02',
    icon: Flame,
    color: '#ffb020',
    title: 'Obsession is the engine.',
    text: 'Every person who ever did something unforgettable was told they were too much. They kept going anyway. Obsession is not a flaw. Pointed at the right work, it is your unfair advantage.',
  },
  {
    n: '03',
    icon: Compass,
    color: '#00e5ff',
    title: 'Discipline is the vehicle.',
    text: 'Wanting it is not a plan. A schedule turns the dream into daily work, daily work turns into a habit, and the habit turns you into the person you promised you would become.',
  },
];

export default function Dream() {
  return (
    <section className="dream" aria-labelledby="dream-title">
      <div className="wrap">
        <div className="dream__head">
          <div className="eyebrow">
            <span className="eyebrow__dot" /> Why SDOES exists
          </div>
          <ScrollWords
            as="h2"
            className="dream__title"
            chunks={[
              { text: 'You didn’t come this far' },
              { text: 'to live a smaller life', className: 'grad-cyan' },
              { text: 'than the one you dreamed.' },
            ]}
          />
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.65 }}
            className="dream__lead"
          >
            SDOES was not built for people who want a tidier to-do list. It was built for people
            with a fire in their chest and a dream that refuses to go quiet — people who are done
            negotiating with their own distractions.
          </motion.p>
        </div>

        <div className="dream__grid">
          {PILLARS.map((p, i) => {
            const Icon = p.icon;
            return (
              <motion.article
                key={p.n}
                initial={{ opacity: 0, y: 34 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.65, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
                className="dream__card"
                style={{ ['--accent' as string]: p.color }}
              >
                <div className="dream__card-top">
                  <span className="dream__icon">
                    <Icon size={20} strokeWidth={1.9} />
                  </span>
                  <span className="dream__num">{p.n}</span>
                </div>
                <h3 className="dream__card-title">{p.title}</h3>
                <p className="dream__card-text">{p.text}</p>
              </motion.article>
            );
          })}
        </div>

        <div className="dream__quote">
          <span className="dream__quote-mark" aria-hidden="true">
            <Quote size={18} />
          </span>
          <ScrollWords
            as="p"
            className="dream__quote-text"
            dim={0.14}
            chunks={[
              { text: 'When your schedule starts, your' },
              { text: 'apps, websites, and files', className: 'dream__hl dream__hl--obs' },
              { text: 'are ready in' },
              { text: '1 click.', className: 'dream__hl dream__hl--dream' },
            ]}
          />
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="dream__quote-sub"
          >
            No searching. No stalling. Pure execution the second the clock starts.
          </motion.p>
        </div>
      </div>
    </section>
  );
}
