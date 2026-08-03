import { useMemo, useState } from "react";
import { RATING_BREAKDOWN, REVIEWS } from "@/data";
import { Eyebrow, Img, Reveal, SectionHeading, Stars } from "@/components/ui";
import { cn } from "@/utils/cn";

const TOTAL = RATING_BREAKDOWN.reduce((a, b) => a + b.count, 0);
const AVG =
  RATING_BREAKDOWN.reduce((a, b) => a + b.stars * b.count, 0) / TOTAL;

export function Reviews() {
  const [onlyPhotos, setOnlyPhotos] = useState(false);

  const list = useMemo(
    () => (onlyPhotos ? REVIEWS.filter((r) => r.photo) : REVIEWS),
    [onlyPhotos],
  );

  return (
    <section id="reviews" className="paper relative overflow-clip py-24 sm:py-32">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          {/* summary */}
          <div className="lg:sticky lg:top-28 lg:self-start">
            <Reveal>
              <Eyebrow>Verified Reviews</Eyebrow>
              <SectionHeading
                align="left"
                script="Receipts"
                title={
                  <>
                    {AVG.toFixed(1)} stars,
                    <br />
                    {TOTAL} people
                  </>
                }
              />
              <div className="mt-6 flex items-center gap-4">
                <Stars value={AVG} size={20} />
                <span className="text-sm font-light text-cocoa-600">
                  across Google, The Knot &amp; direct orders
                </span>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="mt-8 space-y-2.5">
                {RATING_BREAKDOWN.map((r) => (
                  <div key={r.stars} className="flex items-center gap-3">
                    <span className="w-10 text-[11px] tracking-widest text-cocoa-600 tabular-nums">
                      {r.stars} ★
                    </span>
                    <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-cocoa-900/8">
                      <span
                        className="block h-full rounded-full bg-gradient-to-r from-terra-400 to-gold-500 transition-all duration-1000"
                        style={{ width: `${(r.count / TOTAL) * 100}%` }}
                      />
                    </span>
                    <span className="w-9 text-right text-[11px] text-cocoa-600/70 tabular-nums">
                      {r.count}
                    </span>
                  </div>
                ))}
              </div>
            </Reveal>

            <Reveal delay={130}>
              <div className="mt-9 flex flex-wrap gap-2">
                <button
                  onClick={() => setOnlyPhotos(false)}
                  className={cn(
                    "rounded-full border px-5 py-2.5 text-[10px] font-medium tracking-[0.2em] uppercase transition-all duration-400",
                    !onlyPhotos
                      ? "border-transparent bg-cocoa-900 text-cream-50"
                      : "border-cocoa-900/15 text-cocoa-600 hover:border-terra-500/60",
                  )}
                >
                  All reviews
                </button>
                <button
                  onClick={() => setOnlyPhotos(true)}
                  className={cn(
                    "rounded-full border px-5 py-2.5 text-[10px] font-medium tracking-[0.2em] uppercase transition-all duration-400",
                    onlyPhotos
                      ? "border-transparent bg-cocoa-900 text-cream-50"
                      : "border-cocoa-900/15 text-cocoa-600 hover:border-terra-500/60",
                  )}
                >
                  With photos
                </button>
              </div>
              <p className="mt-6 max-w-sm text-[13.5px] leading-relaxed font-light text-cocoa-600">
                Every review below is tied to a real order number. We don't
                delete the four-star ones — Grant was right, we should have sent
                more doughnuts.
              </p>
            </Reveal>
          </div>

          {/* cards */}
          <div className="grid gap-4 sm:grid-cols-2">
            {list.map((r, i) => (
              <Reveal key={r.name} delay={(i % 4) * 70}>
                <article className="group flex h-full flex-col rounded-2xl border border-cocoa-900/8 bg-cream-50/75 p-6 transition-all duration-500 hover:-translate-y-1 hover:border-terra-400/40 hover:bg-cream-50 hover:shadow-[0_28px_55px_-35px_rgba(59,42,33,0.55)]">
                  <header className="flex items-center gap-3">
                    <span className="font-serif flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-terra-400 to-terra-600 text-sm text-cream-50">
                      {r.initials}
                    </span>
                    <div className="min-w-0">
                      <p className="flex items-center gap-1.5 text-[14px] text-cocoa-900">
                        {r.name}
                        {r.verified && (
                          <svg width="13" height="13" viewBox="0 0 16 16" className="text-sage-500" aria-label="Verified" fill="currentColor">
                            <path d="M8 0l1.9 1.4 2.3-.3 1 2.1 2.1 1-.3 2.3L16 8l-1.4 1.9.3 2.3-2.1 1-1 2.1-2.3-.3L8 16l-1.9-1.4-2.3.3-1-2.1-2.1-1 .3-2.3L0 8l1.4-1.9-.3-2.3 2.1-1 1-2.1 2.3.3z" />
                            <path d="M7 10.6L4.6 8.2l.9-.9L7 8.8l3.5-3.5.9.9z" fill="#fdfaf4" />
                          </svg>
                        )}
                      </p>
                      <p className="truncate text-[10px] tracking-[0.18em] text-cocoa-600/60 uppercase">
                        {r.order}
                      </p>
                    </div>
                  </header>

                  <div className="mt-4 flex items-center justify-between">
                    <Stars value={r.stars} size={14} />
                    <span className="text-[11px] font-light text-cocoa-600/60">
                      {r.date}
                    </span>
                  </div>

                  <p className="mt-3 flex-1 text-[14px] leading-[1.75] font-light text-cocoa-700">
                    “{r.body}”
                  </p>

                  {r.photo && (
                    <div className="mt-4 flex gap-2">
                      <Img
                        src={r.photo}
                        alt={`Photo from ${r.name}'s order`}
                        ratio="aspect-square"
                        className="w-20 rounded-lg"
                        imgClassName="group-hover:scale-110"
                      />
                      <span className="flex w-20 flex-col items-center justify-center rounded-lg border border-dashed border-cocoa-900/12 text-center text-[9px] tracking-[0.16em] text-cocoa-600/45 uppercase">
                        Customer
                        <br />
                        photo
                      </span>
                    </div>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
