import Link from 'next/link';
import { approach } from '@/data/approach';

const proofClass = 'link max-w-[36ch] self-start py-1 text-lg leading-snug font-semibold';

export function Approach() {
  return (
    <section id="approach" className="tone-pale scroll-mt-0 bg-(--dip-2) pb-[clamp(5rem,3rem+8vw,10rem)]" aria-labelledby="approach-title">
      <div className="wrap">
        <h2 id="approach-title" className="display heading max-w-[17ch]">How I get from a question to a product</h2>
        <ol className="mt-14">
          {approach.map(({ step, roles, body, proof, href }) => (
            <li key={step} className="grid gap-x-12 gap-y-4 border-t border-line py-9 lg:grid-cols-[1fr_1.6fr_1.4fr]">
              <div>
                <h3 className="display text-[clamp(2rem,1.4rem+1.8vw,3.25rem)]">{step}</h3>
                <p className="mt-2 text-soft">{roles}</p>
              </div>
              <p className="max-w-[46ch] text-lg leading-relaxed">{body}</p>
              {/* A plain anchor lets the smooth scroller handle jumps on this page. */}
              {href.startsWith('#') ? <a href={href} className={proofClass}>{proof}</a> : <Link href={href} className={proofClass}>{proof}</Link>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
