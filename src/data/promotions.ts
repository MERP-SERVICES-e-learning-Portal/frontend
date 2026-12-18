export interface PromoCampaign {
  id: string;
  enabled: boolean;
  badge: string;
  message: string;
  ctaLabel: string;
  ctaTo: string;
}

export const ACTIVE_PROMO: PromoCampaign = {
  id: 'merp-500-early-cohort-2026',
  enabled: true,
  badge: 'MERP 500',
  message: 'Early cohort applications are open—lock in 20% tuition scholarship on design & engineering tracks.',
  ctaLabel: 'Claim Offer',
  ctaTo: '/merp500',
};
