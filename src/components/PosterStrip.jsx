import Image from 'next/image';
import { posters } from '@/data/posters';

/**
 * Two rows of small film and series posters drifting sideways in opposite
 * directions. Pauses on hover; stays still (and scrolls by hand) under
 * reduced motion. Decorative only, so the images carry empty alt text.
 */
export default function PosterStrip() {
  const half = Math.ceil(posters.length / 2);
  const rows = [posters.slice(0, half), posters.slice(half)];
  return (
    <div className="marquee" role="group" aria-label="A sample of movies and series from the on-demand library">
      <div className="marquee__head">
        <p className="marquee__title"><span className="marquee__badge">VOD</span> Fresh on demand: 200,000+ movies and series</p>
      </div>
      {rows.map((row, r) => (
        <div key={r} className={`marquee__row${r % 2 ? ' marquee__row--reverse' : ''}`}>
          <ul className="marquee__track">
            {[...row, ...row].map((src, i) => (
              <li key={`${src}-${i}`} aria-hidden={i >= row.length ? 'true' : undefined}>
                <Image src={src} alt="" width={300} height={450} sizes="104px" loading="lazy" unoptimized />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
