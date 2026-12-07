import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import { usePageMeta } from '../hooks/usePageMeta';

export function NotFoundPage() {
  usePageMeta({
    title: 'Page Not Found | Gousia Makeovers',
    description:
      'The page you are looking for could not be found. Return to Gousia Makeovers’ portfolio and booking pages.',
  });

  return (
    <section className="flex min-h-[70vh] items-center justify-center bg-[#FAF7F3] px-4 py-14 sm:px-6 sm:py-20">
      <div className="max-w-xl border border-[#D8C1AA] bg-[#FFFFFF] p-6 text-center sm:p-14">
        <p className="text-xs font-medium tracking-[0.22em] uppercase text-[#8A6A42]">
          404 · Page Not Found
        </p>
        <h1 className="mt-4 font-serif text-3xl font-normal text-[#24201E] sm:text-5xl">
          This Page Could Not Be Found
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[#352923]/80 sm:text-base">
          The page you requested may have moved or is no longer available. Explore
          Gousia Makeovers’ services, portfolio, or return to the homepage.
        </p>

        <div className="mt-7 grid grid-cols-2 gap-2.5 sm:mt-8 sm:flex sm:flex-row sm:items-center sm:justify-center sm:gap-3">
          <Link
            to="/"
            className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#352923] px-3 py-3 text-[11px] font-medium tracking-[0.11em] uppercase text-[#FAF7F3] whitespace-nowrap transition-colors hover:bg-[#24201E] sm:px-6 sm:py-3.5 sm:text-xs sm:tracking-[0.15em]"
          >
            <ArrowLeft className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>Back Home</span>
          </Link>
          <Link
            to="/portfolio"
            className="inline-flex min-h-[48px] items-center justify-center border border-[#352923]/35 px-3 py-3 text-[11px] font-medium tracking-[0.11em] uppercase text-[#24201E] whitespace-nowrap transition-colors hover:border-[#352923] sm:px-6 sm:py-3.5 sm:text-xs sm:tracking-[0.15em]"
          >
            <span>Portfolio</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
