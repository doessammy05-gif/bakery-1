import { useState } from "react";
import { DELIVERY_ZONES } from "@/data";
import { Monogram } from "@/components/Nav";
import { Eyebrow, Reveal } from "@/components/ui";
import { cn } from "@/utils/cn";

const SOCIALS = [
  {
    name: "Instagram",
    handle: "@flourandfire",
    path: "M12 2.2c3.2 0 3.6 0 4.9.07 1.2.05 1.8.25 2.2.42.6.22 1 .48 1.4.9.4.4.68.8.9 1.4.17.4.37 1 .42 2.2.06 1.3.07 1.7.07 4.9s0 3.6-.07 4.9c-.05 1.2-.25 1.8-.42 2.2-.22.6-.5 1-.9 1.4-.4.4-.8.68-1.4.9-.4.17-1 .37-2.2.42-1.3.06-1.7.07-4.9.07s-3.6 0-4.9-.07c-1.2-.05-1.8-.25-2.2-.42-.6-.22-1-.5-1.4-.9-.4-.4-.68-.8-.9-1.4-.17-.4-.37-1-.42-2.2C2.2 15.6 2.2 15.2 2.2 12s0-3.6.07-4.9c.05-1.2.25-1.8.42-2.2.22-.6.5-1 .9-1.4.4-.4.8-.68 1.4-.9.4-.17 1-.37 2.2-.42C8.4 2.2 8.8 2.2 12 2.2zm0 3.2a6.6 6.6 0 100 13.2 6.6 6.6 0 000-13.2zm0 10.9a4.3 4.3 0 110-8.6 4.3 4.3 0 010 8.6zm8.4-11.2a1.55 1.55 0 11-3.1 0 1.55 1.55 0 013.1 0z",
  },
  {
    name: "Pinterest",
    handle: "/flourandfire",
    path: "M12 2a10 10 0 00-3.6 19.3c-.09-.8-.16-2 .03-2.9l1.2-5.1s-.3-.6-.3-1.5c0-1.4.8-2.5 1.9-2.5.9 0 1.3.66 1.3 1.45 0 .9-.56 2.2-.85 3.4-.24 1 .5 1.9 1.5 1.9 1.85 0 3.1-2.4 3.1-5.2 0-2.15-1.45-3.75-4.1-3.75-3 0-4.85 2.24-4.85 4.74 0 .86.25 1.47.65 1.94.18.22.2.3.14.55l-.2.8c-.06.25-.27.34-.5.25-1.4-.57-2.05-2.1-2.05-3.82 0-2.84 2.4-6.25 7.15-6.25 3.82 0 6.34 2.77 6.34 5.74 0 3.92-2.18 6.85-5.4 6.85-1.08 0-2.1-.58-2.45-1.25l-.66 2.63c-.24.9-.72 1.8-1.15 2.5A10 10 0 1012 2z",
  },
  {
    name: "TikTok",
    handle: "@flourandfire",
    path: "M16.6 5.82A5.2 5.2 0 0115.3 2h-3.4v13.6a2.9 2.9 0 11-2.06-2.78V9.3a6.3 6.3 0 105.36 6.23V9.05a8.5 8.5 0 004.95 1.58V7.2a5.1 5.1 0 01-3.55-1.38z",
  },
  {
    name: "Email",
    handle: "hello@flourandfire.co",
    path: "M2.5 5.5h19v13h-19v-13zm1.9 1.6L12 12.4l7.6-5.3H4.4zm15.2 9.8V8.9L12 14.4 4.4 8.9v8h15.2z",
  },
];

export function Footer() {
  const [zone, setZone] = useState(1);
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "error" | "done">("idle");

  const subscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[a-z]{2,}$/i.test(email.trim())) {
      setState("error");
      return;
    }
    setState("done");
  };

  return (
    <footer className="paper-dark relative overflow-hidden border-t border-cream-100/10">
      {/* delivery radius */}
      <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-24">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          <Reveal>
            <Eyebrow tone="cream">Where we deliver</Eyebrow>
            <h2 className="font-serif mt-4 text-4xl leading-tight text-cream-50 sm:text-5xl">
              25 miles from the
              <br />
              <span className="font-script text-gold-400">Kilnwood oven</span>
            </h2>
            <p className="mt-5 max-w-md text-[14.5px] leading-relaxed font-light text-cream-200/65">
              Cakes travel in a refrigerated van with a very careful driver.
              Beyond the outer ring? Ask anyway — for the right celebration we've
              driven further.
            </p>

            <ul className="mt-8 space-y-2">
              {DELIVERY_ZONES.map((z, i) => (
                <li key={z.name}>
                  <button
                    onMouseEnter={() => setZone(i)}
                    onFocus={() => setZone(i)}
                    onClick={() => setZone(i)}
                    className={cn(
                      "flex w-full items-center gap-4 rounded-xl border px-5 py-4 text-left transition-all duration-400",
                      zone === i
                        ? "border-gold-400/45 bg-cream-50/[0.06]"
                        : "border-cream-100/10 hover:border-cream-100/25",
                    )}
                  >
                    <span
                      className={cn(
                        "font-serif flex h-11 w-11 shrink-0 items-center justify-center rounded-full border text-[13px] transition-colors",
                        zone === i
                          ? "border-gold-400/60 bg-gold-400/15 text-gold-400"
                          : "border-cream-100/15 text-cream-200/60",
                      )}
                    >
                      {z.miles}mi
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-[14px] text-cream-50">
                        {z.name}
                      </span>
                      <span className="text-[11px] tracking-[0.16em] text-cream-200/45 uppercase">
                        {z.fee}
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={80}>
            <RadiusMap active={zone} />
          </Reveal>
        </div>
      </div>

      {/* newsletter */}
      <div className="relative border-y border-cream-100/10 bg-cocoa-900/40">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-14 sm:px-8 lg:grid-cols-2 lg:items-center">
          <div>
            <p className="font-script text-3xl text-gold-400">Once a month</p>
            <h3 className="font-serif mt-1 text-3xl text-cream-50">
              The Seasonal Letter
            </h3>
            <p className="mt-3 max-w-md text-[14px] leading-relaxed font-light text-cream-200/60">
              What's ripe, what's new in the case, and first access to holiday
              boxes before they sell out. One email. Never more.
            </p>
          </div>

          {state === "done" ? (
            <div className="flex items-center gap-4 rounded-xl border border-gold-400/35 bg-gold-400/10 px-6 py-5">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gold-400 text-cocoa-900">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M20 6L9 17l-5-5" />
                </svg>
              </span>
              <p className="text-[14px] font-light text-cream-100">
                You're on the list. Next letter goes out on the first Friday —
                there'll be canelés.
              </p>
            </div>
          ) : (
            <form onSubmit={subscribe} className="w-full">
              <div className="flex flex-col gap-3 sm:flex-row">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (state === "error") setState("idle");
                  }}
                  placeholder="your@email.com"
                  aria-label="Email address"
                  className={cn(
                    "flex-1 rounded-full border bg-cream-50/[0.06] px-6 py-4 text-[14px] text-cream-50 outline-none transition-all placeholder:text-cream-200/35 focus:border-gold-400/60 focus:bg-cream-50/10",
                    state === "error"
                      ? "border-terra-400"
                      : "border-cream-100/20",
                  )}
                />
                <button
                  type="submit"
                  className="rounded-full bg-cream-50 px-8 py-4 text-[11px] font-medium tracking-[0.22em] text-cocoa-900 uppercase transition-colors duration-500 hover:bg-gold-400"
                >
                  Subscribe
                </button>
              </div>
              {state === "error" && (
                <p className="mt-2 pl-2 text-[12px] text-terra-300">
                  That email doesn't look quite right.
                </p>
              )}
            </form>
          )}
        </div>
      </div>

      {/* bottom */}
      <div className="relative mx-auto max-w-7xl px-5 py-14 sm:px-8">
        <div className="grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <Monogram className="h-11 w-11 text-gold-400" />
              <span>
                <span className="font-serif block text-[15px] tracking-[0.26em] text-cream-50 uppercase">
                  Flour &amp; Fire
                </span>
                <span className="mt-1 block text-[9px] tracking-[0.4em] text-gold-400 uppercase">
                  Patisserie
                </span>
              </span>
            </div>
            <p className="font-script mt-5 text-3xl text-cream-100/80">
              Baked with Obsession.
            </p>
            <p className="mt-4 max-w-xs text-[13px] leading-relaxed font-light text-cream-200/50">
              14 Kiln Lane, Kilnwood
              <br />
              Wed–Sat 8am–4pm · Sun 9am–1pm
              <br />
              Closed Mondays (she's sleeping)
            </p>
          </div>

          <nav className="space-y-3">
            <p className="text-[10px] tracking-[0.28em] text-cream-200/40 uppercase">
              Explore
            </p>
            {[
              ["The Chef", "#about"],
              ["Menu & Pricing", "#menu"],
              ["Gallery", "#gallery"],
              ["Cake Builder", "#builder"],
              ["Reviews", "#reviews"],
              ["Order", "#order"],
            ].map(([l, h]) => (
              <a
                key={h}
                href={h}
                className="block text-[13.5px] font-light text-cream-100/70 transition-colors hover:text-gold-400"
              >
                {l}
              </a>
            ))}
          </nav>

          <div className="space-y-3">
            <p className="text-[10px] tracking-[0.28em] text-cream-200/40 uppercase">
              Follow along
            </p>
            {SOCIALS.map((s) => (
              <a
                key={s.name}
                href="#top"
                className="group flex items-center gap-3 text-[13.5px] font-light text-cream-100/70 transition-colors hover:text-gold-400"
              >
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-cream-100/15 transition-colors group-hover:border-gold-400/60">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d={s.path} />
                  </svg>
                </span>
                {s.handle}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-cream-100/10 pt-7 sm:flex-row">
          <p className="text-[11px] font-light text-cream-200/35">
            © {new Date().getFullYear()} Flour &amp; Fire Patisserie. All cakes
            reserved.
          </p>
          <p className="text-[11px] font-light text-cream-200/35">
            Photography is illustrative · Allergen info on request
          </p>
        </div>
      </div>
    </footer>
  );
}

/* --------------------------- Delivery radius map ------------------------ */

function RadiusMap({ active }: { active: number }) {
  const rings = [46, 86, 126, 168];
  const pins = [
    { x: 200, y: 128, label: "Kilnwood", ring: 0 },
    { x: 258, y: 92, label: "Old Town", ring: 1 },
    { x: 152, y: 176, label: "Riverbend", ring: 1 },
    { x: 292, y: 190, label: "Harlow Park", ring: 2 },
    { x: 110, y: 74, label: "Northgate", ring: 2 },
    { x: 330, y: 60, label: "Ashmere", ring: 3 },
    { x: 66, y: 208, label: "Weldon", ring: 3 },
  ];

  return (
    <div className="grain-soft relative overflow-hidden rounded-[1.75rem] border border-cream-100/12 bg-gradient-to-br from-cocoa-800 to-cocoa-900">
      <svg viewBox="0 0 400 280" className="h-full w-full">
        <defs>
          <pattern id="grid" width="26" height="26" patternUnits="userSpaceOnUse">
            <path d="M26 0H0v26" fill="none" stroke="#faf3e7" strokeOpacity="0.05" />
          </pattern>
          <radialGradient id="glow">
            <stop offset="0%" stopColor="#c0693f" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#c0693f" stopOpacity="0" />
          </radialGradient>
        </defs>

        <rect width="400" height="280" fill="url(#grid)" />

        {/* stylised roads / river */}
        <path
          d="M-10 226C70 200 120 236 190 206S310 140 420 168"
          stroke="#7d8a6a"
          strokeOpacity="0.35"
          strokeWidth="7"
          fill="none"
          strokeLinecap="round"
        />
        <path d="M0 96h400M0 178h400M132 0v280M286 0v280" stroke="#faf3e7" strokeOpacity="0.06" strokeWidth="2" />

        <circle cx="200" cy="128" r="150" fill="url(#glow)" />

        {rings.map((r, i) => (
          <circle
            key={r}
            cx="200"
            cy="128"
            r={r}
            fill="none"
            stroke={i === active ? "#d4b263" : "#faf3e7"}
            strokeOpacity={i === active ? 0.85 : 0.16}
            strokeWidth={i === active ? 1.8 : 1}
            strokeDasharray={i === 0 ? "0" : "5 6"}
            style={{ transition: "stroke 500ms, stroke-opacity 500ms" }}
          />
        ))}

        {/* animated pulse on active ring */}
        <circle
          cx="200"
          cy="128"
          r={rings[active]}
          fill="#d4b263"
          fillOpacity="0.05"
          style={{ transition: "r 600ms cubic-bezier(0.22,1,0.36,1)" }}
        />

        {pins.map((p) => {
          const on = p.ring <= active;
          return (
            <g key={p.label} style={{ transition: "opacity 400ms" }} opacity={on ? 1 : 0.32}>
              <circle
                cx={p.x}
                cy={p.y}
                r={p.ring === 0 ? 6 : 3.6}
                fill={p.ring === 0 ? "#c0693f" : on ? "#d4b263" : "#faf3e7"}
              />
              {p.ring === 0 && (
                <circle cx={p.x} cy={p.y} r="6" fill="none" stroke="#c0693f" strokeWidth="1.5">
                  <animate attributeName="r" values="6;18;6" dur="3s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.9;0;0.9" dur="3s" repeatCount="indefinite" />
                </circle>
              )}
              <text
                x={p.x + 10}
                y={p.y + 4}
                fontSize="9.5"
                fill="#faf3e7"
                fillOpacity={on ? 0.8 : 0.4}
                letterSpacing="0.8"
                fontFamily="Jost, sans-serif"
              >
                {p.label}
              </text>
            </g>
          );
        })}

        <g transform="translate(200 128)">
          <path
            d="M0-13c3 3.6 4.6 6.6 4.6 9.2A5.2 5.2 0 01-4.6-3.8C-4.6-6.4-3-9.4 0-13z"
            fill="#faf3e7"
            opacity="0.95"
          />
        </g>
      </svg>

      <div className="pointer-events-none absolute bottom-4 left-4 rounded-full border border-cream-100/15 bg-cocoa-900/70 px-4 py-2 text-[10px] tracking-[0.22em] text-cream-200/70 uppercase backdrop-blur-sm">
        {DELIVERY_ZONES[active].name} · {DELIVERY_ZONES[active].fee}
      </div>
    </div>
  );
}
