interface HeroProps {
  headline: string;
  subheadline: string;
  cta: string;
  ctaUrl: string;
  brandName: string;
}

export function Hero({ headline, subheadline, cta, ctaUrl, brandName }: HeroProps) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Radial gradient background glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 60% 50% at 50% 0%, color-mix(in srgb, var(--accent-color) 12%, transparent), transparent)`,
        }}
      />

      <div className="container-landing relative z-10 text-center py-24 md:py-32">
        {/* Brand badge */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 rounded-full border border-[var(--border-color)] bg-[var(--bg-secondary)] text-sm text-[var(--text-secondary)]">
          <span className="accent-text font-semibold">{brandName}</span>
          <span className="w-1 h-1 rounded-full bg-[var(--text-muted)]" />
          <span>Coming Soon</span>
        </div>

        {/* Headline */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] max-w-4xl mx-auto mb-6">
          <span className="gradient-text">{headline}</span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg md:text-xl text-[var(--text-secondary)] max-w-2xl mx-auto mb-10 leading-relaxed">
          {subheadline}
        </p>

        {/* CTA Button */}
        <a
          href={ctaUrl}
          className="inline-flex items-center gap-2 accent-bg accent-bg-hover text-white font-semibold px-8 py-4 rounded-xl text-lg transition-all duration-200 accent-glow hover:scale-[1.02] active:scale-[0.98]"
        >
          {cta}
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
          </svg>
        </a>

        {/* Subtle scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
          <svg
            className="w-6 h-6 text-[var(--text-muted)]"
            fill="none"
            stroke="currentColor"
            strokeWidth={2}
            viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </div>
      </div>
    </section>
  );
}
