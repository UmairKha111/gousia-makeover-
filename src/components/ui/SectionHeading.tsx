import { ReactNode } from 'react';

interface SectionHeadingProps {
  kicker?: string;
  title: string;
  description?: string;
  align?: 'left' | 'center';
  action?: ReactNode;
  light?: boolean;
}

export function SectionHeading({
  kicker,
  title,
  description,
  align = 'left',
  action,
  light = false,
}: SectionHeadingProps) {
  const isCentered = align === 'center';

  return (
    <div
      className={`flex flex-col gap-4 ${
        isCentered
          ? 'mx-auto max-w-2xl items-center text-center'
          : 'md:flex-row md:items-end md:justify-between'
      }`}
    >
      <div className={isCentered ? 'space-y-3' : 'max-w-2xl space-y-3'}>
        {kicker && (
          <p
            className={`flex items-center gap-3 text-xs font-medium tracking-[0.2em] uppercase ${
              isCentered ? 'justify-center' : ''
            } ${light ? 'text-[#C6A477]' : 'text-[#8A6A42]'}`}
          >
            <span className="inline-block h-px w-6 bg-[#C6A477]" aria-hidden="true" />
            <span>{kicker}</span>
          </p>
        )}
        <h2
          className={`font-serif text-3xl leading-[1.12] font-normal tracking-tight sm:text-4xl lg:text-[2.75rem] ${
            light ? 'text-[#FAF7F3]' : 'text-[#24201E]'
          }`}
        >
          {title}
        </h2>
        {description && (
          <p
            className={`text-sm leading-relaxed sm:text-base ${
              light ? 'text-[#E8D8CA]/85' : 'text-[#352923]/80'
            }`}
          >
            {description}
          </p>
        )}
      </div>
      {action && !isCentered && <div className="shrink-0">{action}</div>}
    </div>
  );
}
