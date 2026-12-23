import Image from 'next/image';
import type { Visual } from '@/data/projects';

type Tone = 'positive' | 'negative' | 'neutral';
const underline: Record<Tone, string> = {
  positive: 'decoration-positive',
  negative: 'decoration-negative',
  neutral: 'decoration-neutral-mark decoration-dashed',
};

const annotated: { text: string; tag?: string; tone?: Tone }[] = [
  { text: 'phim có ' },
  { text: 'hình ảnh đẹp', tag: 'Visual, positive', tone: 'positive' },
  { text: ', ' },
  { text: 'âm nhạc hay', tag: 'Music, positive', tone: 'positive' },
  { text: ', ' },
  { text: 'nhịp phim hơi có vấn đề', tag: 'Plot, neutral', tone: 'neutral' },
  { text: ' nhưng vẫn tạm ổn. ' },
  { text: 'đáng bỏ tiền ra rạp xem', tag: 'Overall, positive', tone: 'positive' },
  { text: '.' },
];

/** One real comment from the dataset. Labels belong to the whole comment, the underlines only show what they refer to. */
function Annotation() {
  return (
    <div className="flex h-full flex-col justify-center bg-[#122a57] p-[7cqw] text-[#eef4fa]">
      <p lang="vi" className="text-[clamp(1.05rem,4.7cqw,2.6rem)] leading-[2.35] font-semibold tracking-[-0.02em]">
        {annotated.map(({ text, tag, tone }, index) =>
          tag && tone ? (
            <span key={index} className="relative inline-block">
              <span className={`underline decoration-[0.14em] underline-offset-[0.28em] ${underline[tone]}`}>{text}</span>
              <span lang="en" className="absolute top-[74%] left-0 text-[max(0.68rem,0.4em)] font-medium tracking-normal whitespace-nowrap text-[#b9c8e2]">
                {tag}
              </span>
            </span>
          ) : (
            text
          ),
        )}
      </p>
    </div>
  );
}

const cells = [
  { actual: 'Normal page', predicted: 'called normal', count: 69, shade: '#3f6fb8', ink: '#ffffff' },
  { actual: 'Normal page', predicted: 'called defaced', count: 5, shade: '#1a3566', ink: '#eef4fa' },
  { actual: 'Defaced page', predicted: 'called normal', count: 14, shade: '#234680', ink: '#eef4fa' },
  { actual: 'Defaced page', predicted: 'called defaced', count: 102, shade: '#bcd5f2', ink: '#0e1b3d' },
];

function Matrix() {
  return (
    <div className="flex h-full flex-col gap-[2.4cqw] bg-[#122a57] p-[5cqw] text-[#eef4fa]">
      <p className="text-[clamp(1rem,3.6cqw,1.7rem)] leading-tight font-semibold">171 of 190 screenshots classified correctly</p>
      <ul className="grid flex-1 grid-cols-2 grid-rows-2 gap-0.5 overflow-hidden rounded-lg">
        {cells.map((cell) => (
          <li key={cell.actual + cell.predicted} style={{ background: cell.shade, color: cell.ink }} className="flex flex-col justify-between p-[3cqw]">
            <span className="display text-[clamp(1.6rem,8.5cqw,4.5rem)]">{cell.count}</span>
            <span className="text-[clamp(0.72rem,2.3cqw,1rem)] leading-tight">{cell.actual}, {cell.predicted}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const wishes = [
  { label: 'Save past readings', count: 53 },
  { label: 'Get further advice', count: 52 },
  { label: 'Book on the site', count: 47 },
  { label: 'Readings by topic', count: 42 },
  { label: 'Reminders', count: 32 },
];
const ANSWERS = 80;

function Survey() {
  return (
    <div className="flex h-full flex-col gap-[2cqw] bg-[#122a57] p-[5cqw] text-[#eef4fa]">
      <p className="text-[clamp(1rem,3.6cqw,1.7rem)] leading-tight font-semibold">What {ANSWERS} people asked for</p>
      <ul className="grid flex-1 content-around">
        {wishes.map(({ label, count }) => (
          <li key={label} className="grid grid-cols-[34%_1fr] items-center gap-[2cqw] text-[clamp(0.75rem,2.6cqw,1.25rem)] leading-tight">
            <span>{label}</span>
            <span className="flex items-center gap-[1.5cqw] font-semibold tabular-nums">
              <span className="h-[clamp(0.7rem,4cqw,2.2rem)] rounded-r bg-[#e2b868]" style={{ width: `${(count / ANSWERS) * 100}%` }} />
              {count}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ProjectVisual({ visual, sizes, priority = false, isWide = false }: { visual: Visual; sizes: string; priority?: boolean; isWide?: boolean }) {
  return (
    <div className={`@container relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-[#122a57] ${isWide && visual.kind !== 'image' ? 'lg:aspect-[21/9]' : ''}`}>
      {visual.kind === 'image' && (
        <Image src={visual.image.src} alt={visual.image.alt} fill sizes={sizes} priority={priority} className="drift object-cover object-top" />
      )}
      {visual.kind === 'annotation' && <Annotation />}
      {visual.kind === 'matrix' && <Matrix />}
      {visual.kind === 'survey' && <Survey />}
    </div>
  );
}
