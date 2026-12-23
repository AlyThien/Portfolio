import { casework } from '@/data/approach';

export function Casework() {
  return (
    <div id="casework" className="mt-28 scroll-mt-8">
      <h3 className="subheading">Analysis coursework</h3>
      <p className="mt-3 max-w-[52ch] text-lg leading-relaxed text-soft">Documents rather than code, so there is no repository to open. Ask me for them.</p>
      <div className="mt-8 grid gap-x-16 md:grid-cols-2">
        {casework.map((item) => (
          <article key={item.name} className="border-t border-line py-8">
            <h4 className="display text-[clamp(1.5rem,1.1rem+1.2vw,2.25rem)]">{item.name}</h4>
            <p className="mt-3 font-medium">{item.role}, {item.year}</p>
            <p className="mt-3 max-w-[52ch] text-lg leading-relaxed text-soft">{item.summary}</p>
            <p className="mt-4 text-lg font-semibold">Graded {item.result}</p>
          </article>
        ))}
      </div>
    </div>
  );
}
