interface PageHeaderProps {
  kicker: string;
  title: string;
  subtitle: string;
}

export function PageHeader({ kicker, title, subtitle }: PageHeaderProps) {
  return (
    <section className="rotary-gradient relative overflow-hidden py-14 text-white sm:py-16">
      <div
        className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-rotary-gold/10 blur-3xl"
        aria-hidden="true"
      />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-rotary-gold-light">
          <span className="inline-block h-0.5 w-6 bg-rotary-gold" />
          {kicker}
        </span>
        <h1 className="mt-3 max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <p className="mt-4 max-w-2xl font-serif text-base leading-relaxed text-slate-100 sm:text-lg">
          {subtitle}
        </p>
      </div>
    </section>
  );
}
