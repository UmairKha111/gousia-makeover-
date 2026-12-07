import { ReactNode } from 'react';
import { Reveal } from './Reveal';

interface PageHeroProps {
  kicker: string;
  title: string;
  description: string;
  action?: ReactNode;
  bottomSlot?: ReactNode;
  surface?: 'cream' | 'blush';
}

export function PageHero({
  kicker,
  title,
  description,
  action,
  bottomSlot,
  surface = 'cream',
}: PageHeroProps) {
  const bgClass = surface === 'blush' ? 'bg-[#F3E5E3]/45' : 'bg-[#FAF7F3]';

  return (
    <section className={`border-b border-[#D8C1AA]/70 ${bgClass} py-10 sm:py-16 lg:py-20`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <Reveal className="max-w-3xl space-y-3 sm:space-y-4">
            <p className="flex items-center gap-2.5 text-[11px] font-medium tracking-[0.18em] uppercase text-[#8A6A42] sm:gap-3 sm:text-xs sm:tracking-[0.2em]">
              <span className="h-px w-6 shrink-0 bg-[#C6A477] sm:w-8" aria-hidden="true" />
              <span>{kicker}</span>
            </p>
            <h1 className="font-serif text-[2rem] leading-[1.08] font-normal tracking-tight text-[#24201E] sm:text-5xl lg:text-[3.5rem]">
              {title}
            </h1>
            <p className="max-w-2xl text-sm leading-relaxed text-[#352923]/80 sm:text-base">
              {description}
            </p>
          </Reveal>

          {action && <div className="shrink-0">{action}</div>}
        </div>

        {bottomSlot && <div className="mt-7 sm:mt-10">{bottomSlot}</div>}
      </div>
    </section>
  );
}
