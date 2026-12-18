const TOOLS = [
  'Figma',
  'React',
  'TypeScript',
  'Tailwind CSS',
  'Node.js',
  'PostgreSQL',
  'Adobe Creative Cloud',
  'Paystack',
];

export function ToolsStripSection() {
  const track = [...TOOLS, ...TOOLS];

  return (
    <section className="border-b border-line bg-surface overflow-hidden">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-5 flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
        <p className="text-caption uppercase tracking-widest text-fg-tertiary shrink-0">
          Industry stack taught across cohorts
        </p>

        <div
          className="relative flex-1 overflow-hidden"
          style={{
            maskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
            WebkitMaskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
          }}
        >
          <div className="flex w-max items-center gap-3 animate-marquee hover:[animation-play-state:paused]">
            {track.map((tool, i) => (
              <span
                key={`${tool}-${i}`}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-line bg-canvas text-label-sm text-fg-secondary whitespace-nowrap shadow-sm"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-fg-brand/60" />
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
