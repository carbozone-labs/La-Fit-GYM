import {
  Activity,
  CheckCircle2,
  Dumbbell,
  Flame,
  Sparkles,
  UserCheck,
} from 'lucide-react';
import { PROGRAMS } from '../data/gymData';

const ICON_MAP = {
  Dumbbell,
  Flame,
  Activity,
  UserCheck,
  Sparkles,
};

export default function ProgramsBento() {
  return (
    <section
      id="programs"
      className="reveal-section mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24"
    >
      {/* Section Header */}
      <div className="mb-12 max-w-2xl">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-xs font-semibold tracking-wide text-emerald-300 uppercase">
          Facilities &amp; Training
        </span>
        <h2 className="font-display mt-4 text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Purpose-Built Zones for Every Goal
        </h2>
        <p className="mt-3 text-base text-slate-400">
          From heavy compound lifts to metabolic conditioning and guided body
          transformations—every square foot is calibrated for results.
        </p>
      </div>

      {/* Interactive Glass Bento Grid */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {PROGRAMS.map((program) => {
          const IconComponent = ICON_MAP[program.icon] || Dumbbell;
          const isEmerald = program.accent === 'emerald';

          return (
            <article
              key={program.id}
              className={`liquid-glass-card group relative overflow-hidden rounded-3xl p-6 sm:p-7 ${program.span}`}
            >
              {/* Subtle Hover Shimmer */}
              <div
                className={`pointer-events-none absolute -top-24 -right-24 h-52 w-52 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100 ${
                  isEmerald ? 'bg-emerald-500/20' : 'bg-cyan-500/20'
                }`}
              />

              <div className="relative flex h-full flex-col justify-between gap-6">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`flex h-11 w-11 items-center justify-center rounded-2xl border ${
                        isEmerald
                          ? 'border-emerald-400/30 bg-emerald-400/15 text-emerald-300'
                          : 'border-cyan-400/30 bg-cyan-400/15 text-cyan-300'
                      }`}
                    >
                      <IconComponent className="h-5 w-5" />
                    </span>

                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-semibold text-slate-300">
                      {program.badge}
                    </span>
                  </div>

                  <h3 className="font-display mt-5 text-xl font-bold text-white sm:text-2xl">
                    {program.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-300">
                    {program.description}
                  </p>
                </div>

                <ul className="space-y-2 border-t border-white/10 pt-4">
                  {program.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-xs font-medium text-slate-300 sm:text-sm"
                    >
                      <CheckCircle2
                        className={`h-4 w-4 shrink-0 ${
                          isEmerald ? 'text-emerald-400' : 'text-cyan-400'
                        }`}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
