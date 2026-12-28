import { ArrowRight, Clock, MapPin, ShieldCheck, Star, Sparkles } from 'lucide-react';
import { BUSINESS_INFO } from '../data/gymData';

export default function Hero({ onOpenTrial }) {
  return (
    <section
      id="top"
      className="relative mx-auto max-w-6xl px-4 pt-32 pb-20 sm:px-6 md:pt-40 md:pb-28"
    >
      <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
        {/* Left Column: Copy & CTAs */}
        <div className="lg:col-span-7">
          {/* Top Eyebrow Pill */}
          <div className="liquid-glass-pill mb-6 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_10px_#10B981]" />
            Kothrud&apos;s Modern Strength &amp; Conditioning Hub
          </div>

          {/* Bold Headline */}
          <h1 className="font-display text-4xl leading-[1.08] font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Elevate Your Strength in the{' '}
            <span className="bg-gradient-to-r from-emerald-400 via-teal-300 to-cyan-400 bg-clip-text text-transparent">
              Heart of Kothrud.
            </span>
          </h1>

          {/* Subheadline */}
          <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
            Located right on Karve Road opposite Karve Putla,{' '}
            <span className="font-semibold text-white">La Fit GYM</span> brings
            competition-grade equipment, high-energy functional zones, and
            attentive coaching under one sleek 4th-floor roof.
          </p>

          {/* Floating Glass Stat Pills */}
          <div className="mt-7 flex flex-wrap gap-3">
            <div className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium text-slate-200 sm:text-sm">
              <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
              <span>
                <strong className="text-white">{BUSINESS_INFO.rating}★</strong> Google Rated ({BUSINESS_INFO.reviewCount} reviews)
              </span>
            </div>

            <div className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium text-slate-200 sm:text-sm">
              <Clock className="h-4 w-4 text-emerald-400" />
              <span>{BUSINESS_INFO.hoursShort} (Mon–Sat)</span>
            </div>

            <div className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-xs font-medium text-slate-200 sm:text-sm">
              <MapPin className="h-4 w-4 text-cyan-400" />
              <span>{BUSINESS_INFO.shortLocation}</span>
            </div>
          </div>

          {/* Primary & Secondary CTAs */}
          <div className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={() => onOpenTrial('1-Day Free Pass')}
              className="btn-glow-emerald inline-flex cursor-pointer items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-bold text-slate-950 sm:text-base"
            >
              Claim 1-Day Free Pass
              <ArrowRight className="h-4.5 w-4.5" />
            </button>

            <a
              href="#plans"
              className="liquid-glass-pill inline-flex items-center justify-center gap-2 rounded-2xl px-6 py-3.5 text-sm font-semibold text-white transition hover:border-white/30 hover:bg-white/10 sm:text-base"
            >
              Explore Memberships
            </a>
          </div>
        </div>

        {/* Right Column: Liquid Glass Hero Showcase Card */}
        <div className="lg:col-span-5">
          <div className="liquid-glass-card relative overflow-hidden rounded-3xl p-6 sm:p-7">
            {/* Internal Ambient Glow */}
            <div className="pointer-events-none absolute -top-20 -right-20 h-48 w-48 rounded-full bg-emerald-500/20 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -left-20 h-48 w-48 rounded-full bg-cyan-500/15 blur-3xl" />

            <div className="relative space-y-5">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  Karve Road Flagship
                </span>
                <span className="text-xs font-medium text-slate-400">
                  4th Floor • Mayur Colony
                </span>
              </div>

              <div>
                <h2 className="font-display text-2xl font-bold text-white">
                  Train Without Compromise
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-300">
                  Experience spotless floors, calibrated racks, and coaches who
                  track every rep—whether you train at 6 AM sharp or after work.
                </p>
              </div>

              {/* Mini Glass Metrics Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
                  <p className="text-xs text-slate-400">Member Rating</p>
                  <p className="font-display mt-1 text-2xl font-extrabold text-white">
                    4.9<span className="text-emerald-400">/5</span>
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-400">
                    54+ verified Google reviews
                  </p>
                </div>

                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-3.5">
                  <p className="text-xs text-slate-400">Daily Window</p>
                  <p className="font-display mt-1 text-2xl font-extrabold text-white">
                    17<span className="text-cyan-400"> hrs</span>
                  </p>
                  <p className="mt-0.5 text-[11px] text-slate-400">
                    6:00 AM – 11:00 PM (Mon–Sat)
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/[0.03] px-4 py-3">
                <div className="flex items-center gap-2.5">
                  <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-400" />
                  <span className="text-xs font-medium text-slate-200">
                    Free trial includes full floor + trainer walkthrough
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
