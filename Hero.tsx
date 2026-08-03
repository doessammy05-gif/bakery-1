import { useEffect, useState } from "react";
import { IMG } from "@/data";
import { Img, Stars } from "@/components/ui";

const MARQUEE = [
  "Custom Celebration Cakes",
  "Wedding Tiers",
  "Viennoiserie at 6am",
  "Sugar Florals",
  "Dessert Tables",
  "Single-Origin Chocolate",
  "Seasonal Fruit",
  "Hand-Piped Everything",
];

export function Hero() {
  const [y, setY] = useState(0);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => setY(window.scrollY));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section id="top" className="paper-dark relative isolate overflow-hidden">
      {/* backdrop photo */}
      <div className="absolute inset-0 -z-10">
        <img
          src={IMG.heroCake}
          alt="Signature three-layer celebration cake with berries and edible flowers"
          fetchPriority="high"
          decoding="async"
          className="ken h-full w-full object-cover object-center opacity-[0.55]"
          style={{ transform: `translate3d(0, ${y * 0.18}px, 0)` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-cocoa-900/85 via-cocoa-900/60 to-cocoa-900/95" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_45%,transparent,rgba(39,27,21,0.75))]" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-center px-5 pt-32 pb-16 sm:px-8 lg:pt-36">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
          {/* copy */}
          <div>
            <p className="inline-flex items-center gap-3 rounded-full border border-cream-100/20 bg-cream-50/5 px-4 py-2 text-[10px] tracking-[0.3em] text-cream-200/80 uppercase backdrop-blur-sm">
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-terra-400 opacity-75" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-terra-400" />
              </span>
              Taking orders for next month
            </p>

            <h1 className="mt-7 max-w-3xl">
              <span className="font-script block text-5xl leading-[0.95] text-gold-400 sm:text-6xl lg:text-7xl">
                Baked with
              </span>
              <span className="font-serif -mt-2 block text-[3.6rem] leading-[0.92] font-light text-cream-50 sm:text-7xl lg:text-[7.5rem]">
                OBSESSION
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-relaxed font-light text-cream-100/75 sm:text-lg">
              Flour &amp; Fire is a two-room atelier where Chef{" "}
              <span className="text-cream-50">Amelia Novak</span> makes far
              fewer cakes than she could — because each one gets her whole
              attention, her best butter, and about four more hours than it
              strictly needs.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#order"
                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-terra-600 px-9 py-4 text-[11px] font-medium tracking-[0.24em] text-cream-50 uppercase shadow-[0_18px_45px_-16px_rgba(192,105,63,0.9)] transition-all duration-500 hover:bg-terra-500"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-cream-50/25 to-transparent transition-transform duration-[900ms] group-hover:translate-x-full" />
                <span className="relative">Order Now</span>
                <svg className="relative h-3 w-3 transition-transform duration-500 group-hover:translate-x-1" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.4">
                  <path d="M1 6h9M6.5 2l4 4-4 4" />
                </svg>
              </a>
              <a
                href="#menu"
                className="inline-flex items-center gap-3 rounded-full border border-cream-100/25 px-8 py-4 text-[11px] font-medium tracking-[0.24em] text-cream-100 uppercase transition-all duration-500 hover:border-cream-100/60 hover:bg-cream-50/5"
              >
                See the Menu
              </a>
            </div>

            <div className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-5">
              <div className="flex items-center gap-3">
                <Stars value={5} size={15} />
                <span className="text-xs tracking-wide text-cream-200/70">
                  4.9 · 432 reviews
                </span>
              </div>
              <Divider />
              <Stat value="1,800+" label="cakes made" />
              <Divider />
              <Stat value="25 mi" label="delivery radius" />
            </div>
          </div>

          {/* photo cluster */}
          <div className="relative hidden lg:block">
            <div
              className="relative"
              style={{ transform: `translate3d(0, ${y * -0.05}px, 0)` }}
            >
              <Img
                src={IMG.heroSlice}
                alt="Layered strawberry cake slices on a dessert table"
                ratio="aspect-[4/5]"
                priority
                className="rounded-t-[999px] border border-cream-100/15 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.8)]"
                imgClassName="hover:scale-[1.05]"
              />
              <div className="animate-float-slow absolute -bottom-10 -left-16 w-52 rotate-[-6deg]">
                <Img
                  src={IMG.heroPastry}
                  alt="Chocolate and pistachio croissants on a tray"
                  ratio="aspect-square"
                  className="rounded-lg border-4 border-cream-50/90 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.7)]"
                />
              </div>
              <div className="absolute -top-8 -right-6 flex h-28 w-28 items-center justify-center rounded-full border border-gold-400/40 bg-cocoa-900/70 text-center backdrop-blur-md">
                <span className="font-serif text-[13px] leading-tight text-gold-400">
                  Est.
                  <br />
                  <span className="text-2xl">2014</span>
                  <br />
                  <span className="text-[9px] tracking-[0.2em] uppercase">
                    Kilnwood
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* marquee */}
      <div className="relative border-t border-cream-100/10 bg-cocoa-900/60 py-4 backdrop-blur-sm">
        <div className="animate-marquee flex w-max gap-10 whitespace-nowrap">
          {[...MARQUEE, ...MARQUEE].map((m, i) => (
            <span
              key={i}
              className="flex items-center gap-10 text-[10px] tracking-[0.35em] text-cream-200/45 uppercase"
            >
              {m}
              <span className="text-terra-400">✦</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Divider() {
  return <span className="hidden h-8 w-px bg-cream-100/15 sm:block" />;
}

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <p className="font-serif text-2xl text-cream-50">{value}</p>
      <p className="text-[10px] tracking-[0.24em] text-cream-200/55 uppercase">
        {label}
      </p>
    </div>
  );
}
