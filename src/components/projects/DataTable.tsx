import type { Project } from '@/data/projects';

export function DataTable({ title, note, head, rows }: NonNullable<Project['table']>) {
  return (
    <section>
      <h2 className="subheading">{title}</h2>
      <p className="mt-4 text-soft">{note}</p>
      <div className="scroll-x mt-6" tabIndex={0} role="region" aria-label={title}>
        <table className="w-full border-collapse text-left text-sm leading-snug sm:text-base tabular-nums">
          <thead>
            <tr>{head.map((label) => <th key={label} scope="col" className="pr-3 sm:pr-5 pb-3 font-semibold">{label}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map(([first, ...rest]) => (
              <tr key={first} className="border-t border-line align-top">
                <th scope="row" className="py-3 pr-3 sm:pr-5 font-semibold">{first}</th>
                {rest.map((cell, index) => <td key={index} className="py-3 pr-3 sm:pr-5 text-soft">{cell}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
