import { IMG } from "@/data";
import { Eyebrow, Img, Reveal, SectionHeading } from "@/components/ui";

const PILLARS = [
  {
    n: "01",
    title: "Butter first, always",
    body: "European cultured butter at 84% fat, from one Jersey herd two counties over. It costs more. It is not negotiable.",
  },
  {
    n: "02",
    title: "Slow, then slower",
    body: "Doughs rest overnight. Ganache cures 12 hours. Nothing here is faster than it should be — that's the whole point.",
  },
  {
    n: "03",
    title: "Only what's ripe",
    body: "The seasonal menu changes because the market changes. I don't force strawberries in February and I never will.",
  },
];

const TIMELINE = [
  { year: "2008", text: "Grand Diplôme, Le Cordon Bleu — Paris" },
  { year: "2010", text: "Commis pâtissier, Maison Lévesque (1★)" },
  { year: "2013", text: "Head of Pastry, The Aubergine Room" },
  { year: "2014", text: "Opened the Kilnwood atelier — two rooms, one oven" },
  { year: "2021", text: "Named Regional Pastry Chef of the Year" },
];

export function About() {
  return (
    <section id="about" className="paper relative overflow-hidden py-24 sm:py-32">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* images */}
          <Reveal className="relative">
            <div className="relative">
              <Img
                src={IMG.chef}
                alt="Chef Amelia Novak in her whites presenting a tray of pastries"
                ratio="aspect-[4/5]"
                className="rounded-[2rem] shadow-[0_40px_80px_-40px_rgba(59,42,33,0.6)]"
                imgClassName="hover:scale-[1.04]"
              />
              <div className="absolute -right-4 -bottom-10 w-40 sm:-right-8 sm:w-56">
                <Img
                  src={IMG.chefHands}
                  alt="Hands piping crème into éclairs"
                  ratio="aspect-[5/4]"
                  className="rounded-xl border-[6px] border-cream-100 shadow-[0_30px_60px_-25px_rgba(59,42,33,0.7)]"
                />
              </div>
              <div className="animate-spin-slow absolute -top-8 -left-6 hidden h-32 w-32 sm:block">
                <svg viewBox="0 0 100 100" className="h-full w-full text-terra-600/70">
                  <defs>
                    <path
                      id="circlePath"
                      d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0"
                      fill="none"
                    />
                  </defs>
                  <text fontSize="9.2" letterSpacing="3.4" fill="currentColor">
                    <textPath href="#circlePath">
                      LE CORDON BLEU · PARIS · GRAND DIPLÔME ·
                    </textPath>
                  </text>
                </svg>
              </div>
            </div>
          </Reveal>

          {/* copy */}
          <div>
            <Reveal>
              <Eyebrow>The Chef</Eyebrow>
              <SectionHeading
                align="left"
                script="Amelia Novak"
                title={
                  <>
                    I burnt the first
                    <br className="hidden sm:block" /> four hundred.
                  </>
                }
              />
            </Reveal>

            <Reveal delay={80}>
              <div className="mt-7 space-y-5 text-[15px] leading-[1.85] font-light text-cocoa-600 sm:text-base">
                <p>
                  My grandmother's kitchen had one oven with a broken
                  thermostat and a tin of scorched madeleines she refused to
                  throw out. "So you remember," she said. I remembered. I also
                  became insufferable about temperature.
                </p>
                <p>
                  Paris came next — the{" "}
                  <span className="text-cocoa-800 underline decoration-terra-400/60 decoration-1 underline-offset-4">
                    Grand Diplôme at Le Cordon Bleu
                  </span>
                  , then six years in restaurant pastry where I learned that
                  precision isn't cold. It's the warmest thing you can offer
                  someone: the promise that their day will not be ruined by
                  your cake.
                </p>
                <p>
                  In 2014 I stopped cooking for critics and started cooking for
                  birthdays. Flour &amp; Fire takes a limited number of orders
                  each week. Not scarcity marketing — just the honest maximum of
                  one obsessive person and a very good oven.
                </p>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <figure className="mt-9 border-l-2 border-terra-500/40 pl-6">
                <blockquote className="font-serif text-2xl leading-snug text-cocoa-800 italic sm:text-[1.7rem]">
                  “A cake is a promise you make to a room full of people who
                  are about to sing.”
                </blockquote>
                <figcaption className="mt-3 font-script text-2xl text-terra-500">
                  Amelia
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>

        {/* pillars */}
        <div className="mt-24 grid gap-5 md:grid-cols-3">
          {PILLARS.map((p, i) => (
            <Reveal key={p.n} delay={i * 90}>
              <article className="group h-full rounded-2xl border border-cocoa-900/8 bg-cream-50/70 p-8 transition-all duration-500 hover:-translate-y-1.5 hover:border-terra-400/40 hover:bg-cream-50 hover:shadow-[0_30px_60px_-35px_rgba(59,42,33,0.55)]">
                <span className="font-serif text-4xl text-terra-500/35 transition-colors duration-500 group-hover:text-terra-500/70">
                  {p.n}
                </span>
                <h3 className="font-serif mt-4 text-2xl text-cocoa-900">
                  {p.title}
                </h3>
                <p className="mt-3 text-[14.5px] leading-relaxed font-light text-cocoa-600">
                  {p.body}
                </p>
              </article>
            </Reveal>
          ))}
        </div>

        {/* timeline */}
        <Reveal delay={60}>
          <div className="mt-20 rounded-2xl border border-cocoa-900/8 bg-cocoa-900/[0.03] p-8 sm:p-10">
            <Eyebrow>Training &amp; Kitchens</Eyebrow>
            <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
              {TIMELINE.map((t, i) => (
                <li key={t.year} className="relative lg:pr-4">
                  <span className="font-serif text-3xl text-terra-500">
                    {t.year}
                  </span>
                  <span className="mt-3 mb-3 hidden h-px w-full bg-gradient-to-r from-terra-500/50 to-transparent lg:block" />
                  <p className="mt-2 text-[13.5px] leading-relaxed font-light text-cocoa-600 lg:mt-0">
                    {t.text}
                  </p>
                  {i < TIMELINE.length - 1 && (
                    <span className="absolute top-4 -right-2 hidden text-terra-400/50 lg:block">
                      ✦
                    </span>
                  )}
                </li>
              ))}
            </ol>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
