'use client';

import React, { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  ChevronRight,
  Moon,
  Sun,
} from 'lucide-react';
import {
  FAQ_ITEMS,
  HOW_IT_WORKS_STEPS,
  INSTITUTION_TYPES,
  ModuleId,
} from '@/data/landingData';
import { Navbar } from '@/components/Navbar';
import { HeroMascot } from '@/components/HeroMascot';
import { ModuleShowcase } from '@/components/ModuleShowcase';
import { PricingSection } from '@/components/PricingSection';
import { ErpPreviewModal } from '@/components/ErpPreviewModal';

export function EduCoreLanding() {
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [activeModule, setActiveModule] = useState<ModuleId>('attendance');
  const [openFaqId, setOpenFaqId] = useState<string | null>('free');
  const [erpOpen, setErpOpen] = useState<boolean>(false);
  const [erpInitialModule, setErpInitialModule] = useState<ModuleId>('attendance');

  const [institutionName, setInstitutionName] = useState<string>('');
  const [institutionType, setInstitutionType] = useState<string>(
    INSTITUTION_TYPES[0]
  );
  const [adminEmail, setAdminEmail] = useState<string>('');
  const [formError, setFormError] = useState<string>('');
  const [submittedWorkspace, setSubmittedWorkspace] = useState<{
    name: string;
    type: string;
    email: string;
  } | null>(null);

  const nameInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  const openErpConsole = (moduleId: ModuleId = activeModule) => {
    setErpInitialModule(moduleId);
    setErpOpen(true);
  };

  const scrollToRegister = () => {
    const el = document.getElementById('register');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      window.setTimeout(() => {
        nameInputRef.current?.focus();
      }, 400);
    }
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = institutionName.trim();
    const trimmedEmail = adminEmail.trim();

    if (!trimmedName) {
      setFormError('Please enter your institution name.');
      nameInputRef.current?.focus();
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setFormError('Please enter a valid admin email address.');
      return;
    }

    setFormError('');
    setSubmittedWorkspace({
      name: trimmedName,
      type: institutionType,
      email: trimmedEmail,
    });
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#FAF8F5] text-[#1C1720] dark:bg-[#141016] dark:text-[#F5F0E8] transition-colors duration-200">
      <Navbar
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode((prev) => !prev)}
        onOpenErp={openErpConsole}
        onScrollToRegister={scrollToRegister}
      />

      <main id="top">
        {/* Hero Split Section with Layered Editorial Background */}
        <section className="relative bg-[#FAF8F5] dark:bg-[#141016] pt-12 pb-16 sm:pt-16 sm:pb-24 px-4 sm:px-6 overflow-x-clip">
          {/* Layered architectural dot grid faded smoothly toward edges */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-hero-dotgrid [mask-image:radial-gradient(ellipse_78%_78%_at_50%_45%,#000_45%,transparent_100%)]"
          />

          {/* Soft atmospheric plum & antique brass illumination */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_60%_at_76%_42%,rgba(91,42,85,0.08)_0%,rgba(150,118,50,0.05)_42%,transparent_72%),radial-gradient(ellipse_45%_50%_at_12%_18%,rgba(150,118,50,0.06)_0%,transparent_70%)] dark:bg-[radial-gradient(ellipse_55%_60%_at_76%_42%,rgba(122,59,113,0.22)_0%,rgba(216,188,122,0.08)_44%,transparent_72%),radial-gradient(ellipse_45%_50%_at_12%_18%,rgba(216,188,122,0.09)_0%,transparent_70%)]"
          />

          {/* Fine horizontal hairline framing top-left editorial geometry */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-[linear-gradient(90deg,transparent_0%,rgba(150,118,50,0.32)_25%,rgba(91,42,85,0.28)_50%,rgba(150,118,50,0.32)_75%,transparent_100%)] dark:bg-[linear-gradient(90deg,transparent_0%,rgba(216,188,122,0.26)_25%,rgba(226,180,220,0.2)_50%,rgba(216,188,122,0.26)_75%,transparent_100%)]"
          />

          <div className="relative z-10 max-w-6xl mx-auto grid grid-cols-1 sm:grid-cols-12 gap-8 md:gap-10 lg:gap-8 items-center">
            {/* Left Copy Column */}
            <div className="sm:col-span-6 space-y-5 sm:space-y-6">
              <h1 className="text-[38px] sm:text-[34px] md:text-[42px] lg:text-[54px] xl:text-[58px] font-bold tracking-[-0.03em] leading-[1.06] text-[#1C1720] dark:text-[#F5F0E8] [text-wrap:balance]">
                Run your school or college{' '}
                <span className="font-serif italic font-medium text-[#5B2A55] dark:text-[#E2B4DC]">
                  without
                </span>{' '}
                the chaos.
              </h1>

              <p className="text-[15px] md:text-[16px] lg:text-[17px] leading-relaxed text-[#504656] dark:text-[#C4B8C7] max-w-xl">
                GPS-verified attendance, fee management, exam results, and AI
                alerts across six role-based portals.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => openErpConsole(activeModule)}
                  className="inline-flex items-center justify-center px-5 lg:px-6 py-2.5 lg:py-3 rounded-md bg-[#5B2A55] hover:bg-[#461E41] dark:bg-[#7A3B71] dark:hover:bg-[#642E5D] text-[#FAF8F5] text-[13.5px] lg:text-[14px] font-semibold shadow-[0_10px_22px_-10px_rgba(91,42,85,0.55)] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2A55] dark:focus-visible:ring-[#D8BC7A] focus-visible:ring-offset-2"
                >
                  Open Live ERP Console
                </button>

                <button
                  type="button"
                  onClick={scrollToRegister}
                  className="inline-flex items-center justify-center px-5 lg:px-6 py-2.5 lg:py-3 rounded-md bg-white/90 hover:bg-[#F3EBF2] dark:bg-[#221C26] dark:hover:bg-[#2E2231] border border-[#D6CEC2] dark:border-[#4A3E50] text-[#1C1720] dark:text-[#F5F0E8] text-[13.5px] lg:text-[14px] font-semibold hover:-translate-y-0.5 active:translate-y-0 transition-all duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2A55] dark:focus-visible:ring-[#D8BC7A]"
                >
                  Book a Free Demo
                </button>
              </div>
            </div>

            {/* Right Blended Campus Community Figures */}
            <div className="sm:col-span-6">
              <HeroMascot onInteract={() => openErpConsole(activeModule)} />
            </div>
          </div>
        </section>

        {/* Interactive 6-Module Showcase Grid */}
        <ModuleShowcase
          onSelectModule={setActiveModule}
          onLaunchErp={openErpConsole}
        />

        {/* Traditional Pricing Section (Free Right Now) */}
        <PricingSection
          onSelectPlan={scrollToRegister}
          onOpenConsole={() => openErpConsole(activeModule)}
        />

        {/* Lower Alabaster Band: How It Works + FAQ & Registration */}
        <div className="relative bg-[#FAF8F5] dark:bg-[#141016] bg-section-paper">
          {/* How It Works */}
          <section
            id="how-it-works"
            aria-labelledby="how-it-works-heading"
            className="pt-16 pb-12 px-4 sm:px-6 max-w-6xl mx-auto"
          >
            <h2
              id="how-it-works-heading"
              className="text-[26px] sm:text-[30px] font-bold tracking-[-0.02em] text-[#1C1720] dark:text-[#F5F0E8] mb-8"
            >
              How it works
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {HOW_IT_WORKS_STEPS.map((step) => (
                <div
                  key={step.number}
                  className="rounded-xl bg-white/95 dark:bg-[#221C26] border border-[#E4DDD2] dark:border-[#372D3C] p-6 sm:p-7 shadow-[0_2px_10px_-4px_rgba(28,23,32,0.04)]"
                >
                  <p className="font-mono text-xs font-semibold text-[#7C6024] dark:text-[#D8BC7A]">
                    {step.number}
                  </p>
                  <h3 className="mt-3 text-[16px] font-bold text-[#1C1720] dark:text-[#F5F0E8]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#504656] dark:text-[#B9AEB9]">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Side-by-Side FAQ + Registration Card */}
          <section
            id="faq"
            aria-labelledby="faq-heading"
            className="pt-6 pb-20 px-4 sm:px-6 max-w-6xl mx-auto"
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left: Frequently Asked Questions */}
              <div className="lg:col-span-6 space-y-4">
                <h2
                  id="faq-heading"
                  className="text-[24px] sm:text-[26px] font-bold tracking-[-0.02em] text-[#1C1720] dark:text-[#F5F0E8]"
                >
                  Frequently asked questions
                </h2>

                <div className="space-y-3">
                  {FAQ_ITEMS.map((item) => {
                    const isOpen = openFaqId === item.id;
                    return (
                      <div
                        key={item.id}
                        className="rounded-lg bg-white/95 dark:bg-[#221C26] border border-[#E4DDD2] dark:border-[#372D3C] overflow-hidden"
                      >
                        <button
                          type="button"
                          aria-expanded={isOpen}
                          onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                          className="w-full flex items-center gap-3 px-5 py-4 text-left hover:bg-[#FAF8F5] dark:hover:bg-[#2A222E] transition-colors cursor-pointer"
                        >
                          <ChevronRight
                            className={`w-4 h-4 text-[#5B2A55] dark:text-[#D8BC7A] shrink-0 transition-transform duration-150 ${
                              isOpen ? 'rotate-90' : ''
                            }`}
                          />
                          <span className="text-[14.5px] font-semibold text-[#1C1720] dark:text-[#F5F0E8]">
                            {item.question}
                          </span>
                        </button>
                        {isOpen && (
                          <div className="px-5 pb-4 pl-12 text-[13.5px] leading-relaxed text-[#504656] dark:text-[#B9AEB9]">
                            {item.answer}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Right: Institution Registration Callout Card */}
              <div
                id="register"
                className="lg:col-span-6 rounded-2xl bg-[#F3EBF2] dark:bg-[#2A1E2B] border border-[#DFCEE0] dark:border-[#543952] p-7 sm:p-9 shadow-[0_12px_32px_-16px_rgba(91,42,85,0.16)]"
              >
                <p className="text-[11px] font-bold tracking-[0.07em] uppercase text-[#7C6024] dark:text-[#D8BC7A]">
                  Free for institutions · No credit card required
                </p>
                <h2 className="mt-2.5 text-[26px] sm:text-[30px] font-bold leading-[1.15] tracking-[-0.025em] text-[#1C1720] dark:text-[#F5F0E8] [text-wrap:balance]">
                  Start running your institution the way it deserves
                </h2>

                {submittedWorkspace ? (
                  <div className="mt-7 rounded-xl bg-white dark:bg-[#141016] border border-[#DFCEE0] dark:border-[#543952] p-5 space-y-4">
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-[#7C6024] dark:text-[#D8BC7A] mt-0.5 shrink-0" />
                      <div>
                        <p className="text-sm font-bold text-[#1C1720] dark:text-[#F5F0E8]">
                          Workspace ready for {submittedWorkspace.name}
                        </p>
                        <p className="mt-1 text-xs text-[#504656] dark:text-[#B9AEB9]">
                          {submittedWorkspace.type} · Admin invite sent to{' '}
                          {submittedWorkspace.email}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={() => openErpConsole('role-portals')}
                        className="px-4 py-2 rounded-md bg-[#5B2A55] hover:bg-[#461E41] dark:bg-[#7A3B71] dark:hover:bg-[#642E5D] text-[#FAF8F5] text-xs font-semibold cursor-pointer transition-colors"
                      >
                        Launch Workspace
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmittedWorkspace(null);
                          setInstitutionName('');
                          setAdminEmail('');
                        }}
                        className="px-3.5 py-2 rounded-md border border-[#D6CEC2] dark:border-[#4A3E50] text-xs font-semibold text-[#1C1720] dark:text-[#F5F0E8] cursor-pointer hover:bg-[#FAF8F5] dark:hover:bg-[#2A222E] transition-colors"
                      >
                        Register another
                      </button>
                    </div>
                  </div>
                ) : (
                  <form
                    onSubmit={handleRegisterSubmit}
                    noValidate
                    className="mt-7 space-y-3"
                  >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <input
                        ref={nameInputRef}
                        id="institution-name"
                        type="text"
                        aria-label="Institution name"
                        value={institutionName}
                        onChange={(e) => {
                          setInstitutionName(e.target.value);
                          if (formError) setFormError('');
                        }}
                        placeholder="e.g. Oakridge College"
                        className="w-full rounded-md bg-white dark:bg-[#141016] border border-[#D9C8DA] dark:border-[#4A3E50] px-3.5 py-2.5 text-[13.5px] text-[#1C1720] dark:text-[#F5F0E8] placeholder:text-[#6B6170] dark:placeholder:text-[#968A9A] focus:outline-none focus:ring-2 focus:ring-[#5B2A55] dark:focus:ring-[#D8BC7A]"
                      />

                      <select
                        id="institution-type"
                        aria-label="Institution type"
                        value={institutionType}
                        onChange={(e) => setInstitutionType(e.target.value)}
                        className="w-full rounded-md bg-white dark:bg-[#141016] border border-[#D9C8DA] dark:border-[#4A3E50] px-3.5 py-2.5 text-[13.5px] text-[#1C1720] dark:text-[#F5F0E8] focus:outline-none focus:ring-2 focus:ring-[#5B2A55] dark:focus:ring-[#D8BC7A]"
                      >
                        {INSTITUTION_TYPES.map((typeOption) => (
                          <option key={typeOption} value={typeOption}>
                            {typeOption}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                      <input
                        id="admin-email"
                        type="email"
                        aria-label="Admin email"
                        value={adminEmail}
                        onChange={(e) => {
                          setAdminEmail(e.target.value);
                          if (formError) setFormError('');
                        }}
                        placeholder="dean@institution.edu"
                        className="flex-1 rounded-md bg-white dark:bg-[#141016] border border-[#D9C8DA] dark:border-[#4A3E50] px-3.5 py-2.5 text-[13.5px] text-[#1C1720] dark:text-[#F5F0E8] placeholder:text-[#6B6170] dark:placeholder:text-[#968A9A] focus:outline-none focus:ring-2 focus:ring-[#5B2A55] dark:focus:ring-[#D8BC7A]"
                      />

                      <button
                        type="submit"
                        className="px-5 py-2.5 rounded-md bg-[#5B2A55] hover:bg-[#461E41] dark:bg-[#7A3B71] dark:hover:bg-[#642E5D] text-[#FAF8F5] text-[13.5px] font-semibold shadow-xs hover:-translate-y-0.5 active:translate-y-0 transition-all duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#5B2A55] dark:focus-visible:ring-[#D8BC7A] focus-visible:ring-offset-2"
                      >
                        Register free workspace
                      </button>
                    </div>

                    {formError && (
                      <p
                        role="alert"
                        className="text-xs font-medium text-[#5B2A55] dark:text-[#E2B4DC] pt-1"
                      >
                        {formError}
                      </p>
                    )}
                  </form>
                )}
              </div>
            </div>
          </section>
        </div>
      </main>

      {/* Quiet Footer */}
      <footer className="bg-[#F2ECE3] dark:bg-[#1C1720] border-t border-[#E1D8CC] dark:border-[#2F2635]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-7 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#6B6170] dark:text-[#AC9FB0]">
          <div className="flex flex-wrap items-center gap-2">
            <span className="font-bold text-[#1C1720] dark:text-[#F5F0E8]">
              EduCore AI
            </span>
            <span aria-hidden="true">·</span>
            <span>Free for schools, colleges &amp; coaching centres</span>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="#modules"
              className="hover:text-[#5B2A55] dark:hover:text-[#D8BC7A] transition-colors whitespace-nowrap"
            >
              Modules
            </a>
            <a
              href="#pricing"
              className="hover:text-[#5B2A55] dark:hover:text-[#D8BC7A] transition-colors whitespace-nowrap"
            >
              Pricing
            </a>
            <a
              href="#how-it-works"
              className="hover:text-[#5B2A55] dark:hover:text-[#D8BC7A] transition-colors whitespace-nowrap"
            >
              How it works
            </a>
            <a
              href="#faq"
              className="hover:text-[#5B2A55] dark:hover:text-[#D8BC7A] transition-colors whitespace-nowrap"
            >
              FAQ
            </a>
            <button
              type="button"
              onClick={() => setDarkMode((prev) => !prev)}
              className="inline-flex items-center gap-1.5 hover:text-[#5B2A55] dark:hover:text-[#D8BC7A] transition-colors cursor-pointer whitespace-nowrap"
            >
              {darkMode ? (
                <>
                  <Sun className="w-3.5 h-3.5" />
                  <span>Light mode</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5" />
                  <span>Dark mode</span>
                </>
              )}
            </button>
          </div>
        </div>
      </footer>

      {/* Interactive Live ERP Console Preview Modal */}
      {erpOpen && (
        <ErpPreviewModal
          key={erpInitialModule}
          initialModule={erpInitialModule}
          onClose={() => setErpOpen(false)}
        />
      )}
    </div>
  );
}
