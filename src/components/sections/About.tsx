import { about } from '@/data/site';

export function About() {
  const words = about.statement.split(' ');
  return (
    <section id="about" className="section dip-2 tone-pale" aria-labelledby="about-title">
      <div className="wrap">
        <h2 id="about-title" className="sr-only">About me</h2>
        <p className="soak max-w-[27ch] text-[clamp(1.9rem,1rem+3.7vw,4.1rem)] leading-[1.13] font-[680] tracking-[-0.035em] [font-stretch:108%] sm:max-w-[24ch] lg:max-w-[25ch]">
          {words.map((word, index) => (
            <span key={index} style={{ '--at': index / words.length } as React.CSSProperties}>{word} </span>
          ))}
        </p>
        <div className="mt-20 grid gap-x-16 gap-y-12 md:grid-cols-2 lg:mt-28 lg:ml-[25%] lg:gap-y-16">
          {about.notes.map((note) => (
            <div key={note.title}>
              <h3 className="subheading">{note.title}</h3>
              <p className="mt-3 max-w-[48ch] text-lg leading-relaxed text-soft">{note.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
