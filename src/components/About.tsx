"use client";
import Image from "next/image";
import { about } from "../config/about.config";

export default function Process() {
  const {
    aboutAlert,
    aboutH1,
    aboutDescription,
    aboutInfo,
    aboutButton,
    aboutRate,
  } = about;

  return (
    <>
      {/* Top separator */}
      <div id="about" className="flex justify-center">
        <div className="w-full max-w-6xl h-0.5 mt-24 mb-16 bg-linear-to-l from-black via-white/50 to-black" />
      </div>

      {/* -------- About Section (Responsive) -------- */}
      <section className="bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Stack on mobile, side-by-side from md+ */}
          <div className="grid grid-cols-1 md:grid-cols-2 items-center gap-10 lg:gap-14">
            {/* LEFT: Image */}
            <div className="order-1 md:order-0">
              <div className="relative w-full max-w-md sm:max-w-lg md:max-w-none md:w-full">
                <div className="relative rounded-2xl border border-white/10 overflow-hidden shadow-2xl">
                  <Image
                    src="/aboutLeft.jpeg"
                    alt="Team member working on laptop"
                    width={1024}
                    height={768}
                    priority
                    className="h-full w-full object-cover"
                    sizes="(min-width: 1024px) 560px, (min-width: 768px) 48vw, 100vw"
                  />
                </div>
              </div>
            </div>

            {/* RIGHT: Text content */}
            <div className="space-y-6">
              {/* Alert / Pill */}
              <div className="inline-flex items-center relative rounded-xl border border-white/30 px-3 py-2 tracking-widest text-sm">
                <span className="absolute -top-0.5 left-0 w-full h-0.5 rounded-xl bg-linear-to-l from-black via-blue-500 to-black" />
                <span className="relative">• {aboutAlert.alert}</span>
              </div>

              {/* Heading */}
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold leading-tight">
                <span className="block">{aboutH1.line1}</span>
                <span className="block text-white/60">{aboutH1.line2}</span>
              </h2>

              {/* Description */}
              <p className="text-white/60 leading-relaxed">
                {aboutDescription.line1}
              </p>
              <p className="text-white/60 leading-relaxed">
                {aboutDescription.line2}
              </p>

              {/* Bullet points */}
              <div className="space-y-3 pt-1">
                <div className="flex items-start gap-3">
                  <svg
                    className="mt-0.5 h-5 w-5 text-blue-500 shrink-0"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-7.25 7.25a1 1 0 01-1.414 0l-3-3a1 1 0 011.414-1.414l2.293 2.293 6.543-6.543a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-white/70">{aboutInfo.line1}</span>
                </div>

                <div className="flex items-start gap-3">
                  <svg
                    className="mt-0.5 h-5 w-5 text-blue-500 shrink-0"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-7.25 7.25a1 1 0 01-1.414 0l-3-3a1 1 0 011.414-1.414l2.293 2.293 6.543-6.543a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span className="text-white/70">{aboutInfo.line2}</span>
                </div>
              </div>

              {/* CTA + Rating (stack on mobile, inline from md) */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-4">
                <button className="inline-flex justify-center whitespace-nowrap bg-blue-600 hover:bg-blue-700 transition-colors text-white font-semibold py-3 px-6 rounded-lg">
                  {aboutButton.button}
                </button>

                <div className="sm:ml-2">
                  <div className="text-white font-medium leading-tight">
                    {aboutRate.line1}
                  </div>
                  <div className="text-sm text-gray-400 leading-tight">
                    {aboutRate.line2}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom separator */}
      <div className="flex justify-center">
        <div className="w-full max-w-6xl h-0.5 mt-16 mb-28 bg-linear-to-l from-black via-white/50 to-black" />
      </div>
    </>
  );
}
