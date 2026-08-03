import { useEffect, useState } from "react";
import { cn } from "@/utils/cn";

const LINKS = [
  { href: "#about", label: "The Chef" },
  { href: "#menu", label: "Menu" },
  { href: "#gallery", label: "Gallery" },
  { href: "#builder", label: "Build a Cake" },
  { href: "#reviews", label: "Reviews" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-all duration-500",
          scrolled
            ? "border-b border-cocoa-900/10 bg-cream-50/92 py-3 backdrop-blur-xl"
            : "py-5",
        )}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 sm:px-8">
          <a href="#top" className="group flex items-center gap-3">
            <Monogram
              className={cn(
                "h-10 w-10 transition-colors duration-500",
                scrolled ? "text-terra-600" : "text-cream-50",
              )}
            />
            <span className="leading-none">
              <span
                className={cn(
                  "font-serif block text-[15px] tracking-[0.26em] uppercase transition-colors duration-500",
                  scrolled ? "text-cocoa-900" : "text-cream-50",
                )}
              >
                Flour &amp; Fire
              </span>
              <span
                className={cn(
                  "mt-1 block text-[9px] tracking-[0.42em] uppercase transition-colors duration-500",
                  scrolled ? "text-terra-600" : "text-cream-200/80",
                )}
              >
                Patisserie
              </span>
            </span>
          </a>

          <nav className="hidden items-center gap-9 lg:flex">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={cn(
                  "relative text-[11px] font-medium tracking-[0.2em] uppercase transition-colors duration-300",
                  "after:absolute after:-bottom-1.5 after:left-0 after:h-px after:w-0 after:bg-current after:transition-all after:duration-300 hover:after:w-full",
                  scrolled
                    ? "text-cocoa-700 hover:text-terra-600"
                    : "text-cream-100/85 hover:text-cream-50",
                )}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-3">
            <a
              href="#order"
              className={cn(
                "hidden rounded-full px-6 py-3 text-[10px] font-medium tracking-[0.22em] uppercase transition-all duration-500 sm:inline-flex",
                scrolled
                  ? "bg-terra-600 text-cream-50 hover:bg-terra-700"
                  : "bg-cream-50/95 text-cocoa-900 hover:bg-cream-50",
              )}
            >
              Order Now
            </a>
            <button
              onClick={() => setOpen(true)}
              aria-label="Open menu"
              className={cn(
                "flex h-11 w-11 items-center justify-center rounded-full border transition-colors duration-500 lg:hidden",
                scrolled
                  ? "border-cocoa-900/15 text-cocoa-800"
                  : "border-cream-100/30 text-cream-50",
              )}
            >
              <svg width="18" height="12" viewBox="0 0 18 12" fill="none" stroke="currentColor" strokeWidth="1.4">
                <path d="M0 1h18M0 6h18M0 11h12" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={cn(
          "paper-dark fixed inset-0 z-60 flex flex-col transition-all duration-500 lg:hidden",
          open ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <div className="flex items-center justify-between px-5 py-7">
          <span className="font-script text-3xl text-gold-400">Flour &amp; Fire</span>
          <button
            onClick={() => setOpen(false)}
            aria-label="Close menu"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-cream-100/25 text-cream-100"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.4">
              <path d="M1 1l12 12M13 1L1 13" />
            </svg>
          </button>
        </div>
        <nav className="flex flex-1 flex-col justify-center gap-1 px-8">
          {[...LINKS, { href: "#order", label: "Order Now" }].map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="font-serif border-b border-cream-100/10 py-5 text-4xl text-cream-50 transition-colors hover:text-gold-400"
              style={{
                transitionDelay: `${i * 40}ms`,
                transform: open ? "none" : "translateY(14px)",
                opacity: open ? 1 : 0,
                transitionProperty: "transform, opacity, color",
                transitionDuration: "500ms",
              }}
            >
              {l.label}
            </a>
          ))}
        </nav>
        <p className="px-8 py-8 text-[11px] tracking-[0.3em] text-cream-200/50 uppercase">
          Kilnwood Atelier · 25 mile radius
        </p>
      </div>
    </>
  );
}

export function Monogram({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
      <circle cx="24" cy="24" r="22.5" stroke="currentColor" strokeWidth="1" opacity="0.55" />
      <path
        d="M24 9c3.6 4.1 5.4 7.6 5.4 10.7 0 2.4-1 4.3-2.6 6 2.7-.5 4.6-2 5.9-4.2 1.4 2.4 2.1 4.9 2.1 7.6C34.8 35.6 30 40 24 40s-10.8-4.4-10.8-10.9c0-4.2 1.7-7.9 4.6-11.4C20.4 14.6 22.6 11.9 24 9z"
        fill="currentColor"
        opacity="0.9"
      />
      <path
        d="M24 33.5c-2.6 0-4.6-1.9-4.6-4.5 0-2 1.2-3.9 2.9-5.6.6 1.6 1.6 2.6 3 3.3 1.4-.8 2.2-1.9 2.4-3.4 1.3 1.6 1.9 3.4 1.9 5.3 0 2.8-2 4.9-5.6 4.9z"
        fill="#FDFAF4"
        opacity="0.85"
      />
    </svg>
  );
}
