import { models, results } from '@/data/research';

const MIN = 0.4;
const MAX = 0.8;
const ticks = [0.4, 0.5, 0.6, 0.7, 0.8];
const at = (score: number) => `${((score - MIN) / (MAX - MIN)) * 100}%`;
const PHOBERT = models.length - 1;

/** A dot plot and its table in one: the strip shows distance, the columns give the numbers. */
export function ResultsTable() {
  return (
    <figure>
      <figcaption className="max-w-[60ch] text-soft">
        Macro-F1 by aspect, higher is better. The filled dot is PhoBERT and the rings are the three simpler models. The best score in each row is underlined.
      </figcaption>
      <div className="scroll-x mt-6" tabIndex={0} role="region" aria-label="Baseline results table">
        <table className="w-full min-w-[44rem] border-collapse text-left tabular-nums">
          <thead className="align-bottom text-[0.95rem]">
            <tr>
              <th scope="col" className="w-24 pb-3 font-semibold">Aspect</th>
              <th className="w-[38%] pr-8 pb-3 font-normal text-soft" aria-hidden="true">
                <span className="relative block h-5">
                  {ticks.map((tick) => (
                    <span key={tick} className="absolute -translate-x-1/2" style={{ left: at(tick) }}>{tick.toFixed(1)}</span>
                  ))}
                </span>
              </th>
              {models.map((model) => (
                <th key={model} scope="col" className="pb-3 pl-4 text-right leading-tight font-semibold">{model}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {results.map(({ label, scores }) => {
              const best = Math.max(...scores);
              return (
                <tr key={label} className="border-t border-line last:border-t-2 last:font-semibold">
                  <th scope="row" className="py-4 font-semibold">{label}</th>
                  <td className="pr-8" aria-hidden="true">
                    <span className="relative block h-6">
                      <span className="absolute inset-x-0 top-1/2 h-px bg-line" />
                      {scores.map((score, model) => (
                        <span
                          key={models[model]}
                          title={`${models[model]}: ${score.toFixed(3)}`}
                          style={{ left: at(score) }}
                          className={`absolute top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full ${
                            model === PHOBERT ? 'z-10 size-4 bg-[#e2b868] ring-2 ring-(--dip-4)' : 'size-3 border-2 border-[#b9c8e2]'
                          }`}
                        />
                      ))}
                    </span>
                  </td>
                  {scores.map((score, model) => (
                    <td key={models[model]} className="py-4 pl-4 text-right">
                      <span className={score === best ? 'font-bold underline decoration-2 underline-offset-4' : ''}>{score.toFixed(3)}</span>
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </figure>
  );
}
