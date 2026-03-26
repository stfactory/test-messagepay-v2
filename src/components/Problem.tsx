interface ProblemProps {
  title: string;
  description: string;
}

export function Problem({ title, description }: ProblemProps) {
  return (
    <section className="py-24 md:py-32">
      <div className="container-landing">
        <div className="max-w-3xl mx-auto text-center">
          {/* Section label */}
          <div className="inline-flex items-center gap-2 px-3 py-1 mb-6 rounded-full border border-red-500/20 bg-red-500/5 text-sm text-red-400">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
            </svg>
            <span>The Problem</span>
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

        {/* Decorative divider */}
        <div className="mt-16 flex items-center justify-center gap-2">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-[var(--border-color)]" />
          <div className="w-2 h-2 rounded-full bg-[var(--border-color)]" />
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-[var(--border-color)]" />
        </div>
      </div>
    </section>
  );
}
