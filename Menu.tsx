import { useState } from "react";
import { MENU } from "@/data";
import { Eyebrow, Img, Reveal, SectionHeading } from "@/components/ui";
import { cn } from "@/utils/cn";

export function Menu() {
  const [active, setActive] = useState(0);
  const cat = MENU[active];

  return (
    <section id="menu" className="paper-dark relative overflow-hidden py-24 sm:py-32">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="text-center">
          <Eyebrow tone="cream" className="justify-center">
            Menu &amp; Pricing
          </Eyebrow>
          <SectionHeading
            tone="light"
            script="What we make"
            title="Everything, priced honestly"
            intro="No hidden design fees, no surprise 'complexity' surcharges. Here is where each thing starts, and what makes it climb."
          />
        </Reveal>

        {/* category tabs */}
        <Reveal delay={80}>
          <div className="hide-scrollbar mt-12 -mx-5 flex gap-2 overflow-x-auto px-5 pb-2 sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0">
            {MENU.map((m, i) => (
              <button
                key={m.id}
                onClick={() => setActive(i)}
                className={cn(
                  "shrink-0 rounded-full border px-5 py-3 text-[10.5px] font-medium tracking-[0.18em] uppercase transition-all duration-400",
                  i === active
                    ? "border-transparent bg-cream-50 text-cocoa-900 shadow-[0_10px_30px_-12px_rgba(0,0,0,0.6)]"
                    : "border-cream-100/20 text-cream-200/70 hover:border-cream-100/45 hover:text-cream-50",
                )}
              >
                {m.name}
              </button>
            ))}
          </div>
        </Reveal>

        {/* panel */}
        <div className="mt-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <Reveal key={`img-${cat.id}`} className="relative">
            <div className="relative">
              <Img
                src={cat.image}
                alt={cat.name}
                ratio="aspect-[4/5] lg:aspect-[3/4]"
                className="rounded-[1.75rem] border border-cream-100/10"
                imgClassName="hover:scale-[1.05]"
              />
              <div className="pointer-events-none absolute inset-0 rounded-[1.75rem] bg-gradient-to-t from-cocoa-900/75 via-transparent to-transparent" />
              <div className="absolute right-5 bottom-5 left-5 flex items-end justify-between gap-4">
                <div>
                  <p className="text-[10px] tracking-[0.3em] text-cream-200/70 uppercase">
                    {cat.unit}
                  </p>
                  <p className="font-serif text-5xl leading-none text-cream-50">
                    {cat.price}
                  </p>
                </div>
                <span className="rounded-full border border-cream-100/25 bg-cocoa-900/50 px-4 py-2 text-[10px] tracking-[0.16em] text-cream-100 uppercase backdrop-blur-md">
                  {cat.lead}
                </span>
              </div>
            </div>
          </Reveal>

          <div key={`copy-${cat.id}`}>
            <Reveal>
              <h3 className="font-serif text-4xl leading-tight text-cream-50 sm:text-5xl">
                {cat.name}
              </h3>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed font-light text-cream-200/70">
                {cat.blurb}
              </p>
            </Reveal>

            <ul className="mt-9 divide-y divide-cream-100/10 border-y border-cream-100/10">
              {cat.items.map((item, i) => (
                <Reveal as="li" key={item.name} delay={i * 70}>
                  <div className="group flex items-baseline gap-4 py-5 transition-colors duration-300">
                    <div className="min-w-0 flex-1">
                      <p className="font-serif text-xl text-cream-50 transition-colors duration-300 group-hover:text-gold-400">
                        {item.name}
                      </p>
                      <p className="mt-1 text-[13.5px] leading-relaxed font-light text-cream-200/55">
                        {item.note}
                      </p>
                    </div>
                    <span className="hidden flex-1 translate-y-[-3px] border-b border-dotted border-cream-100/20 sm:block" />
                    <span className="font-serif shrink-0 text-lg text-gold-400">
                      {item.price}
                    </span>
                  </div>
                </Reveal>
              ))}
            </ul>

            <Reveal delay={80}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#order"
                  className="group inline-flex items-center gap-3 rounded-full bg-cream-50 px-7 py-3.5 text-[11px] font-medium tracking-[0.22em] text-cocoa-900 uppercase transition-all duration-500 hover:bg-gold-400"
                >
                  Enquire about {cat.name.split(" ").slice(-1)[0]}
                  <svg className="h-3 w-3 transition-transform duration-500 group-hover:translate-x-1" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.4">
                    <path d="M1 6h9M6.5 2l4 4-4 4" />
                  </svg>
                </a>
                <p className="text-[11px] tracking-[0.14em] text-cream-200/45 uppercase">
                  Allergen &amp; vegan options available
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
