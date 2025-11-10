"use client";
import Image from "next/image";
import { results } from "../config/results.config";

export default function Process() {
  const {
    resultAlert,
    resultH1,
    resultDescription,
    resultButton,
    resultScroller,
  } = results;

  return (
    <>
      {/* ===== MOBILE & TABLET (lg:hidden) ===== */}
      <div className="block lg:hidden">
        <div className="px-4">

          {/* Alert */}
          <div className="flex justify-center mb-5">
            <div className="relative inline-block px-3 py-2 tracking-widest border border-white/30 text-white rounded-xl hover:shadow-[0_0_10px_rgba(59,130,246,0.4)] transition">
              <span className="absolute top-0 left-0 w-full h-0.5 rounded-t-xl bg-linear-to-l from-black via-blue-700 to-black"></span>
              • {resultAlert.alert}
            </div>
          </div>

          {/* Heading */}
          <div className="text-center font-bold leading-tight">
            <div className="text-3xl sm:text-4xl">{resultH1.line1}</div>
            <div className="text-base sm:text-lg text-white/50 mt-1">
              {resultH1.line2}
            </div>
          </div>

          {/* Description */}
          <div className="mt-3 space-y-1 text-center text-white/60 text-sm sm:text-base">
            <div>{resultDescription.line1}</div>
            <div>{resultDescription.line2}</div>
          </div>

          {/* Button */}
          <div className="flex justify-center">
            <button className="mt-8 px-5 py-3 border border-white/30 bg-blue-700 rounded-2xl">
              {resultButton.button}
            </button>
          </div>
        </div>

        {/* ONE MARQUEE */}
        <div className="mt-10 mb-16 overflow-hidden select-none">
          <div className="flex animate-scroll-left shrink-0 min-w-full will-change-transform">
            {resultScroller.map((logo, idx) => (
              <div
                key={idx}
                className="px-4 sm:px-6 flex items-center justify-center"
              >
                <div className="w-[280px] sm:w-[340px]">

                  {/* Image */}
                  <Image
                    src={logo.image}
                    alt="logo"
                    width={400}
                    height={300}
                    priority
                    className="h-44 sm:h-52 w-full object-cover border border-white/50 rounded-3xl p-2"
                  />

                  {/* INFO CARD (height fixed & buttons stacked) */}
                  <div className="mt-3 border border-white/20 bg-black rounded-2xl p-4 min-h-[260px]">
                    <div className="text-lg sm:text-xl font-semibold truncate mb-2">
                      {logo.title}
                    </div>
                    <div className="text-base sm:text-lg font-semibold text-white/80 truncate">
                      {logo.info}
                    </div>

                    <div className="h-0.5 bg-white/10 my-3" />

                    <div className="text-sm sm:text-base">{logo.descriptionLine1}</div>
                    <div className="text-sm sm:text-base mb-4">{logo.descriptionLine2}</div>

                    {/* Buttons stacked on mobile */}
                    <div className="flex flex-col sm:flex-row gap-2 sm:gap-3">
                      <span className="px-3 py-2 rounded-2xl border border-white/20 bg-gray-800 text-sm text-center">
                        {logo.button1}
                      </span>
                      <span className="px-3 py-2 rounded-2xl border border-white/20 bg-gray-800 text-sm text-center">
                        {logo.button2}
                      </span>
                    </div>

                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ===== LAPTOP & DESKTOP (ORIGINAL UNCHANGED CODE) ===== */}
      <div className="hidden lg:block">
        <div>
          <div className="">
            <div className="flex justify-center mb-5">
              <div className="relative inline-block px-3 py-2 tracking-widest border border-white/30 text-white rounded-xl hover:shadow-[0_0_10px_rgba(59,130,246,0.4)] transition">
                <span className="absolute top-0 left-0 w-full h-0.5 rounded-t-xl bg-linear-to-l from-black via-blue-700 to-black"></span>
                • {resultAlert.alert}
              </div>
            </div>

            <div className="lg:text-5xl font-bold leading-tight">
              <div className="flex justify-center">{resultH1.line1}</div>
              <div className="flex justify-center text-white/50">{resultH1.line2}</div>
            </div>

            <div>
              <div className="flex justify-center text-white/50">
                {resultDescription.line1}
              </div>
              <div className="flex justify-center text-white/50">
                {resultDescription.line2}
              </div>
            </div>

            <div className="flex justify-center">
              <button className="mt-10 p-3 border border-white/30 bg-blue-700 mb-20 rounded-2xl ">
                {resultButton.button}
              </button>
            </div>
          </div>

          <div className="relative"> {/* make parent relative so overlays can sit on top */}
  <div className="flex overflow-hidden select-none mb-40 z-0">
    {[0, 1].map((i) => (
      <div
        key={i}
        aria-hidden={i === 1}
        className="flex animate-scroll-left shrink-0 min-w-full will-change-transform"
      >
        {resultScroller.map((logo, idx) => (
          <div
            key={idx}
            className="px-6 sm:px-8 md:px-10 flex items-center justify-center"
          >
            <div className="relative">
              <Image
                src={logo.image}
                alt="logo"
                width={400}
                height={400}
                priority
                className="hover:cursor-pointer bg-cover h-150 w-120 border border-white/50 rounded-3xl p-2"
              />
              <div className="relative w-114 -top-67 border border-white/20 bg-black rounded-2xl p-5 ml-3 -mb-50">
                <div className="text-lg sm:text-xl md:text-2xl font-semibold whitespace-nowrap mb-5">
                  {logo.title}
                </div>
                <div className="text-lg sm:text-xl md:text-xl font-semibold whitespace-nowrap">
                  {logo.info}
                </div>
                <div className="h-0.5 bg-white/10 mt-3 mb-3 w-80"></div>
                <div>{logo.descriptionLine1}</div>
                <div className="mb-5">{logo.descriptionLine2}</div>
                <div className="gap-5 flex">
                  <span className="p-2 rounded-2xl border border-white/20 bg-gray-800">
                    {logo.button1}
                  </span>
                  <span className="p-2 rounded-2xl border border-white/20 bg-gray-800">
                    {logo.button2}
                  </span>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    ))}
  </div>

  {/* EDGE MASKS — sit on top of the scroller */}
  <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-64 z-60 bg-linear-to-r from-black via-black/60 to-transparent" />
  <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-64 z-60 bg-linear-to-l from-black via-black/60 to-transparent" />
</div>

        </div>
      </div>
    </>
  );
}
