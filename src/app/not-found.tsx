import Link from 'next/link';

export default function NotFound() {
  return (
    <main id="main" className="tone-pale grid min-h-svh content-center bg-(--dip-1) text-ink">
      <div className="wrap">
        <h1 className="display heading">There is no page here</h1>
        <p className="mt-5 max-w-[44ch] text-lg text-soft">The address may have changed. All projects are listed on the home page.</p>
        <Link href="/#projects" className="button button-solid mt-8">See the projects</Link>
      </div>
    </main>
  );
}
