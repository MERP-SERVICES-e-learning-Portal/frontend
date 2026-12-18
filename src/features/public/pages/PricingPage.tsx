import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Building2, CheckCircle2, Crown, Sparkles } from 'lucide-react';
import { Badge, Button, Card, PageHeader, TextInput, useToast } from '@/components/ui';
import { commerceApi } from '@/lib/api';
import { formatNGN } from '@/lib/format';
import { getLmsUrl } from '@/lib/lmsUrl';

export default function PricingPage() {
  const toast = useToast();
  const [companyName, setCompanyName] = useState('');
  const [seatCount, setSeatCount] = useState(10);
  const [busyPlan, setBusyPlan] = useState<string | null>(null);

  const { data: catalog } = useQuery({
    queryKey: ['pricing-catalog'],
    queryFn: () => commerceApi.getPlans(),
  });

  const handlePlanCheckout = (planType: 'MONTHLY_ALL_ACCESS' | 'ANNUAL_ALL_ACCESS' | 'MERP_500_COHORT') => {
    setBusyPlan(planType);
    window.location.assign(getLmsUrl(`/?plan=${encodeURIComponent(planType)}`));
  };

  const handleTeamCheckout = () => {
    if (!companyName.trim()) {
      toast('Enter your company name.', 'danger');
      return;
    }
    setBusyPlan('TEAM');
    window.location.assign(
      getLmsUrl(`/?plan=TEAM&company=${encodeURIComponent(companyName.trim())}&seats=${seatCount}`),
    );
  };

  const plans = catalog?.plans ?? [
    { planType: 'MONTHLY_ALL_ACCESS', label: 'All-Access Monthly Pass', ngnKobo: 25_000_00, usdCents: 29_00, durationDays: 30 },
    { planType: 'ANNUAL_ALL_ACCESS', label: 'All-Access Annual Pass', ngnKobo: 240_000_00, usdCents: 279_00, durationDays: 365 },
    { planType: 'MERP_500_COHORT', label: 'MERP 500 Intensive Cohort', ngnKobo: 350_000_00, usdCents: 399_00, durationDays: 90 },
  ];

  const seatUnitNgn = (catalog?.b2bSeatPricing?.ngnKobo ?? 20_000_00) / 100;

  return (
    <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-12 space-y-12">
      <PageHeader
        eyebrow="Tuition & Plans"
        title="Invest in Production-Grade Mastery"
        description="Choose an All-Access Pass for every track, apply for the MERP 500 Intensive Cohort, or license seats for your engineering & product team."
      />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {plans.map((plan) => {
          const isAnnual = plan.planType === 'ANNUAL_ALL_ACCESS';
          const isCohort = plan.planType === 'MERP_500_COHORT';
          return (
            <Card key={plan.planType} className="p-6 flex flex-col justify-between space-y-6 border-line">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <Badge tone={isAnnual ? 'brand' : isCohort ? 'warning' : 'neutral'}>
                    {isAnnual ? 'Best Value' : isCohort ? 'Cohort' : 'Flexible'}
                  </Badge>
                  {isAnnual ? <Crown className="w-5 h-5 text-fg-brand" /> : <Sparkles className="w-5 h-5 text-fg-tertiary" />}
                </div>
                <h2 className="text-h2 text-fg">{plan.label}</h2>
                <p className="text-display-md font-bold text-fg tabular">
                  {formatNGN(plan.ngnKobo / 100)}
                  <span className="text-caption font-normal text-fg-secondary">
                    {' '}
                    / {plan.durationDays} days
                  </span>
                </p>
                <ul className="space-y-2 pt-2 text-body-sm text-fg-secondary">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-fg-success shrink-0" />
                    Full access to all published tracks & assessments
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-fg-success shrink-0" />
                    AI Lesson Tutor & verified SHA-256 certificates
                  </li>
                </ul>
              </div>
              <Button
                variant={isAnnual ? 'primary' : 'secondary'}
                loading={busyPlan === plan.planType}
                onClick={() =>
                  void handlePlanCheckout(
                    plan.planType as 'MONTHLY_ALL_ACCESS' | 'ANNUAL_ALL_ACCESS' | 'MERP_500_COHORT',
                  )
                }
              >
                {isCohort ? 'Reserve Cohort Seat' : 'Subscribe Now'}
              </Button>
            </Card>
          );
        })}
      </div>

      <Card className="p-8 border-line bg-surface space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-2 text-caption font-semibold text-fg-brand">
              <Building2 className="w-4 h-4" />
              B2B Team & Corporate Licensing
            </div>
            <h2 className="text-h2 text-fg">Train 5 to 500 Engineers & Designers</h2>
            <p className="text-body-md text-fg-secondary">
              {formatNGN(seatUnitNgn)} per seat · Instant seat invites and team completion tracking.
            </p>
          </div>
          <div className="text-right">
            <p className="text-caption text-fg-secondary">Estimated Total</p>
            <p className="text-h1 font-bold text-fg tabular">{formatNGN(seatUnitNgn * seatCount)}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
          <TextInput
            label="Company Name"
            placeholder="e.g. Paystack Engineering"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
          />
          <TextInput
            label="Number of Seats (5–500)"
            type="number"
            min={5}
            max={500}
            value={String(seatCount)}
            onChange={(e) => setSeatCount(Math.max(5, Math.min(500, Number(e.target.value) || 5)))}
          />
          <Button variant="primary" loading={busyPlan === 'TEAM'} onClick={() => void handleTeamCheckout()}>
            Buy {seatCount} Team Seats
          </Button>
        </div>
      </Card>
    </div>
  );
}
