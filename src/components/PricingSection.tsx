'use client';

import React from 'react';
import { Check } from 'lucide-react';

interface PricingSectionProps {
  onSelectPlan: () => void;
  onOpenConsole: () => void;
}

interface PricingTier {
  id: string;
  name: string;
  subtitle: string;
  ctaLabel: string;
  highlighted?: boolean;
  features: string[];
}

const PRICING_TIERS: PricingTier[] = [
  {
    id: 'school',
    name: 'School',
    subtitle: 'For K–12 schools & coaching centres',
    ctaLabel: 'Get started free',
    features: [
      'GPS-verified classroom attendance',
      'Fee ledgers & payment receipts',
      'Exam grades & digital report cards',
      'Parent portal for multiple children',
      'Isolated institution workspace',
    ],
  },
  {
    id: 'college',
    name: 'College & Institute',
    subtitle: 'For colleges & growing academies',
    ctaLabel: 'Register free workspace',
    highlighted: true,
    features: [
      'Everything in School',
      'All 6 role-based campus portals',
      'AI attendance & fee risk alerts',
      'Multi-department batch scheduling',
      'Guided onboarding walkthrough',
    ],
  },
  {
    id: 'network',
    name: 'Multi-Campus',
    subtitle: 'For education groups & universities',
    ctaLabel: 'Explore live console',
    features: [
      'Everything in College & Institute',
      'Multiple campuses & branches',
      'Strict per-institution isolation',
      'Unified leadership overview',
      'Priority rollout assistance',
    ],
  },
];

export const PricingSection: React.FC<PricingSectionProps> = ({
  onSelectPlan,
  onOpenConsole,
}) => {
  return (
    <section
      id="pricing"
      aria-labelledby="pricing-heading"
      className="relative bg-[#F2ECE3] dark:bg-[#1C1720] bg-band-hatch border-y border-[#E1D8CC] dark:border-[#2F2635] py-16 sm:py-24 px-4 sm:px-6"
    >
      <div className="max-w-6xl mx-auto">
        {/* Centered traditional pricing header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2.5">
          <p className="text-[12px] font-semibold tracking-[0.06em] uppercase text-[#7C6024] dark:text-[#D8BC7A]">
            Pricing
          </p>
          <h2
            id="pricing-heading"
            className="text-[30px] sm:text-[36px] font-bold tracking-[-0.025em] leading-[1.15] text-[#1C1720] dark:text-[#F5F0E8] [text-wrap:balance]"
          >
            Free to use right now
          </h2>
          <p className="text-[15px] sm:text-[16px] leading-relaxed text-[#504656] dark:text-[#B9AEB9]">
            Every EduCore AI module and role portal is currently free for
            schools, colleges, and coaching centres—with no credit card needed.
          </p>
        </div>

        {/* Traditional 3-column pricing grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {PRICING_TIERS.map((tier) => {
            const isHighlighted = Boolean(tier.highlighted);
            return (
              <div
                key={tier.id}
                className={`relative rounded-2xl p-7 sm:p-8 flex flex-col justify-between transition-shadow duration-150 ${
                  isHighlighted
                    ? 'bg-white dark:bg-[#271F2C] border-2 border-[#5B2A55] dark:border-[#D8BC7A] shadow-[0_18px_40px_-18px_rgba(91,42,85,0.22)] dark:shadow-[0_20px_44px_-18px_rgba(0,0,0,0.55)]'
                    : 'bg-white/95 dark:bg-[#221C26] border border-[#E4DDD2] dark:border-[#372D3C] shadow-[0_2px_12px_-4px_rgba(28,23,32,0.05)]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 min-h-[20px]">
                    <h3 className="text-[19px] font-bold tracking-tight text-[#1C1720] dark:text-[#F5F0E8]">
                      {tier.name}
                    </h3>
                    {isHighlighted && (
                      <span className="text-[11.5px] font-semibold text-[#5B2A55] dark:text-[#D8BC7A] whitespace-nowrap shrink-0">
                        Recommended
                      </span>
                    )}
                  </div>

                  <p className="mt-1 text-[13.5px] text-[#6B6170] dark:text-[#AC9FB0]">
                    {tier.subtitle}
                  </p>

                  {/* Price row */}
                  <div className="mt-6 pb-6 border-b border-[#EFE9E0] dark:border-[#372D3C]">
                    <div className="flex items-baseline gap-2">
                      <span className="text-[40px] sm:text-[44px] font-bold tracking-[-0.03em] leading-none tabular-nums text-[#1C1720] dark:text-[#F5F0E8]">
                        ₹0
                      </span>
                      <span className="text-[14px] font-medium text-[#6B6170] dark:text-[#AC9FB0]">
                        / month
                      </span>
                    </div>
                    <p className="mt-2 text-[12.5px] font-semibold text-[#7C6024] dark:text-[#D8BC7A]">
                      Free for now · Full access included
                    </p>
                  </div>

                  {/* Feature checklist */}
                  <ul className="mt-6 space-y-3.5">
                    {tier.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-3 text-[14px] leading-snug text-[#504656] dark:text-[#D4C9D6]"
                      >
                        <Check className="w-4 h-4 text-[#5B2A55] dark:text-[#D8BC7A] mt-0.5 shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tier Action CTA */}
                <button
                  type="button"
                  onClick={tier.id === 'network' ? onOpenConsole : onSelectPlan}
                  className={`mt-8 w-full py-3 px-5 rounded-md text-[14px] font-semibold transition-all duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 active:translate-y-0 cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2A55] dark:focus-visible:ring-[#D8BC7A] focus-visible:ring-offset-2 ${
                    isHighlighted
                      ? 'bg-[#5B2A55] hover:bg-[#461E41] dark:bg-[#7A3B71] dark:hover:bg-[#642E5D] text-[#FAF8F5] shadow-[0_10px_22px_-10px_rgba(91,42,85,0.5)]'
                      : 'bg-[#F6F2EC] hover:bg-[#EFE7DE] dark:bg-[#2E2231] dark:hover:bg-[#3A2B3E] border border-[#D6CEC2] dark:border-[#4A3E50] text-[#1C1720] dark:text-[#F5F0E8]'
                  }`}
                >
                  {tier.ctaLabel}
                </button>
              </div>
            );
          })}
        </div>

        <p className="mt-8 text-center text-[13px] text-[#6B6170] dark:text-[#AC9FB0]">
          No credit card required · No hidden setup fees · Open to institutions
          of any size
        </p>
      </div>
    </section>
  );
};
