import { useState } from 'react';
import { Check, Sparkles, ArrowRight } from 'lucide-react';
import { BILLING_CYCLES, MEMBERSHIP_PLANS } from '../data/gymData';

export default function MembershipPlans({ onSelectPlan }) {
  const [cycle, setCycle] = useState('quarterly');

  return (
    <section
      id="plans"
      className="reveal-section mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24"
    >
      {/* Header & Billing Cycle Toggle */}
      <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
        <div className="max-w-xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-xs font-semibold tracking-wide text-cyan-300 uppercase">
            Memberships
          </span>
          <h2 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Flexible Plans Built Around Your Routine
          </h2>
          <p className="mt-2.5 text-sm text-slate-400 sm:text-base">
            Switch between billing cycles to compare sample rates. Book a free
            visit for exact seasonal offers at the Karve Road desk.
          </p>
        </div>

        {/* Glass Billing Switcher */}
        <div
          className="liquid-glass inline-flex rounded-2xl p-1.5"
          role="tablist"
          aria-label="Billing Cycle"
        >
          {BILLING_CYCLES.map((item) => {
            const active = cycle === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCycle(item.id)}
                className={`relative flex cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                  active
                    ? 'bg-gradient-to-r from-emerald-400 to-cyan-400 text-slate-950 shadow-[0_4px_18px_rgba(16,185,129,0.35)]'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                <span>{item.label}</span>
                {item.discount && (
                  <span
                    className={`hidden rounded-full px-2 py-0.5 text-[10px] font-bold sm:inline-block ${
                      active
                        ? 'bg-slate-950/20 text-slate-950'
                        : 'bg-emerald-400/15 text-emerald-300'
                    }`}
                  >
                    {item.discount}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Pricing Cards */}
      <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-3">
        {MEMBERSHIP_PLANS.map((plan) => {
          const activePrice = plan.pricing[cycle];
          return (
            <div
              key={plan.id}
              className={`liquid-glass-card relative flex flex-col justify-between rounded-3xl p-7 ${
                plan.popular
                  ? 'border-emerald-400/45 bg-gradient-to-b from-emerald-500/[0.09] to-white/[0.03] shadow-[0_20px_60px_-15px_rgba(16,185,129,0.28)]'
                  : ''
              }`}
            >
              {/* Most Popular Glowing Pill */}
              {plan.popular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 px-3.5 py-1 text-xs font-bold text-slate-950 shadow-[0_0_20px_rgba(16,185,129,0.6)]">
                    <Sparkles className="h-3.5 w-3.5" />
                    Most Popular
                  </span>
                </div>
              )}

              <div>
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-display text-xl font-bold text-white">
                      {plan.name}
                    </h3>
                    <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                      {plan.subtitle}
                    </p>
                  </div>
                </div>

                {/* Price */}
                <div className="mt-6 flex items-baseline gap-1.5">
                  <span className="font-display text-4xl font-extrabold tracking-tight text-white">
                    {activePrice.price}
                  </span>
                  <span className="text-sm font-medium text-slate-400">
                    {activePrice.period}
                  </span>
                </div>
                <p className="mt-1 text-[11px] font-medium text-emerald-300/80">
                  *Sample rate — confirm current offers in-gym
                </p>

                {/* Features */}
                <ul className="mt-6 space-y-3 border-t border-white/10 pt-6">
                  {plan.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-sm text-slate-200"
                    >
                      <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-emerald-400/15 text-emerald-400">
                        <Check className="h-3 w-3" />
                      </span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectPlan(`${plan.name} (${cycle})`)}
                className={`mt-8 flex w-full cursor-pointer items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-bold transition ${
                  plan.popular
                    ? 'btn-glow-emerald text-slate-950'
                    : 'liquid-glass-pill text-white hover:border-emerald-400/40 hover:bg-white/10'
                }`}
              >
                {plan.cta}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
