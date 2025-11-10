"use client";
import Image from "next/image";
import { work } from "../config/work.config";

export default function Process() {
  const { workAlert, workH1, workDescrption, workStage } = work;

  return (
    <>
      {/* ================= MOBILE & TABLET (lg:hidden) ================= */}
      <div className="block lg:hidden">
        {/* top hairline */}
        <div className="h-0.5 bg-linear-to-l from-black via-white/10 to-black" />

        {/* glow bg */}
        <div className="relative w-full flex justify-center py-12">
          <div className="relative z-10 w-[92%] bg-[#0b0b0b] rounded-3xl" />
          <div
            className="absolute top-0 -translate-y-3/4 w-[92%] h-24 rounded-full
            bg-[radial-gradient(ellipse_at_center,rgba(0,102,255,0.5),transparent)]
            blur-[60px] pointer-events-none"
          />
        </div>

        {/* content */}
        <div className="px-4">
          {/* alert */}
          <div className="flex justify-center mb-5">
            <div className="relative inline-block px-3 py-2 tracking-widest border border-white/30 text-white rounded-xl hover:shadow-[0_0_10px_rgba(59,130,246,0.4)] transition">
              <span className="absolute top-0 left-0 w-full h-0.5 rounded-t-xl bg-linear-to-l from-black via-blue-700 to-black"></span>
              • {workAlert.alert}
            </div>
          </div>

          {/* heading */}
          <div className="text-center font-bold leading-tight">
            <div className="text-2xl sm:text-4xl">{workH1.line1}</div>
            <div className="text-white/50 text-base sm:text-lg mt-1">
              {workH1.line2}
            </div>
          </div>

          {/* description */}
          <div className="text-white/60 mt-6 mb-8 text-sm sm:text-base text-center space-y-1">
            <div>{workDescrption.line1}</div>
            <div>{workDescrption.line2}</div>
          </div>

          {/* right image (on mobile we show below header, not sticky) */}
          <div className="flex justify-center mb-8">
            <Image
              src="/WorkRight.jpeg"
              alt="logo"
              width={340}
              height={340}
              priority
              className="h-auto w-[80%] max-w-[360px] rounded-xl object-cover"
            />
          </div>

          {/* stage header image (componentBg) */}
          <div className="flex justify-start mb-4">
            <Image
              src="/componentBg.png"
              alt="work"
              width={40}
              height={40}
              className="h-8 w-8"
            />
          </div>

          {/* cards list */}
          <div className="space-y-6">
            {workStage.map((logo, idx) => (
              <div
                key={idx}
                className="rounded-3xl p-4 sm:p-5 bg-cover bg-center border border-white/10"
                style={{ backgroundImage: "url('/componentBg.png')" }}
              >
                {/* top row */}
                <div className="flex items-center justify-between gap-3 mb-3">
                  <div className="border border-white/20 rounded-xl text-base sm:text-lg px-2 py-1">
                    {logo.logo}
                  </div>
                  <div className="text-sm sm:text-base border border-white/10 rounded-xl px-3 py-1">
                    {logo.button1}
                  </div>
                </div>

                {/* title */}
                <div className="text-xl sm:text-2xl font-bold">{logo.title}</div>

                {/* line */}
                <div className="h-0.5 bg-linear-to-l from-black via-white/40 to-black w-32 sm:w-40 my-4" />

                {/* description */}
                <div className="text-sm sm:text-base space-y-1 text-white/90">
                  <div>{logo.descriptionLine1}</div>
                  <div>{logo.descriptionLine2}</div>
                  <div>{logo.descriptionLine3}</div>
                </div>

                {/* buttons */}
                <div className="flex flex-wrap gap-2 sm:gap-3 mt-4">
                  <div className="border border-white/20 px-3 py-2 rounded-xl text-sm sm:text-base">
                    {logo.button2}
                  </div>
                  <span className="border border-white/20 px-3 py-2 rounded-xl text-sm sm:text-base">
                    {logo.button3}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* bottom hairline */}
          <div className="flex justify-center">
            <div className="h-0.5 w-full max-w-[720px] bg-linear-to-l from-black via-white/40 to-black mt-16 mb-10" />
          </div>
        </div>
      </div>

      {/* ================= LAPTOP & DESKTOP (ORIGINAL — UNCHANGED) ================= */}
      <div className="hidden lg:block">
        <div className="h-0.5 bg-linear-to-l from-black via-white/10 to-black"></div>
        <div className="relative w-full flex justify-center py-20 ">
          <div className="relative z-10 w-[90%]  bg-[#0b0b0b] rounded-[30px]"></div>

          <div
            className="absolute top-0 translate-y-[-90%] w-[90%] h-30 rounded-full
          bg-[radial-gradient(ellipse_at_center,rgba(0,102,255,0.5),transparent)]
          blur-[80px] pointer-events-none"
          ></div>
        </div>

        <div className="flex justify-center gap-10">
          <div className="flex-1 ml-100">
            <div className="flex justify-center mb-5">
              <div className="relative inline-block px-3 py-2 tracking-widest border border-white/30 text-white rounded-xl hover:shadow-[0_0_10px_rgba(59,130,246,0.4)] transition">
                <span className="absolute top-0 left-0 w-full h-0.5 rounded-t-xl bg-linear-to-l from-black via-blue-700 to-black"></span>
                • {workAlert.alert}
              </div>
            </div>
            <div className="text-xl lg:text-5xl font-bold leading-tight">
              <div>{workH1.line1}</div>
              <div className="text-white/50">{workH1.line2}</div>
            </div>
            <div className="text-white/50 mt-10 mb-10">
              <div>{workDescrption.line1}</div>
              <div>{workDescrption.line2}</div>
            </div>

            <div className="w-150 text-start -ml-12">
              <Image src="/componentBg.png" alt="work" width={50} height={50} />

              <div className="overflow-hidden select-none">
                {[0].map((i) => (
                  <div
                    key={i}
                    aria-hidden={i === 1}
                    className="shrink-0 min-w-full will-change-transform"
                  >
                    {workStage.map((logo, idx) => (
                      <div
                        key={idx}
                        className="px-26 sm:px-8 flex items-center justify-center"
                      >
                        <div
                          className="w-150 h-80 p-5 rounded-3xl mb-10 relative overflow-hidden bg-cover bg-center"
                          style={{
                            backgroundImage: "url('/componentBg.png')", // BG image
                          }}
                        >
                          {/* Top Row */}
                          <div className="flex mb-1 gap-80">
                            <div className="border border-white/20 -mt-2 rounded-xl mb-5 text-xl p-1">
                              {logo.logo}
                            </div>
                            <div className="text-xl border w-30  border-white/10 rounded-xl  pt-2 flex justify-center">
                              {logo.button1}
                            </div>
                          </div>

                          {/* Title */}
                          <div className="text-2xl font-bold mb-5">
                            {logo.title}
                          </div>

                          {/* Line */}
                          <div className="h-0.5 bg-linear-to-l from-black via-white/50 to-black w-40 mt-5 mb-5"></div>

                          {/* Description */}
                          <div>
                            <div>{logo.descriptionLine1}</div>
                            <div>{logo.descriptionLine2}</div>
                            <div>{logo.descriptionLine3}</div>
                          </div>

                          {/* Buttons */}
                          <div className="flex mt-5 gap-5">
                            <div className="border border-white/20 p-2 rounded-xl">
                              {logo.button2}
                            </div>
                            <span className="border border-white/20 p-2 rounded-xl">
                              {logo.button3}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="sticky top-20 h-fit mr-100">
            <div>
              <Image
                src="/WorkRight.jpeg"
                alt="logo"
                width={300}
                height={300}
                priority
                className="hover:cursor-pointer flex h-120 w-120"
              />
            </div>
          </div>
        </div>
        <div className="flex justify-center">
          <div className="h-0.5 w-300 bg-linear-to-l from-black via-white/50 to-black mt-40 mb-20"></div>
        </div>
      </div>
    </>
  );
}
