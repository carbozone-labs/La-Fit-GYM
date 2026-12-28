import {
  Clock,
  Dumbbell,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/gymData';

export default function LocationFooter({ onOpenTrial }) {
  const mapsDirectionsUrl = `https://www.google.com/maps/search/?api=1&query=${BUSINESS_INFO.mapsQuery}`;
  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${encodeURIComponent(
    'Hi La Fit GYM! I would like to know more about memberships & trial passes.'
  )}`;

  return (
    <footer
      id="location"
      className="reveal-section mx-auto max-w-6xl px-4 pt-12 pb-12 sm:px-6 md:pt-20"
    >
      {/* Split Glass Location & Map Card */}
      <div className="liquid-glass overflow-hidden rounded-3xl p-6 sm:p-8 lg:p-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Details */}
          <div className="flex flex-col justify-between space-y-6 lg:col-span-6">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-xs font-semibold tracking-wide text-emerald-300 uppercase">
                Visit Us
              </span>
              <h2 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-white">
                Find La Fit GYM on Karve Road
              </h2>
              <p className="mt-2 text-sm text-slate-400">
                Easy access from Karve Putla, Mayur Colony, and Kothrud Depot.
              </p>
            </div>

            <div className="space-y-4">
              {/* Address */}
              <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                <div>
                  <p className="text-xs font-semibold tracking-wide text-slate-400 uppercase">
                    Address
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-200">
                    {BUSINESS_INFO.address}
                  </p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-cyan-400" />
                <div>
                  <p className="text-xs font-semibold tracking-wide text-slate-400 uppercase">
                    Operating Hours
                  </p>
                  <p className="mt-1 text-sm text-slate-200">
                    {BUSINESS_INFO.hoursWeekday}{' '}
                    <span className="mx-1.5 text-slate-500">|</span>{' '}
                    <span className="text-rose-300">{BUSINESS_INFO.hoursSunday}</span>
                  </p>
                </div>
              </div>

              {/* Phone */}
              <div className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                <div>
                  <p className="text-xs font-semibold tracking-wide text-slate-400 uppercase">
                    Contact Desk
                  </p>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="font-display mt-1 inline-block text-lg font-bold text-white transition hover:text-emerald-400"
                  >
                    {BUSINESS_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 pt-1">
              <button
                type="button"
                onClick={() => onOpenTrial('1-Day Free Pass')}
                className="btn-glow-emerald cursor-pointer rounded-2xl px-5 py-3 text-sm font-bold text-slate-950"
              >
                Book Free Trial
              </button>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="liquid-glass-pill inline-flex items-center gap-2 rounded-2xl px-5 py-3 text-sm font-semibold text-white transition hover:border-emerald-400/40 hover:bg-white/10"
              >
                <MessageCircle className="h-4 w-4 text-emerald-400" />
                WhatsApp
              </a>
            </div>
          </div>

          {/* Right: Interactive Google Maps Embed Placeholder */}
          <div className="lg:col-span-6">
            <div className="relative flex h-full min-h-[320px] flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-[#0D1017] p-5">
              {/* Stylized Map Grid & Pin */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 opacity-25"
                style={{
                  backgroundImage:
                    'linear-gradient(to right, rgba(6,182,212,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,185,129,0.22) 1px, transparent 1px)',
                  backgroundSize: '36px 36px',
                }}
              />
              {/* Simulated Karve Rd arterial line */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 -left-10 h-3 w-[125%] -rotate-12 bg-gradient-to-r from-transparent via-emerald-400/20 to-transparent blur-[1px]"
              />

              {/* Top Map Pill */}
              <div className="relative flex items-center justify-between gap-2">
                <span className="liquid-glass-pill inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium text-slate-200">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                  Google Maps Preview • Kothrud
                </span>
                <a
                  href={mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="liquid-glass-pill inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold text-cyan-300 transition hover:bg-white/10"
                >
                  Open Maps
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>

              {/* Center Pin Card */}
              <div className="relative my-auto flex flex-col items-center py-6 text-center">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-400/50 bg-emerald-500/20 text-emerald-300 shadow-[0_0_35px_rgba(16,185,129,0.45)]">
                  <MapPin className="h-7 w-7" />
                </div>
                <div className="liquid-glass mt-3 rounded-2xl px-4 py-2.5">
                  <p className="font-display text-sm font-bold text-white">
                    La Fit GYM, Karve Rd, Kothrud
                  </p>
                  <p className="mt-0.5 text-xs text-slate-400">
                    4th Floor • Opp. Karve Putla, Next to HP Petrol Pump
                  </p>
                </div>
              </div>

              {/* Bottom Map Action */}
              <div className="relative flex items-center justify-between border-t border-white/10 pt-3 text-xs text-slate-400">
                <span>PIN: 411038 • Pune, Maharashtra</span>
                <a
                  href={mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-emerald-400 transition hover:text-emerald-300"
                >
                  Get Directions →
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Minimalist Bottom Footer */}
      <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-slate-500 sm:flex-row">
        <div className="flex items-center gap-2 text-slate-400">
          <Dumbbell className="h-4 w-4 text-emerald-400" />
          <span>
            © {new Date().getFullYear()} La Fit GYM, Kothrud. All rights
            reserved.
          </span>
        </div>

        <div className="liquid-glass-pill rounded-full px-3.5 py-1.5 text-[11px] font-medium text-slate-300">
          Demo concept crafted by{' '}
          <span className="font-semibold text-emerald-400">carbozone-labs</span>
        </div>
      </div>
    </footer>
  );
}
