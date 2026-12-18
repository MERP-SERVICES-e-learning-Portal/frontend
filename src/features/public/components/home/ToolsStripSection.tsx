import {
  Braces,
  CreditCard,
  Database,
  Figma,
  Layers,
  Palette,
  Server,
  Sparkles,
} from 'lucide-react';

const STACK_ITEMS = [
  { name: 'Figma', role: 'Design Systems', icon: Figma },
  { name: 'React', role: 'UI Architecture', icon: Layers },
  { name: 'TypeScript', role: 'Type Safety', icon: Braces },
  { name: 'Tailwind CSS', role: 'Token Styling', icon: Sparkles },
  { name: 'Node.js', role: 'Backend APIs', icon: Server },
  { name: 'PostgreSQL', role: 'Data Modeling', icon: Database },
  { name: 'Adobe CC', role: 'Brand & Motion', icon: Palette },
  { name: 'Paystack', role: 'Commerce', icon: CreditCard },
];

export function ToolsStripSection() {
  const repeated = [...STACK_ITEMS, ...STACK_ITEMS, ...STACK_ITEMS];

  return (
    <section className="border-b border-line bg-surface/70 overflow-hidden">
      <div
        className="merp-marquee-wrap py-5 overflow-hidden"
        style={{
          maskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 8%, black 92%, transparent)',
        }}
      >
        <div className="merp-marquee-track items-center gap-4">
          {repeated.map((item, i) => {
            const Icon = item.icon;
            return (
              <div
                key={`${item.name}-${i}`}
                className="group flex items-center gap-3.5 px-5 py-2.5 rounded-xl border border-line bg-canvas shadow-sm hover:border-line-strong transition-colors whitespace-nowrap"
              >
                <div className="w-8 h-8 rounded-lg bg-brand-subtle text-fg-brand flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="leading-tight">
                  <p className="font-display font-semibold text-label-md text-fg">{item.name}</p>
                  <p className="text-[11px] text-fg-tertiary">{item.role}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
