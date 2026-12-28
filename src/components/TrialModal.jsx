import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  MessageCircle,
  Phone,
  Sparkles,
  Sun,
  Moon,
  X,
} from 'lucide-react';
import { BUSINESS_INFO } from '../data/gymData';

const GOALS = [
  'Strength & Muscle Gain',
  'Fat Loss & Conditioning',
  'General Fitness & Stamina',
  'Personal Training / Transformation',
];

export default function TrialModal({ isOpen, initialInterest, onClose }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [slot, setSlot] = useState('Morning');
  const [goal, setGoal] = useState(GOALS[0]);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSubmitted(false);
    }
  }, [isOpen, initialInterest]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSubmitted(true);
  };

  const whatsappText = encodeURIComponent(
    `Hi La Fit GYM! I'm ${name || 'interested in joining'} (${phone || 'callback'}). I'd like to book a ${initialInterest || '1-Day Free Pass'} for the ${slot} slot. My goal: ${goal}.`
  );
  const whatsappUrl = `https://wa.me/${BUSINESS_INFO.whatsappNumber}?text=${whatsappText}`;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-labelledby="trial-modal-title"
      onClick={onClose}
    >
      <div
        className="liquid-glass relative w-full max-w-md overflow-hidden rounded-3xl p-6 sm:p-7"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Ambient Accent Glow */}
        <div className="pointer-events-none absolute -top-20 -right-20 h-44 w-44 rounded-full bg-emerald-500/25 blur-3xl" />

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          className="liquid-glass-pill absolute top-4 right-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl text-slate-300 transition hover:text-white"
          aria-label="Close booking modal"
        >
          <X className="h-4.5 w-4.5" />
        </button>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="relative space-y-4">
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-semibold text-emerald-300">
                <Sparkles className="h-3.5 w-3.5" />
                {initialInterest || '1-Day Free Pass'}
              </span>
              <h3
                id="trial-modal-title"
                className="font-display mt-3 text-2xl font-extrabold text-white"
              >
                Book Your Free Trial
              </h3>
              <p className="mt-1 text-xs text-slate-400 sm:text-sm">
                Drop your details for an instant callback or walk-in pass at
                Karve Putla, Kothrud.
              </p>
            </div>

            <div>
              <label
                htmlFor="trial-name"
                className="mb-1.5 block text-xs font-medium text-slate-300"
              >
                Full Name
              </label>
              <input
                id="trial-name"
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Aarav Patil"
                className="w-full rounded-xl border border-white/15 bg-white/5 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition outline-none focus:border-emerald-400/60 focus:bg-white/10"
              />
            </div>

            <div>
              <label
                htmlFor="trial-phone"
                className="mb-1.5 block text-xs font-medium text-slate-300"
              >
                Phone / WhatsApp Number
              </label>
              <div className="relative">
                <Phone className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  id="trial-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="e.g. 98220 XXXXX"
                  className="w-full rounded-xl border border-white/15 bg-white/5 py-2.5 pr-3.5 pl-10 text-sm text-white placeholder-slate-500 transition outline-none focus:border-emerald-400/60 focus:bg-white/10"
                />
              </div>
            </div>

            {/* Preferred Slot */}
            <div>
              <span className="mb-1.5 block text-xs font-medium text-slate-300">
                Preferred Slot
              </span>
              <div className="grid grid-cols-2 gap-2.5">
                {[
                  { id: 'Morning', sub: '6 AM – 12 PM', icon: Sun },
                  { id: 'Evening', sub: '4 PM – 11 PM', icon: Moon },
                ].map((option) => {
                  const Icon = option.icon;
                  const active = slot === option.id;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setSlot(option.id)}
                      className={`flex cursor-pointer items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left transition ${
                        active
                          ? 'border-emerald-400/60 bg-emerald-400/15 text-white'
                          : 'border-white/10 bg-white/5 text-slate-300 hover:border-white/25'
                      }`}
                    >
                      <Icon
                        className={`h-4 w-4 shrink-0 ${
                          active ? 'text-emerald-400' : 'text-slate-400'
                        }`}
                      />
                      <div>
                        <p className="text-xs font-semibold">{option.id}</p>
                        <p className="text-[10px] text-slate-400">
                          {option.sub}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Fitness Goal */}
            <div>
              <label
                htmlFor="trial-goal"
                className="mb-1.5 block text-xs font-medium text-slate-300"
              >
                Primary Fitness Goal
              </label>
              <select
                id="trial-goal"
                value={goal}
                onChange={(e) => setGoal(e.target.value)}
                className="w-full rounded-xl border border-white/15 bg-[#121318] px-3.5 py-2.5 text-sm text-white transition outline-none focus:border-emerald-400/60"
              >
                {GOALS.map((g) => (
                  <option key={g} value={g} className="bg-[#121318] text-white">
                    {g}
                  </option>
                ))}
              </select>
            </div>

            <button
              type="submit"
              className="btn-glow-emerald mt-2 w-full cursor-pointer rounded-2xl py-3.5 text-sm font-bold text-slate-950"
            >
              Confirm Free Trial Request
            </button>
          </form>
        ) : (
          <div className="relative py-4 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-emerald-400/40 bg-emerald-400/15 text-emerald-400 shadow-[0_0_30px_rgba(16,185,129,0.3)]">
              <CheckCircle2 className="h-8 w-8" />
            </div>

            <h3 className="font-display mt-5 text-2xl font-extrabold text-white">
              You&apos;re on the List, {name.split(' ')[0]}!
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">
              Our Karve Road desk has noted your{' '}
              <span className="font-semibold text-white">{slot}</span> slot for{' '}
              <span className="font-semibold text-emerald-300">{goal}</span>.
              Want instant confirmation?
            </p>

            <div className="mt-6 flex flex-col gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glow-emerald inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-sm font-bold text-slate-950"
              >
                <MessageCircle className="h-4.5 w-4.5" />
                Chat on WhatsApp (+91 84088 04848)
              </a>

              <button
                type="button"
                onClick={onClose}
                className="liquid-glass-pill cursor-pointer rounded-2xl px-5 py-3 text-xs font-semibold text-slate-300 transition hover:text-white"
              >
                Back to La Fit GYM
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
