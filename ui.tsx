import {
  useEffect,
  useRef,
  useState,
  type ElementType,
  type ReactNode,
} from "react";
import { cn } from "@/utils/cn";

/* --------------------------- Scroll reveal ----------------------------- */

export function Reveal({
  children,
  delay = 0,
  className,
  as: Tag = "div",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: ElementType;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            setVisible(true);
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <Tag
      ref={ref as never}
      className={cn("reveal", visible && "is-visible", className)}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </Tag>
  );
}

/* ------------------------------ Eyebrow -------------------------------- */

export function Eyebrow({
  children,
  className,
  tone = "terra",
}: {
  children: ReactNode;
  className?: string;
  tone?: "terra" | "cream";
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2.5 text-[11px] font-medium tracking-[0.34em] uppercase",
        tone === "terra" ? "text-terra-600" : "text-cream-300",
        className,
      )}
    >
      <span
        className={cn(
          "h-px w-8",
          tone === "terra" ? "bg-terra-500/60" : "bg-cream-300/50",
        )}
      />
      {children}
    </span>
  );
}

/* ------------------------- Section heading ----------------------------- */

export function SectionHeading({
  script,
  title,
  intro,
  align = "center",
  tone = "dark",
}: {
  script?: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "center" | "left";
  tone?: "dark" | "light";
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" ? "mx-auto text-center" : "text-left",
      )}
    >
      {script && (
        <p
          className={cn(
            "font-script text-3xl sm:text-4xl",
            tone === "dark" ? "text-terra-500" : "text-gold-400",
          )}
        >
          {script}
        </p>
      )}
      <h2
        className={cn(
          "font-serif mt-2 text-4xl leading-[1.05] font-medium sm:text-5xl lg:text-[3.4rem]",
          tone === "dark" ? "text-cocoa-900" : "text-cream-50",
        )}
      >
        {title}
      </h2>
      {intro && (
        <p
          className={cn(
            "mt-5 text-[15px] leading-relaxed font-light sm:text-base",
            tone === "dark" ? "text-cocoa-600" : "text-cream-200/75",
          )}
        >
          {intro}
        </p>
      )}
    </div>
  );
}

/* -------------------------------- Stars -------------------------------- */

export function Stars({
  value,
  size = 16,
  className,
}: {
  value: number;
  size?: number;
  className?: string;
}) {
  return (
    <span
      className={cn("inline-flex items-center gap-0.5", className)}
      aria-label={`${value} out of 5 stars`}
    >
      {[1, 2, 3, 4, 5].map((i) => (
        <svg
          key={i}
          width={size}
          height={size}
          viewBox="0 0 24 24"
          aria-hidden="true"
          className={i <= Math.round(value) ? "text-gold-500" : "text-cream-300"}
          fill="currentColor"
        >
          <path d="M12 2.6l2.66 5.72 6.26.82-4.6 4.3 1.17 6.2L12 16.7l-5.49 2.94 1.17-6.2-4.6-4.3 6.26-.82L12 2.6z" />
        </svg>
      ))}
    </span>
  );
}

/* ------------------------------- Button -------------------------------- */

export function Button({
  children,
  href,
  onClick,
  variant = "solid",
  className,
  type = "button",
  disabled,
}: {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "solid" | "outline" | "ghost" | "cream";
  className?: string;
  type?: "button" | "submit";
  disabled?: boolean;
}) {
  const base =
    "group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full px-7 py-3.5 text-[11px] font-medium tracking-[0.22em] uppercase transition-all duration-500 disabled:opacity-60 disabled:cursor-not-allowed";
  const styles = {
    solid:
      "bg-terra-600 text-cream-50 shadow-[0_12px_30px_-12px_rgba(134,60,34,0.65)] hover:bg-terra-700 hover:shadow-[0_18px_40px_-14px_rgba(134,60,34,0.8)]",
    outline:
      "border border-cocoa-800/25 text-cocoa-800 hover:border-terra-500 hover:text-terra-600",
    cream:
      "border border-cream-200/35 text-cream-100 hover:bg-cream-50 hover:text-cocoa-900",
    ghost: "text-terra-600 hover:text-terra-700",
  }[variant];

  const inner = (
    <>
      <span className="relative z-10">{children}</span>
      <svg
        className="relative z-10 h-3 w-3 transition-transform duration-500 group-hover:translate-x-1"
        viewBox="0 0 12 12"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.4"
        aria-hidden="true"
      >
        <path d="M1 6h9M6.5 2l4 4-4 4" />
      </svg>
    </>
  );

  if (href) {
    return (
      <a href={href} className={cn(base, styles, className)}>
        {inner}
      </a>
    );
  }
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(base, styles, className)}
    >
      {inner}
    </button>
  );
}

/* --------------------------- Lazy image -------------------------------- */

export function Img({
  src,
  alt,
  className,
  imgClassName,
  ratio = "aspect-[4/5]",
  priority = false,
}: {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  ratio?: string;
  priority?: boolean;
}) {
  const [loaded, setLoaded] = useState(false);
  return (
    <div className={cn("relative overflow-hidden bg-cream-200", ratio, className)}>
      <div
        className={cn(
          "absolute inset-0 bg-gradient-to-br from-cream-200 via-cream-300/70 to-cream-200 transition-opacity duration-700",
          loaded ? "opacity-0" : "animate-pulse opacity-100",
        )}
      />
      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        onLoad={() => setLoaded(true)}
        className={cn(
          "absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-[900ms] ease-out",
          loaded ? "opacity-100" : "opacity-0",
          imgClassName,
        )}
      />
    </div>
  );
}
