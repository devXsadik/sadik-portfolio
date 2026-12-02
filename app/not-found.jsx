import Link from 'next/link';

export const metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <main className="grid min-h-screen place-items-center px-6">
      <div className="max-w-md text-center">
        <p className="label">Error 404</p>
        <h1 className="serif mt-4 text-6xl leading-none md:text-8xl">
          Lost the <span className="serif-em text-accent">plot.</span>
        </h1>
        <p className="mt-6 text-muted">That page doesn&apos;t exist, or it moved.</p>
        <Link href="/" className="link-u mt-8 inline-block font-medium">
          Back to the homepage
        </Link>
      </div>
    </main>
  );
}
