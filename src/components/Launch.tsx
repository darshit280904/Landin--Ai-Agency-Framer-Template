"use client";
import Image from "next/image";
import { launch } from "../config/launch.config";

export default function Process() {
  const {
    launchAlert,
    launchH1,
    launchDescription,
    launchButton,
    launchImage1,
    launchImage2,
  } = launch;

  return (
    <>
      {/* ================= MOBILE & TABLET (lg:hidden) ================= */}
      <div className="block lg:hidden px-4 pt-10">
        {/* Top divider */}
        <div className="flex justify-center mb-10">
          <div className="w-full max-w-[720px] h-0.5 bg-linear-to-l from-black via-white/20 to-black mt-6 " />
        </div>

        {/* Alert */}
        <div className="flex justify-center mb-5">
          <div className="relative inline-block px-3 py-2 tracking-widest border border-white/30 text-white rounded-xl">
            <span className="absolute top-0 left-0 w-full h-0.5 rounded-t-xl bg-linear-to-l from-black via-blue-700 to-black"></span>
            • {launchAlert.alert}
          </div>
        </div>

        {/* Heading */}
        <div className="text-center font-semibold leading-tight">
          <div className="text-2xl sm:text-4xl">{launchH1.line1}</div>
          <div className="text-white/60 text-base sm:text-lg mt-1">
            {launchH1.line2}
          </div>
        </div>

        {/* Description */}
        <div className="text-white/60 mt-4 text-center text-sm sm:text-base space-y-1">
          <div>{launchDescription.line1}</div>
          <div>{launchDescription.line2}</div>
        </div>

        {/* CTA */}
        <div className="flex justify-center">
          <button className="mt-5 px-4 py-2 border border-white/30 rounded-xl bg-blue-700">
            {launchButton.button}
          </button>
        </div>

        {/* ---------- Row 1 (LEFT scroll) ---------- */}
        {/* Row container height = image height; overlay uses inset-0 so shadow matches exactly */}
        <div className="relative mt-10 w-full overflow-hidden h-44 sm:h-56">
          {/* Edge fade overlay (matches row height now) */}
          <div className="pointer-events-none absolute inset-0 z-10 bg-linear-to-r from-black via-transparent to-black " />
          <div className="flex overflow-hidden select-none h-full">
            <div className="flex animate-scroll-left shrink-0 min-w-full will-change-transform h-full">
              {launchImage1.map((logo, idx) => (
                <div
                  key={`m1-${idx}`}
                  className="px-3 sm:px-4 flex items-center justify-center h-full"
                >
                  <Image
                    src={logo.image}
                    alt="logo"
                    width={800}
                    height={800}
                    priority
                    className="h-full w-auto aspect-square object-cover border border-white/20 rounded-2xl p-1.5"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ---------- Row 2 (RIGHT scroll) ---------- */}
        <div className="relative mt-8 w-full overflow-hidden h-44 sm:h-56">
          <div className="pointer-events-none absolute inset-0 z-10 bg-linear-to-r from-black via-transparent to-black" />
          <div className="flex overflow-hidden select-none h-full">
            <div className="flex animate-scroll-right shrink-0 min-w-full will-change-transform h-full">
              {launchImage2.map((logo, idx) => (
                <div
                  key={`m2-${idx}`}
                  className="px-3 sm:px-4 flex items-center justify-center h-full"
                >
                  <Image
                    src={logo.image}
                    alt="logo"
                    width={800}
                    height={800}
                    priority
                    className="h-full w-auto aspect-square object-cover border border-white/20 rounded-2xl p-1.5"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ================= LAPTOP & DESKTOP (Original — UNCHANGED) ================= */}
      <div className="hidden lg:block">
        <div className="flex justify-center">
          <div className="w-300 h-0.5 bg-linear-to-l from-black via-white/20 to-black mt-30 "></div>
        </div>
        <div className="flex justify-center mb-5">
          <div className="relative inline-block px-3 py-2 tracking-widest border border-white/30 text-white rounded-xl hover:shadow-[0_0_10px_rgba(59,130,246,0.4)] transition">
            <span className="absolute top-0 left-0 w-full h-0.5 rounded-t-xl bg-linear-to-l from-black via-blue-700 to-black"></span>
            • {launchAlert.alert}
          </div>
        </div>
        <div className="lg:text-5xl font-semibold leading-tight">
          <div className="flex justify-center">{launchH1.line1}</div>
          <div className="flex justify-center text-white/50">
            {launchH1.line2}
          </div>
        </div>
        <div className="text-white/50 mt-5">
          <div className="flex justify-center">{launchDescription.line1}</div>
          <div className="flex justify-center">{launchDescription.line2}</div>
        </div>
        <div className="flex justify-center">
          <button className="mt-5 p-2 border border-white/30 rounded-xl bg-blue-700">
            {launchButton.button}
          </button>
        </div>

        {/* Desktop rows (your original) */}
        <div className="relative mt-12 lg:-left-30 sm:mt-16 w-full overflow-hidden text-teal-50">
          <div className="absolute inset-x-0 top-0 h-80 lg:left-100 lg:right-30 z-10 bg-linear-to-r from-black via-transparent to-black pointer-events-none"></div>
          <div className="flex overflow-hidden select-none w-300 ml-100">
            {[0, 1].map((i) => (
              <div
                key={i}
                aria-hidden={i === 1}
                className="flex animate-scroll-left shrink-0 min-w-full will-change-transform"
              >
                {launchImage1.map((logo, idx) => (
                  <div
                    key={idx}
                    className="px-4 sm:px-6 md:px-8 flex items-center justify-center"
                  >
                    <Image
                      src={logo.image}
                      alt="logo"
                      width={5000}
                      height={5000}
                      priority
                      className="hover:cursor-pointer bg-cover h-80 w-100 border border-white/20 rounded-3xl p-2"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>

        <div className="relative mt-12 lg:-left-30 sm:mt-16 w-full overflow-hidden text-teal-50">
          <div className="absolute inset-x-0 lg:left-100 lg:right-32 top-0 h-80 z-10 bg-linear-to-r from-black via-transparent to-black pointer-events-none"></div>
          <div className="flex overflow-hidden select-none w-300 ml-100">
            {[0, 1].map((i) => (
              <div
                key={i}
                aria-hidden={i === 1}
                className="flex animate-scroll-right shrink-0 min-w-full will-change-transform"
              >
                {launchImage2.map((logo, idx) => (
                  <div
                    key={idx}
                    className="px-4 sm:px-6 md:px-8 flex items-center justify-center"
                  >
                    <Image
                      src={logo.image}
                      alt="logo"
                      width={5000}
                      height={5000}
                      priority
                      className="hover:cursor-pointer bg-cover h-80 w-100 border border-white/20 rounded-3xl p-2"
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
