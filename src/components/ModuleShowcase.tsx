'use client';

import React from 'react';
import {
  ArrowRight,
  FileCheck2,
  LayoutGrid,
  MapPin,
  ReceiptText,
  Sparkles,
  Users,
} from 'lucide-react';
import { MODULES, ModuleId } from '@/data/landingData';

interface ModuleShowcaseProps {
  onSelectModule: (id: ModuleId) => void;
  onLaunchErp: (id: ModuleId) => void;
}

const MODULE_ICONS: Record<ModuleId, React.ComponentType<{ className?: string }>> = {
  attendance: MapPin,
  'fee-billing': ReceiptText,
  'exam-results': FileCheck2,
  'role-portals': LayoutGrid,
  'parent-portal': Users,
  'ai-insights': Sparkles,
};

export const ModuleShowcase: React.FC<ModuleShowcaseProps> = ({
  onSelectModule,
  onLaunchErp,
}) => {
  const handleCardClick = (id: ModuleId) => {
    onSelectModule(id);
    onLaunchErp(id);
  };

  return (
    <section
      id="modules"
      aria-labelledby="modules-heading"
      className="relative py-16 sm:py-24 px-4 sm:px-6 bg-[#FAF8F5] dark:bg-[#141016] bg-section-paper overflow-x-clip"
    >
      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Section Header Row */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <h2
              id="modules-heading"
              className="text-[28px] sm:text-[34px] font-bold tracking-[-0.025em] leading-[1.15] text-[#1C1720] dark:text-[#F5F0E8] [text-wrap:balance]"
            >
              Built for every part of your institution
            </h2>
            <p className="mt-2 text-[15px] text-[#504656] dark:text-[#AC9FB0]">
              Six connected modules across isolated role-based portals.
            </p>
          </div>

          <a
            href="#how-it-works"
            className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#5B2A55] hover:text-[#461E41] dark:text-[#D8BC7A] dark:hover:text-[#EAD39C] whitespace-nowrap shrink-0 transition-colors"
          >
            <span>See how it works</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        {/* 3x2 Interactive Module Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {MODULES.map((mod) => {
            const Icon = MODULE_ICONS[mod.id];
            return (
              <button
                key={mod.id}
                type="button"
                onClick={() => handleCardClick(mod.id)}
                className="group text-left rounded-xl bg-white/95 dark:bg-[#221C26]/95 border border-[#E4DDD2] dark:border-[#372D3C] p-6 flex flex-col justify-between gap-5 shadow-[0_2px_12px_-4px_rgba(28,23,32,0.05)] hover:-translate-y-0.5 hover:border-[#5B2A55]/45 dark:hover:border-[#D8BC7A]/45 hover:shadow-[0_16px_30px_-14px_rgba(91,42,85,0.18)] transition-all duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2A55] dark:focus-visible:ring-[#D8BC7A]"
              >
                <div className="space-y-4">
                  <div className="w-10 h-10 rounded-lg bg-[#F3EBF2] dark:bg-[#2E2231] text-[#5B2A55] dark:text-[#E2B4DC] border border-[#E6D5E4] dark:border-[#493448] flex items-center justify-center group-hover:bg-[#5B2A55] group-hover:text-[#FAF8F5] group-hover:border-[#5B2A55] dark:group-hover:bg-[#7A3B71] dark:group-hover:text-[#FAF8F5] dark:group-hover:border-[#7A3B71] transition-colors duration-150">
                    <Icon className="w-5 h-5" />
                  </div>

                  <div>
                    <h3 className="text-[17px] font-bold tracking-tight text-[#1C1720] dark:text-[#F5F0E8]">
                      {mod.label}
                    </h3>
                    <p className="mt-1.5 text-[14px] leading-relaxed text-[#504656] dark:text-[#B9AEB9]">
                      {mod.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="w-full px-3.5 py-2.5 rounded-lg bg-[#F6F2EC] dark:bg-[#2A222E] border border-[#E7E0D5] dark:border-[#3D3143] flex items-center justify-between gap-2">
                  <span className="font-mono text-[12px] font-semibold tabular-nums text-[#5B2A55] dark:text-[#D8BC7A] truncate">
                    {mod.metricStrip}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#5B2A55] dark:text-[#D8BC7A] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-150 shrink-0" />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
