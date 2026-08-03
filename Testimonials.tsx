import { useCallback, useEffect, useRef, useState } from "react";
import { TESTIMONIALS } from "@/data";
import { Eyebrow, Img, Reveal, SectionHeading } from "@/components/ui";
import { cn } from "@/utils/cn";

const TAG_STYLE: Record<string, string> = {
  Wedding: "bg-terra-500/15 text-terra-300 border-terra-400/30",
  Birthday: "bg-gold-400/15 text-gold-400 border-gold-400/30",
  Corporate: "bg-sage-500/20 text-sage-500 border-sage-500/35",
  Catering: "bg-cream-100/10 text-cream-200 border-cream-100/25",
};

export function Testimonials() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef(0);
  const n = TESTIMONIALS.length;

  const go = useCallback((d: number) => setI((v) => (v + d + n) % n), [n]);

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => go(1), 7000);
    return () => clearInterval(t);
  }, [paused, go]);

  return (
    <section
      className="paper-dark relative overflow-hidden py-24 sm:py-32"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* huge quote glyph */}
      <span
        aria-hidden="true"
        className="font-serif pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 text-[26rem] leading-none text-cream-100/[0.035] select-none"
      >
        ”
      </span>

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="text-center">
          <Eyebrow tone="cream" className="justify-center">
            In their words
          </Eyebrow>
          <SectionHeading
            tone="light"
            script="Kind things"
            title="What the room said after"
          />
        </Reveal>

        <div
          className="mt-14"
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 50) go(dx > 0 ? -1 : 1);
          }}
        >
          <div className="grid items-center gap-10 md:grid-cols-[0.8fr_1.2fr] md:gap-14">
            <div className="relative mx-auto w-full max-w-xs md:max-w-none">
              {TESTIMONIALS.map((item, idx) => (
                <div
                  key={item.name}
                  className={cn(
                    "transition-all duration-700 ease-out",
                    idx === i
                      ? "relative opacity-100"
                      : "pointer-events-none absolute inset-0 scale-95 opacity-0",
                  )}
                >
                  <Img
                    src={item.image}
                    alt={`Cake made for ${item.name}`}
                    ratio="aspect-[4/5]"
                    className="rounded-[1.5rem] border border-cream-100/10 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.9)]"
                  />
                </div>
              ))}
              <span className="font-serif absolute -top-5 -left-5 flex h-16 w-16 items-center justify-center rounded-full bg-terra-600 text-4xl leading-none text-cream-50 shadow-lg">
                <span className="mt-4">“</span>
              </span>
            </div>

            <div className="relative min-h-[320px] md:min-h-[300px]">
              {TESTIMONIALS.map((item, idx) => (
                <blockquote
                  key={item.name}
                  className={cn(
                    "transition-all duration-700 ease-out",
                    idx === i
                      ? "relative translate-y-0 opacity-100"
                      : "pointer-events-none absolute inset-0 translate-y-4 opacity-0",
                  )}
                >
                  <span
                    className={cn(
                      "inline-flex rounded-full border px-3.5 py-1.5 text-[9.5px] font-medium tracking-[0.24em] uppercase",
                      TAG_STYLE[item.tag],
                    )}
                  >
                    {item.tag}
                  </span>
                  <p className="font-serif mt-6 text-2xl leading-[1.45] font-light text-cream-50 sm:text-[1.85rem]">
                    {item.quote}
                  </p>
                  <footer className="mt-7 flex items-center gap-4">
                    <span className="h-px w-10 bg-gold-400/60" />
                    <div>
                      <p className="text-sm tracking-wide text-cream-50">
                        {item.name}
                      </p>
                      <p className="text-[11px] tracking-[0.16em] text-cream-200/50 uppercase">
                        {item.role}
                      </p>
                    </div>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>

          {/* controls */}
          <div className="mt-12 flex items-center justify-center gap-6">
            <Arrow dir="left" onClick={() => go(-1)} />
            <div className="flex items-center gap-2.5">
              {TESTIMONIALS.map((item, idx) => (
                <button
                  key={item.name}
                  onClick={() => setI(idx)}
                  aria-label={`Testimonial ${idx + 1}`}
                  className={cn(
                    "h-1.5 rounded-full transition-all duration-500",
                    idx === i
                      ? "w-10 bg-gold-400"
                      : "w-1.5 bg-cream-100/25 hover:bg-cream-100/50",
                  )}
                />
              ))}
            </div>
            <Arrow dir="right" onClick={() => go(1)} />
          </div>
        </div>
      </div>
    </section>
  );
}

function Arrow({ dir, onClick }: { dir: "left" | "right"; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      aria-label={dir === "left" ? "Previous testimonial" : "Next testimonial"}
      className="flex h-11 w-11 items-center justify-center rounded-full border border-cream-100/20 text-cream-100/80 transition-all duration-400 hover:border-gold-400 hover:bg-gold-400 hover:text-cocoa-900"
    >
      <svg
        width="13"
        height="13"
        viewBox="0 0 12 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className={dir === "left" ? "rotate-180" : ""}
      >
        <path d="M1 6h9M6.5 2l4 4-4 4" />
      </svg>
    </button>
  );
}
