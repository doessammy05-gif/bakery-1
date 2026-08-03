import { useState } from "react";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Menu } from "@/components/Menu";
import { Gallery } from "@/components/Gallery";
import { Testimonials } from "@/components/Testimonials";
import { Reviews } from "@/components/Reviews";
import { CakeBuilder } from "@/components/CakeBuilder";
import { OrderForm } from "@/components/OrderForm";
import { Footer } from "@/components/Footer";

export default function App() {
  const [prefill, setPrefill] = useState("");

  const handleSend = (summary: string) => {
    setPrefill(summary);
    setTimeout(() => {
      document.getElementById("order")?.scrollIntoView({ behavior: "smooth" });
    }, 350);
  };

  return (
    <div className="min-h-screen bg-cream-100">
      <a
        href="#menu"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-100 focus:rounded-full focus:bg-cocoa-900 focus:px-5 focus:py-3 focus:text-xs focus:text-cream-50"
      >
        Skip to content
      </a>

      <Nav />
      <main>
        <Hero />
        <About />
        <Menu />
        <Gallery />
        <Testimonials />
        <Reviews />
        <CakeBuilder onSend={handleSend} />
        <OrderForm prefill={prefill} />
      </main>
      <Footer />
      <div className="h-20 bg-cocoa-900 sm:hidden" aria-hidden="true" />

      {/* mobile sticky CTA */}
      <a
        href="#order"
        className="fixed inset-x-4 bottom-4 z-40 flex items-center justify-center gap-2 rounded-full bg-terra-600 py-4 text-[11px] font-medium tracking-[0.24em] text-cream-50 uppercase shadow-[0_18px_40px_-14px_rgba(134,60,34,0.9)] sm:hidden"
      >
        Order Now
        <svg className="h-3 w-3" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.4">
          <path d="M1 6h9M6.5 2l4 4-4 4" />
        </svg>
      </a>
    </div>
  );
}
