import { useMemo, useState } from "react";
import { FILLINGS, FINISHES, FLAVORS, SIZES } from "@/data";
import { Eyebrow, Reveal, SectionHeading } from "@/components/ui";
import { cn } from "@/utils/cn";

const EXTRAS = [
  { id: "florals", name: "Fresh market florals", price: 35 },
  { id: "gold", name: "Edible 24k gold leaf", price: 25 },
  { id: "plaque", name: "Hand-lettered plaque", price: 8 },
  { id: "candles", name: "Beeswax taper candles", price: 12 },
];

export function CakeBuilder({ onSend }: { onSend: (summary: string) => void }) {
  const [flavor, setFlavor] = useState(FLAVORS[0].id);
  const [filling, setFilling] = useState(FILLINGS[0].id);
  const [size, setSize] = useState(8);
  const [tiers, setTiers] = useState(1);
  const [finish, setFinish] = useState(FINISHES[0].id);
  const [extras, setExtras] = useState<string[]>([]);
  const [sent, setSent] = useState(false);

  const f = FLAVORS.find((x) => x.id === flavor)!;
  const fi = FILLINGS.find((x) => x.id === filling)!;
  const s = SIZES.find((x) => x.id === size)!;
  const fin = FINISHES.find((x) => x.id === finish)!;

  const { total, serves, lines } = useMemo(() => {
    const tierMult = 1 + (tiers - 1) * 0.74;
    const base = Math.round(s.price * tierMult);
    const flavorCost = f.price * tiers;
    const fillCost = fi.price * tiers;
    const finishCost = Math.round(fin.price * (1 + (tiers - 1) * 0.6));
    const extrasCost = extras.reduce(
      (a, id) => a + (EXTRAS.find((e) => e.id === id)?.price ?? 0),
      0,
    );
    const lo = parseInt(s.serves.split("–")[0], 10);
    const hi = parseInt(s.serves.split("–")[1], 10);
    const mult = tiers === 1 ? 1 : tiers === 2 ? 1.8 : 2.6;
    return {
      total: base + flavorCost + fillCost + finishCost + extrasCost,
      serves: `${Math.round(lo * mult)}–${Math.round(hi * mult)}`,
      lines: [
        { label: `${s.label} base × ${tiers} tier${tiers > 1 ? "s" : ""}`, v: base },
        { label: f.name, v: flavorCost },
        { label: fi.name, v: fillCost },
        { label: fin.name, v: finishCost },
        ...(extrasCost ? [{ label: `Extras (${extras.length})`, v: extrasCost }] : []),
      ],
    };
  }, [s, f, fi, fin, tiers, extras]);

  const toggleExtra = (id: string) =>
    setExtras((v) => (v.includes(id) ? v.filter((x) => x !== id) : [...v, id]));

  const send = () => {
    const summary = [
      `CAKE BUILDER DESIGN`,
      `• Size: ${s.label} round, ${tiers} tier${tiers > 1 ? "s" : ""} (serves ~${serves})`,
      `• Flavour: ${f.name}`,
      `• Filling: ${fi.name}`,
      `• Finish: ${fin.name}`,
      extras.length
        ? `• Extras: ${extras.map((id) => EXTRAS.find((e) => e.id === id)!.name).join(", ")}`
        : `• Extras: none`,
      `• Estimated total: $${total}`,
      ``,
      `Anything else you'd like Amelia to know? `,
    ].join("\n");
    onSend(summary);
    setSent(true);
    setTimeout(() => setSent(false), 2600);
  };

  return (
    <section id="builder" className="paper relative overflow-clip py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-terra-500/30 to-transparent" />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="text-center">
          <Eyebrow className="justify-center">Interactive · Estimate</Eyebrow>
          <SectionHeading
            script="Play with it"
            title="Build your cake"
            intro="Move the pieces around and watch the number move with you. It's a real estimate — the one Amelia quotes from, before design consults and delivery."
          />
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-[1fr_1.35fr]">
          {/* PREVIEW */}
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <div className="grain-soft relative overflow-hidden rounded-[1.75rem] border border-cocoa-900/8 bg-gradient-to-b from-cream-50 to-cream-200/80 p-8">
              <CakeSVG
                tiers={tiers}
                color={f.swatch}
                finish={finish}
                extras={extras}
              />

              <div className="mt-6 text-center">
                <p className="text-[10px] tracking-[0.3em] text-cocoa-600/60 uppercase">
                  Estimated total
                </p>
                <p className="font-serif mt-1 text-6xl leading-none text-cocoa-900 tabular-nums">
                  ${total}
                </p>
                <p className="mt-2 text-[12.5px] font-light text-cocoa-600">
                  serves approximately{" "}
                  <span className="text-terra-600">{serves} guests</span>
                </p>
              </div>

              <ul className="mt-6 space-y-1.5 border-t border-cocoa-900/8 pt-5">
                {lines.map((l) => (
                  <li
                    key={l.label}
                    className="flex items-baseline gap-3 text-[12.5px] font-light text-cocoa-600"
                  >
                    <span className="truncate">{l.label}</span>
                    <span className="flex-1 border-b border-dotted border-cocoa-900/15" />
                    <span className="tabular-nums">
                      {l.v === 0 ? "incl." : `+$${l.v}`}
                    </span>
                  </li>
                ))}
              </ul>

              <button
                onClick={send}
                className={cn(
                  "group mt-6 flex w-full items-center justify-center gap-3 rounded-full px-6 py-4 text-[11px] font-medium tracking-[0.22em] uppercase transition-all duration-500",
                  sent
                    ? "bg-sage-500 text-cream-50"
                    : "bg-terra-600 text-cream-50 hover:bg-terra-700",
                )}
              >
                {sent ? "Added to your enquiry ↓" : "Send this to the order form"}
              </button>
              <p className="mt-3 text-center text-[10.5px] leading-relaxed font-light text-cocoa-600/60">
                Estimates exclude delivery &amp; bespoke sugar work. Amelia
                confirms every quote personally within 24 hours.
              </p>
            </div>
          </Reveal>

          {/* CONTROLS */}
          <div className="space-y-5">
            <Reveal>
              <Panel step="01" title="Size & tiers">
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {SIZES.map((o) => (
                    <button
                      key={o.id}
                      onClick={() => setSize(o.id)}
                      className={cn(
                        "rounded-xl border p-3.5 text-left transition-all duration-400",
                        size === o.id
                          ? "border-terra-500 bg-terra-500/8 shadow-[0_10px_25px_-16px_rgba(192,105,63,0.9)]"
                          : "border-cocoa-900/10 hover:border-terra-400/50",
                      )}
                    >
                      <span className="font-serif block text-2xl text-cocoa-900">
                        {o.label}
                      </span>
                      <span className="text-[10px] tracking-[0.14em] text-cocoa-600/65 uppercase">
                        {o.serves} pp
                      </span>
                    </button>
                  ))}
                </div>

                <div className="mt-5">
                  <div className="flex items-center justify-between">
                    <span className="text-[10.5px] tracking-[0.2em] text-cocoa-600 uppercase">
                      Tiers
                    </span>
                    <span className="font-serif text-lg text-terra-600">
                      {tiers}
                    </span>
                  </div>
                  <div className="mt-2 flex gap-2">
                    {[1, 2, 3].map((t) => (
                      <button
                        key={t}
                        onClick={() => setTiers(t)}
                        className={cn(
                          "flex-1 rounded-lg border py-2.5 text-[11px] tracking-[0.16em] uppercase transition-all duration-400",
                          tiers === t
                            ? "border-transparent bg-cocoa-900 text-cream-50"
                            : "border-cocoa-900/10 text-cocoa-600 hover:border-terra-400/50",
                        )}
                      >
                        {t} tier{t > 1 ? "s" : ""}
                      </button>
                    ))}
                  </div>
                </div>
              </Panel>
            </Reveal>

            <Reveal delay={60}>
              <Panel step="02" title="Flavour">
                <div className="grid gap-2 sm:grid-cols-2">
                  {FLAVORS.map((o) => (
                    <button
                      key={o.id}
                      onClick={() => setFlavor(o.id)}
                      className={cn(
                        "flex items-center gap-3 rounded-xl border p-3 text-left transition-all duration-400",
                        flavor === o.id
                          ? "border-terra-500 bg-terra-500/8"
                          : "border-cocoa-900/10 hover:border-terra-400/50",
                      )}
                    >
                      <span
                        className="h-8 w-8 shrink-0 rounded-full ring-2 ring-cream-50 ring-offset-1 ring-offset-cocoa-900/10"
                        style={{ background: o.swatch }}
                      />
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-[13.5px] text-cocoa-800">
                          {o.name}
                        </span>
                        <span className="text-[10.5px] text-cocoa-600/60">
                          {o.price ? `+$${o.price}/tier` : "included"}
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
              </Panel>
            </Reveal>

            <Reveal delay={110}>
              <Panel step="03" title="Filling">
                <div className="flex flex-wrap gap-2">
                  {FILLINGS.map((o) => (
                    <button
                      key={o.id}
                      onClick={() => setFilling(o.id)}
                      className={cn(
                        "rounded-full border px-4 py-2.5 text-[12px] transition-all duration-400",
                        filling === o.id
                          ? "border-transparent bg-cocoa-900 text-cream-50"
                          : "border-cocoa-900/12 text-cocoa-700 hover:border-terra-400/60",
                      )}
                    >
                      {o.name}
                      <span
                        className={cn(
                          "ml-2 text-[10px]",
                          filling === o.id ? "text-gold-400" : "text-cocoa-600/50",
                        )}
                      >
                        {o.price ? `+$${o.price}` : "—"}
                      </span>
                    </button>
                  ))}
                </div>
              </Panel>
            </Reveal>

            <Reveal delay={150}>
              <Panel step="04" title="Finish & extras">
                <div className="grid gap-2 sm:grid-cols-2">
                  {FINISHES.map((o) => (
                    <button
                      key={o.id}
                      onClick={() => setFinish(o.id)}
                      className={cn(
                        "rounded-xl border p-3.5 text-left transition-all duration-400",
                        finish === o.id
                          ? "border-terra-500 bg-terra-500/8"
                          : "border-cocoa-900/10 hover:border-terra-400/50",
                      )}
                    >
                      <span className="flex items-baseline justify-between gap-2">
                        <span className="text-[13.5px] text-cocoa-800">
                          {o.name}
                        </span>
                        <span className="text-[11px] text-terra-600 tabular-nums">
                          {o.price ? `+$${o.price}` : "—"}
                        </span>
                      </span>
                      <span className="mt-1 block text-[11px] font-light text-cocoa-600/65">
                        {o.hint}
                      </span>
                    </button>
                  ))}
                </div>

                <div className="mt-4 flex flex-wrap gap-2">
                  {EXTRAS.map((e) => (
                    <button
                      key={e.id}
                      onClick={() => toggleExtra(e.id)}
                      className={cn(
                        "flex items-center gap-2 rounded-full border px-4 py-2.5 text-[12px] transition-all duration-400",
                        extras.includes(e.id)
                          ? "border-gold-500 bg-gold-400/15 text-cocoa-900"
                          : "border-cocoa-900/12 text-cocoa-700 hover:border-gold-500/60",
                      )}
                    >
                      <span
                        className={cn(
                          "flex h-4 w-4 items-center justify-center rounded-full border text-[8px]",
                          extras.includes(e.id)
                            ? "border-gold-500 bg-gold-500 text-cocoa-900"
                            : "border-cocoa-900/25",
                        )}
                      >
                        {extras.includes(e.id) ? "✓" : ""}
                      </span>
                      {e.name}
                      <span className="text-[10px] text-cocoa-600/55">
                        +${e.price}
                      </span>
                    </button>
                  ))}
                </div>
              </Panel>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

function Panel({
  step,
  title,
  children,
}: {
  step: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl border border-cocoa-900/8 bg-cream-50/70 p-6 sm:p-7">
      <div className="mb-5 flex items-center gap-3">
        <span className="font-serif text-[11px] tracking-[0.2em] text-terra-500">
          {step}
        </span>
        <span className="h-px flex-1 bg-cocoa-900/10" />
        <h3 className="font-serif text-xl text-cocoa-900">{title}</h3>
      </div>
      {children}
    </div>
  );
}

/* --------------------------- SVG cake preview --------------------------- */

function CakeSVG({
  tiers,
  color,
  finish,
  extras,
}: {
  tiers: number;
  color: string;
  finish: string;
  extras: string[];
}) {
  const widths = [138, 104, 74];
  const heights = [58, 50, 42];
  const baseY = 214;

  const layers = Array.from({ length: tiers }).map((_, i) => {
    const idx = tiers - 1 - i; // bottom-up
    const w = widths[i];
    const h = heights[i];
    const y = baseY - heights.slice(0, i + 1).reduce((a, b) => a + b, 0) - i * 2;
    return { w, h, y, idx };
  });

  return (
    <svg
      viewBox="0 0 260 250"
      className="mx-auto h-64 w-full max-w-[300px]"
      aria-label={`Preview of a ${tiers} tier cake`}
    >
      <defs>
        <linearGradient id="cakeShade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#000" stopOpacity="0.18" />
          <stop offset="35%" stopColor="#fff" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#000" stopOpacity="0.22" />
        </linearGradient>
        <linearGradient id="gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e8cd8a" />
          <stop offset="100%" stopColor="#b8912f" />
        </linearGradient>
        <filter id="soft" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>

      {/* shadow */}
      <ellipse cx="130" cy="228" rx="96" ry="12" fill="#3b2a21" opacity="0.18" filter="url(#soft)" />

      {/* stand */}
      <rect x="46" y="216" width="168" height="7" rx="3.5" fill="#c9b596" />
      <path d="M118 223h24v10h-24z" fill="#bda98a" />
      <ellipse cx="130" cy="236" rx="34" ry="6" fill="#c9b596" />

      {layers.map((l, i) => (
        <g
          key={i}
          style={{
            transition: "all 600ms cubic-bezier(0.22,1,0.36,1)",
          }}
        >
          <rect
            x={130 - l.w / 2}
            y={l.y}
            width={l.w}
            height={l.h}
            rx="7"
            fill={color}
          />
          <rect
            x={130 - l.w / 2}
            y={l.y}
            width={l.w}
            height={l.h}
            rx="7"
            fill="url(#cakeShade)"
          />
          <ellipse cx="130" cy={l.y + 2} rx={l.w / 2} ry="8" fill={color} />
          <ellipse
            cx="130"
            cy={l.y + 2}
            rx={l.w / 2}
            ry="8"
            fill="#fff"
            opacity="0.16"
          />

          {/* finish detailing */}
          {finish === "textured" &&
            Array.from({ length: Math.round(l.w / 16) }).map((_, k) => (
              <path
                key={k}
                d={`M${130 - l.w / 2 + 8 + k * 16} ${l.y + 12} q6 8 0 16 q-6 8 0 16`}
                stroke="#fff"
                strokeOpacity="0.28"
                strokeWidth="3"
                fill="none"
                strokeLinecap="round"
              />
            ))}
          {finish === "florals" &&
            Array.from({ length: Math.round(l.w / 26) }).map((_, k) => (
              <g key={k} transform={`translate(${130 - l.w / 2 + 14 + k * 26} ${l.y + l.h - 16})`}>
                <circle r="5.5" fill="#f6e2e6" opacity="0.95" />
                <circle r="2.2" fill="#d98a9e" />
                <circle cx="7" cy="-6" r="3" fill="#a8b98a" />
              </g>
            ))}
          {finish === "gilded" && (
            <>
              <rect
                x={130 - l.w / 2}
                y={l.y + l.h * 0.35}
                width={l.w}
                height={l.h * 0.3}
                fill="url(#gold)"
                opacity="0.5"
              />
              {Array.from({ length: 4 }).map((_, k) => (
                <circle
                  key={k}
                  cx={130 - l.w / 2 + 14 + k * (l.w / 4)}
                  cy={l.y + l.h * 0.72}
                  r="3.4"
                  fill="url(#gold)"
                />
              ))}
            </>
          )}
          {/* drip */}
          <path
            d={`M${130 - l.w / 2} ${l.y + 6} q${l.w * 0.14} 14 ${l.w * 0.28} 2 q${l.w * 0.14} 16 ${l.w * 0.28} 1 q${l.w * 0.14} 14 ${l.w * 0.28} 2 q${l.w * 0.1} 12 ${l.w * 0.16} 0 L${130 + l.w / 2} ${l.y + 4} L${130 - l.w / 2} ${l.y + 4} z`}
            fill="#fff"
            opacity="0.42"
          />
        </g>
      ))}

      {/* top decor */}
      {extras.includes("florals") && (
        <g transform={`translate(130 ${layers[layers.length - 1].y - 4})`}>
          {[-16, 0, 16].map((dx, i) => (
            <g key={i} transform={`translate(${dx} ${i === 1 ? -8 : 0})`}>
              <circle r="7" fill="#f3dfe4" />
              <circle r="3" fill="#cf7f92" />
              <ellipse cx="8" cy="4" rx="6" ry="3" fill="#8fa276" transform="rotate(20)" />
            </g>
          ))}
        </g>
      )}
      {extras.includes("candles") &&
        [-22, -8, 8, 22].map((dx, i) => {
          const topY = layers[layers.length - 1].y - 6;
          return (
            <g key={i} transform={`translate(${130 + dx} ${topY})`}>
              <rect x="-2" y="-26" width="4" height="26" rx="2" fill="#f2e6cd" />
              <ellipse cx="0" cy="-30" rx="3" ry="5.5" fill="#f3a63b">
                <animate
                  attributeName="ry"
                  values="5.5;7;5.5"
                  dur={`${1 + i * 0.2}s`}
                  repeatCount="indefinite"
                />
              </ellipse>
            </g>
          );
        })}
      {extras.includes("plaque") && (
        <g transform={`translate(130 ${baseY - 34})`}>
          <rect x="-30" y="-9" width="60" height="18" rx="9" fill="#faf3e7" opacity="0.95" />
          <text
            x="0"
            y="4"
            textAnchor="middle"
            fontSize="8"
            fill="#a6512f"
            fontFamily="Cormorant Garamond, serif"
            letterSpacing="1"
          >
            with love
          </text>
        </g>
      )}
      {extras.includes("gold") &&
        Array.from({ length: 9 }).map((_, i) => (
          <circle
            key={i}
            cx={80 + ((i * 37) % 100)}
            cy={layers[Math.min(i % tiers, tiers - 1)].y + 20 + (i % 3) * 9}
            r={1.6 + (i % 3) * 0.7}
            fill="url(#gold)"
            opacity="0.9"
          />
        ))}
    </svg>
  );
}
