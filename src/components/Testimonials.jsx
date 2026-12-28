import { Quote, Star } from 'lucide-react';
import { BUSINESS_INFO, TESTIMONIALS } from '../data/gymData';

export default function Testimonials() {
  return (
    <section
      id="reviews"
      className="reveal-section mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24"
    >
      {/* Rating Strip */}
      <div className="liquid-glass mb-10 flex flex-col items-start justify-between gap-4 rounded-3xl p-6 sm:flex-row sm:items-center sm:p-8">
        <div>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, idx) => (
                <Star
                  key={idx}
                  className="h-5 w-5 fill-amber-400 text-amber-400"
                />
              ))}
            </div>
            <span className="font-display text-xl font-extrabold text-white">
              {BUSINESS_INFO.rating} / 5.0
            </span>
          </div>
          <p className="mt-1.5 text-sm text-slate-300">
            Rated by <strong className="text-white">{BUSINESS_INFO.reviewCount}</strong>{' '}
            Kothrud members on Google Maps
          </p>
        </div>

        <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2 text-xs font-semibold text-emerald-300">
          Verified Local Reputation • Karve Road
        </div>
      </div>

      {/* 3 Review Cards */}
      <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
        {TESTIMONIALS.map((review) => (
          <article
            key={review.id}
            className="liquid-glass-card flex flex-col justify-between rounded-3xl p-6"
          >
            <div>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-0.5">
                  {[...Array(review.rating)].map((_, idx) => (
                    <Star
                      key={idx}
                      className="h-4 w-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                </div>
                <Quote className="h-5 w-5 text-emerald-400/40" />
              </div>

              <p className="mt-4 text-sm leading-relaxed text-slate-200">
                &ldquo;{review.quote}&rdquo;
              </p>
            </div>

            <div className="mt-6 border-t border-white/10 pt-4">
              <p className="font-display text-sm font-bold text-white">
                {review.name}
              </p>
              <p className="text-xs text-slate-400">{review.tag}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
