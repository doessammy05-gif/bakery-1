import { useEffect, useMemo, useState } from "react";
import { GALLERY, GALLERY_FILTERS, type GalleryItem } from "@/data";
import { Eyebrow, Img, Reveal, SectionHeading } from "@/components/ui";
import { cn } from "@/utils/cn";

export function Gallery() {
  const [filter, setFilter] = useState<string>("all");
  const [lightbox, setLightbox] = useState<number | null>(null);

  const items = useMemo(
    () => (filter === "all" ? GALLERY : GALLERY.filter((g) => g.cat === filter)),
    [filter],
  );

  const current: GalleryItem | null =
    lightbox !== null ? (items[lightbox] ?? null) : null;

  useEffect(() => {
    if (lightbox === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowRight")
        setLightbox((v) => ((v ?? 0) + 1) % items.length);
      if (e.key === "ArrowLeft")
        setLightbox((v) => ((v ?? 0) - 1 + items.length) % items.length);
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox, items.length]);

  return (
    <section id="gallery" className="paper relative overflow-hidden py-24 sm:py-32">
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal className="text-center">
          <Eyebrow className="justify-center">The Case</Eyebrow>
          <SectionHeading
            script="Look closely"
            title="Every crumb on record"
            intro="A working archive from the atelier — filter it, or just scroll and get hungry. Click anything to see it properly."
          />
        </Reveal>

        <Reveal delay={70}>
          <div className="mt-11 flex flex-wrap justify-center gap-2">
            {GALLERY_FILTERS.map((f) => {
              const count =
                f.id === "all"
                  ? GALLERY.length
                  : GALLERY.filter((g) => g.cat === f.id).length;
              return (
                <button
                  key={f.id}
                  onClick={() => {
                    setFilter(f.id);
                    setLightbox(null);
                  }}
                  className={cn(
                    "group relative overflow-hidden rounded-full border px-5 py-3 text-[10.5px] font-medium tracking-[0.2em] uppercase transition-all duration-400",
                    filter === f.id
                      ? "border-transparent bg-cocoa-900 text-cream-50 shadow-[0_12px_28px_-14px_rgba(39,27,21,0.9)]"
                      : "border-cocoa-900/15 text-cocoa-600 hover:border-terra-500/60 hover:text-terra-600",
                  )}
                >
                  {f.label}
                  <span
                    className={cn(
                      "ml-2 text-[9px] tabular-nums",
                      filter === f.id ? "text-gold-400" : "text-cocoa-600/45",
                    )}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-10 columns-2 gap-4 sm:gap-5 lg:columns-4">
          {items.map((item, i) => (
            <button
              key={item.id}
              onClick={() => setLightbox(i)}
              className="group mb-4 block w-full break-inside-avoid text-left sm:mb-5"
              style={{
                animation: `fadeUp 700ms cubic-bezier(0.22,1,0.36,1) ${Math.min(i, 12) * 45}ms both`,
              }}
            >
              <div className="relative overflow-hidden rounded-xl">
                <Img
                  src={item.src}
                  alt={item.title}
                  ratio={item.tall ? "aspect-[3/4]" : "aspect-square"}
                  imgClassName="group-hover:scale-[1.07]"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-cocoa-900/85 via-cocoa-900/10 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="pointer-events-none absolute inset-x-0 bottom-0 translate-y-3 p-4 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
                  <p className="text-[9px] tracking-[0.28em] text-gold-400 uppercase">
                    {item.cat}
                  </p>
                  <p className="font-serif mt-1 text-lg leading-tight text-cream-50">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-[11.5px] font-light text-cream-200/70">
                    {item.caption}
                  </p>
                </div>
                <span className="pointer-events-none absolute top-3 right-3 flex h-8 w-8 scale-75 items-center justify-center rounded-full bg-cream-50/90 text-cocoa-900 opacity-0 transition-all duration-500 group-hover:scale-100 group-hover:opacity-100">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.5">
                    <path d="M1 1h4M1 1v4M11 11H7M11 11V7" />
                  </svg>
                </span>
              </div>
            </button>
          ))}
        </div>

        <style>{`@keyframes fadeUp{from{opacity:0;transform:translateY(22px)}to{opacity:1;transform:none}}`}</style>
      </div>

      {/* Lightbox */}
      {current && (
        <div
          className="fixed inset-0 z-70 flex items-center justify-center bg-cocoa-900/94 p-4 backdrop-blur-md sm:p-8"
          onClick={() => setLightbox(null)}
          role="dialog"
          aria-modal="true"
        >
          <button
            onClick={() => setLightbox(null)}
            aria-label="Close"
            className="absolute top-5 right-5 flex h-11 w-11 items-center justify-center rounded-full border border-cream-100/25 text-cream-100 transition-colors hover:bg-cream-50 hover:text-cocoa-900"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M1 1l12 12M13 1L1 13" />
            </svg>
          </button>

          <NavArrow
            side="left"
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((v) => ((v ?? 0) - 1 + items.length) % items.length);
            }}
          />
          <NavArrow
            side="right"
            onClick={(e) => {
              e.stopPropagation();
              setLightbox((v) => ((v ?? 0) + 1) % items.length);
            }}
          />

          <figure
            className="max-h-full w-full max-w-3xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={current.src}
              alt={current.title}
              className="mx-auto max-h-[74vh] w-auto rounded-xl object-contain shadow-[0_40px_100px_-30px_rgba(0,0,0,0.9)]"
            />
            <figcaption className="mt-5 text-center">
              <p className="text-[9px] tracking-[0.3em] text-gold-400 uppercase">
                {current.cat} · {(lightbox ?? 0) + 1} / {items.length}
              </p>
              <p className="font-serif mt-2 text-2xl text-cream-50">
                {current.title}
              </p>
              <p className="mt-1 text-sm font-light text-cream-200/65">
                {current.caption}
              </p>
            </figcaption>
          </figure>
        </div>
      )}
    </section>
  );
}

function NavArrow({
  side,
  onClick,
}: {
  side: "left" | "right";
  onClick: (e: React.MouseEvent) => void;
}) {
  return (
    <button
      onClick={onClick}
      aria-label={side === "left" ? "Previous" : "Next"}
      className={cn(
        "absolute top-1/2 z-10 flex h-12 w-12 -translate-y-1/2 items-center justify-center rounded-full border border-cream-100/25 text-cream-100 transition-colors hover:bg-cream-50 hover:text-cocoa-900",
        side === "left" ? "left-3 sm:left-8" : "right-3 sm:right-8",
      )}
    >
      <svg
        width="14"
        height="14"
        viewBox="0 0 12 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        className={side === "left" ? "rotate-180" : ""}
      >
        <path d="M1 6h9M6.5 2l4 4-4 4" />
      </svg>
    </button>
  );
}
