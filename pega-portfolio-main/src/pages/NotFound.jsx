import { Link, useLocation } from 'react-router-dom';

export default function NotFound() {
  const { pathname } = useLocation();

  return (
    <section
      aria-labelledby="not-found-heading"
      className="mx-auto max-w-xl rounded-2xl border border-[#E4E4E7] bg-[#FFFFFF] px-6 py-16 text-center sm:px-10"
    >
      <span className="inline-flex items-center rounded-full bg-[#EFECE6] px-4 py-1.5 text-xs font-medium tracking-wide text-[#27272A]">
        404 · Page Not Found
      </span>

      <h1
        id="not-found-heading"
        className="mt-5 text-3xl font-semibold tracking-tight text-[#18181B] sm:text-4xl"
      >
        We couldn&apos;t find that page.
      </h1>

      <p className="mt-4 text-sm leading-relaxed text-[#52525B] sm:text-base">
        The address{' '}
        <code className="rounded bg-[#EFECE6] px-2 py-0.5 text-xs font-medium text-[#27272A]">
          {pathname}
        </code>{' '}
        does not match any page on this portfolio. It may have been moved or typed incorrectly.
      </p>

      <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
        <Link
          to="/"
          className="inline-flex items-center gap-2 rounded-full bg-[#18181B] px-6 py-3 text-sm font-medium text-[#FFFFFF] transition-colors hover:bg-[#3F3F46] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
        >
          <span aria-hidden="true">←</span>
          <span>Back to Home</span>
        </Link>

        <Link
          to="/projects"
          className="inline-flex items-center rounded-full border border-[#E4E4E7] bg-[#FFFFFF] px-6 py-3 text-sm font-medium text-[#18181B] transition-colors hover:bg-[#EFECE6] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
        >
          Browse Projects
        </Link>
      </div>
    </section>
  );
}
