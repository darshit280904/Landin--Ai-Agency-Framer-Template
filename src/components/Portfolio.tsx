"use client";
import Image from "next/image";
import { portfolio } from "../config/portfolio.config";

export default function Process() {
  const { portfolioAlert, portfolioH1, portfolioDescription, portfolioButton } =
    portfolio;

  return (
    <>
      {/* ---------- Header ---------- */}
      <div id="portfolio" className="max-w-[1200px] mx-auto px-4">
        <div className="flex justify-center mb-5">
          <div className="relative inline-block px-3 py-2 tracking-widest border border-white/30 text-white rounded-xl hover:shadow-[0_0_10px_rgba(59,130,246,0.4)] transition">
            <span className="absolute top-0 left-0 w-full h-0.5 rounded-t-xl bg-linear-to-l from-black via-blue-700 to-black"></span>
            • {portfolioAlert.alert}
          </div>
        </div>

        <div className="text-xl lg:text-5xl font-bold leading-tight mt-5 text-center">
          <div>{portfolioH1.line1}</div>
          <div className="text-white/50">{portfolioH1.line2}</div>
        </div>

        <div className="text-white/50 mt-5 mb-8 text-center">
          <div>{portfolioDescription.line1}</div>
          <div>{portfolioDescription.line2}</div>
        </div>

        <div className="flex justify-center mb-16">
          <button className="p-3 border border-white/30 rounded-xl px-5 bg-blue-600">
            {portfolioButton.button}
          </button>
        </div>
      </div>

      {/* ---------- Stacked Sticky with OVERLAP ---------- */}
      <section className="relative">
        <div className="max-w-[1000px] mx-auto px-4">
          {/* ===== Stage 1 ===== */}
          <div
            className="mb-8 lg:mb-25 sticky top-0 "
            style={{ zIndex: 3 }}
          >
            <Card
              img="/portfolio1.jpeg"
              title="Way Fields"
              year="2024"
              tags={["E-Commerce", "Portfolio"]}
              priority
            />
          </div>

          {/* ===== Stage 2 ===== */}
          <div
            className="mb-8 lg:mb-25 sticky top-0"
            style={{ zIndex: 4 }}
          >
            <Card
              img="/portfolio2.jpeg"
              title="Raven Studio"
              year="2025"
              tags={["Business", "Agency"]}
            />
          </div>

          {/* ===== Stage 3 ===== */}
          <div
            className="mb-8 lg:mb-25 sticky top-0"
            style={{ zIndex: 5 }}
          >
            <Card
              img="/portfolio3.jpeg"
              title="White Stag"
              year="2024"
              tags={["SASS", "Landing Page"]}
            />
          </div>
        </div>
      </section>
    </>
  );
}

/* ------------ Reusable Card ------------- */
function Card({
  img,
  title,
  year,
  tags,
  priority = false,
}: {
  img: string;
  title: string;
  year: string;
  tags: string[];
  priority?: boolean;
}) {
  return (
    <div className="relative rounded-[28px]  overflow-hidden border border-white/10 bg-black/30 backdrop-blur-sm shadow-[0_0_0_1px_rgba(255,255,255,0.06)]">
      {/* Image area — mobile gets taller 16:9, desktop keeps 21:9 */}
      <div className="relative w-full aspect-video lg:aspect-21/9 md:h-70 lg:h-110">
        <Image
          src={img}
          alt={title}
          fill
          className="object-cover"
          priority={priority}
        />
      </div>

      {/* Info bar — stacked on mobile/tablet, row on desktop */}
      <div className="absolute inset-x-3 sm:inset-x-4 bottom-3 sm:bottom-4 ">
        <div className="bg-black/80 border border-white/20 rounded-xl w-full px-3 py-2 flex flex-col gap-2 lg:flex-row lg:items-center lg:gap-3">
          {/* Title */}
          <button className="whitespace-nowrap text-left lg:text-center hidden lg:block  ">
            {title} <span>•</span> <span>{year}</span>
          </button>

          {/* Progress bar */}
          <div className="h-6 lg:h-8 rounded-xl border border-white/20 px-1 py-1 grow hidden lg:block">
            <div className="h-full w-full rounded-lg bg-blue-600/90 mask-[linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]" />
          </div>

          {/* Tags (wrap on small screens) */}
          <div className="lg:flex gap-2 flex-wrap lg:flex-nowrap ">
            {tags.map((t) => (
              <button
                key={t}
                className="border border-white/20 rounded-xl px-3 py-1.5"
              >
                {t}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
