import type { ElementType } from 'react';

export type WordChunk = { text: string; className?: string };

type Props = {
  /** Text chunks (keeping inline accents such as `.grad-cyan` intact). */
  chunks: WordChunk[];
  as?: ElementType;
  className?: string;
  /** Kept optional for call-site compatibility (highlighting disabled). */
  dim?: number;
};

/**
 * Clean, crisp headline without scroll letter-dimming or blur highlighting.
 */
export default function ScrollWords({ chunks, as: Tag = 'h2', className = '' }: Props) {
  return (
    <Tag className={`scroll-words ${className}`.trim()}>
      {chunks.map((chunk, ci) => (
        <span key={ci} className={chunk.className}>
          {ci > 0 ? ' ' : ''}
          {chunk.text}
        </span>
      ))}
    </Tag>
  );
}
