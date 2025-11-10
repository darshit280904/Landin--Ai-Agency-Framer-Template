"use client";
import Image from "next/image";
import { testimonial } from "../config/testimonial.config";

export default function Process() {
  const {
    testimonialAlert,
    testimonialH1,
    testimonialDescription,
    testimonialLogo,
    testimonialButton,
    testimonialPlan1,
    testimonialPlan2,
  } = testimonial;

  // NEW: merge both arrays so grid can lay them 1-2-3 in a single row (on large+)
  const allCards = [...(testimonialPlan1 || []), ...(testimonialPlan2 || [])];

  return (
    <>
      <section className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 md:px-8 py-12">
        {/* Badge */}
        <div className="flex justify-center mb-5">
          <div className="relative inline-block px-3 py-2 tracking-widest border border-white/30 text-white rounded-xl hover:shadow-[0_0_10px_rgba(59,130,246,0.4)] transition">
            <span className="absolute top-0 left-0 w-full h-0.5 rounded-t-xl bg-linear-to-l from-black via-blue-700 to-black"></span>
            • {testimonialAlert.alert}
          </div>
        </div>

        {/* Heading */}
        <div className="font-semibold leading-tight text-center">
          <div className="text-3xl sm:text-4xl md:text-5xl">{testimonialH1.line1}</div>
          <div className="text-2xl sm:text-lg md:text-5xl text-white/50 mt-1">
            {testimonialH1.line2}
          </div>
        </div>

        {/* Description */}
        <div className="text-white/60 mt-5 mb-8 text-center">
          <div className="text-sm sm:text-base">{testimonialDescription.line1}</div>
          <div className="text-sm sm:text-base">{testimonialDescription.line2}</div>
        </div>

        {/* Logo ticker (same) */}
        <div className="relative mt-8 sm:mt-12 max-w-full sm:max-w-2xl mx-auto text-teal-50">
          <div className="absolute inset-x-0 top-0 h-16 z-10 bg-linear-to-r from-black via-transparent to-black pointer-events-none"></div>
          <div className="flex overflow-hidden select-none">
            {[0, 1].map((i) => (
              <div
                key={i}
                aria-hidden={i === 1}
                className="flex animate-scroll-left shrink-0 min-w-full will-change-transform"
              >
                {testimonialLogo.map((logo, idx: number) => (
                  <div key={idx} className="px-6 sm:px-8 md:px-10 flex items-center justify-center">
                    <div className="text-lg sm:text-xl md:text-2xl font-semibold whitespace-nowrap">
                      {logo.text}
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-8 sm:mt-10 mb-10 flex justify-center">
          <button className="font-bold bg-blue-700 px-5 py-3 rounded-2xl border border-white/30 mt-5">
            {testimonialButton.button}
          </button>
        </div>

        {/* ===== Single GRID for all cards =====
            Mobile: 1 col | Tablet: 2 cols | Laptop/Big: 3 cols */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
          {allCards.map((card, idx: number) => (
            <article
              key={idx}
              className="h-full flex flex-col border border-white/30 rounded-3xl hover:shadow-[0_0_10px_rgba(59,130,246,0.4)] transition"
            >
              <div
                className="rounded-3xl relative overflow-hidden bg-center bg-cover flex-1"
                style={{ backgroundImage: "url('/componentBg.png')" }}
              >
                <div className="p-4 sm:p-5 md:p-6 flex flex-col h-full">
                  {/* Top: brand + text */}
                  <div className="flex items-center justify-between gap-4 mb-3">
                    <Image src={card.logo} alt="logo" width={48} height={48} />
                    <div className="text-white/60 hover:text-white transition-colors hover:cursor-pointer text-xl sm:text-2xl">
                      {card.logo2}
                    </div>
                  </div>

                  {/* Rating / meta */}
                  <div className="mt-2 text-white/80">{card.rate}</div>

                  {/* Divider */}
                  <div className="h-0.5 bg-linear-to-r from-black via-white/50 to-black w-28 sm:w-32 md:w-36 mt-4 mb-4"></div>

                  {/* Description lines */}
                  <div className="text-sm sm:text-base text-white/90 space-y-1">
                    {card.descriptionLine1 && <div>{card.descriptionLine1}</div>}
                    {card.descriptionLine2 && <div>{card.descriptionLine2}</div>}
                    {card.descriptionLine3 && <div>{card.descriptionLine3}</div>}
                    {card.descriptionLine4 && <div>{card.descriptionLine4}</div>}
                  </div>

                  {/* Bullets */}
                  <div className="pt-4 text-sm sm:text-base text-white/90 space-y-2">
                    {card.info1 && <div>☑️ {card.info1}</div>}
                    {card.info2 && <div>☑️ {card.info2}</div>}
                  </div>

                  {/* Divider */}
                  <div className="h-0.5 bg-linear-to-r from-black via-white/50 to-black w-28 sm:w-32 md:w-36 mt-4 mb-4"></div>

                  {/* Bottom info — stick to bottom */}
                  <div className="text-sm sm:text-base text-white/80 space-y-1 mt-auto">
                    {card.info1 && <div>{card.info1}</div>}
                    {card.info2 && <div>{card.info2}</div>}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
