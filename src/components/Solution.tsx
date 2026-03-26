interface SolutionProps {
  title: string;
  description: string;
}

export function Solution({ title, description }: SolutionProps) {
  return (
    <section className="py-24 md:py-32 relative">
      {/* Subtle accent glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `radial-gradient(ellipse 50% 40% at 50% 50%, color-mix(in srgb, var(--accent-color) 6%, transparent), transparent)`,
        }}
      />

      <div className="container-landing relative z-10">
        <div className="max-w-3xl mx-auto text-center">
          {/* Section label */}
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full border border-emerald-500/20 bg-emerald-500/5 text-sm text-emerald-400">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z" />
            </svg>
            <span>The Solution</span>
          </div>

          {/* Title */}
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-6">
            {title}
          </h2>

          {/* Description */}
          <p className="text-lg md:text-xl text-[var(--text-secondary)] leading-relaxed">
            {description}
          </p>
        </div>
      </div>
    </section>
  );
}
