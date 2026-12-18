import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles, X } from 'lucide-react';
import { ACTIVE_PROMO } from '@/data/promotions';

export function PromoBanner({
  visible,
  onDismiss,
}: {
  visible: boolean;
  onDismiss: () => void;
}) {
  if (!ACTIVE_PROMO.enabled || !visible) return null;

  return (
    <div className="bg-[#24101F] text-white border-b border-white/10">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 min-h-10 py-2 flex items-center justify-between gap-3 text-caption sm:text-label-sm">
        <div className="flex items-center gap-2.5 min-w-0 flex-1">
          <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#DCC921] text-[#211B29] text-[11px] font-bold uppercase tracking-wider shrink-0">
            <Sparkles className="w-3 h-3" />
            {ACTIVE_PROMO.badge}
          </span>
          <p className="truncate text-white/90">{ACTIVE_PROMO.message}</p>
          <Link
            to={ACTIVE_PROMO.ctaTo}
            className="hidden sm:inline-flex items-center gap-1 text-[#FFCCF4] font-semibold hover:underline shrink-0"
          >
            <span>{ACTIVE_PROMO.ctaLabel}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Link
            to={ACTIVE_PROMO.ctaTo}
            className="sm:hidden inline-flex items-center gap-1 text-[#FFCCF4] font-semibold hover:underline"
          >
            <span>{ACTIVE_PROMO.ctaLabel}</span>
          </Link>
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss promotion banner"
            className="p-1 rounded-md text-white/60 hover:text-white hover:bg-white/10 transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
