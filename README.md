# Lê Trần Đức Thiện, portfolio

My portfolio: business analysis, product and delivery work, backed by research and code.
The page gets darker as you scroll, like cloth dipped in indigo (藍).

Built with Next.js 16, React 19, TypeScript, Tailwind CSS 4, Motion, Lenis and three.js.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000. Other scripts: `npm run build`, `npm test`, `npm run lint`, `npm run typecheck`.

## Edit it

All text lives in `src/data`:

| File | Holds |
|---|---|
| `site.ts` | Name, contact links, availability, about text |
| `approach.ts` | How I work, and analysis coursework without a repository |
| `projects.ts` | Projects and case studies |
| `research.ts` | The paper, sample comments, model results |
| `experience.ts` | Work, education, certificates |
| `skills.ts` | Skills and the projects that prove them |

Text in `[CAPITALS]` is a placeholder. It is highlighted on the page until you replace it, or hidden when `showPlaceholders` is `false`.

## Contact form

The form sends through [Resend](https://resend.com). Copy `.env.example` to `.env.local` and fill in `RESEND_API_KEY`, `CONTACT_TO` and `CONTACT_FROM`. Without them the form tells visitors it is not connected.

## Credits

`Lanyard` and `GlassSurface` come from [React Bits](https://reactbits.dev) (MIT + Commons Clause).
