"use client";
import Image from "next/image";
import { services } from "../config/services.config";

export default function Process() {
  const { servicesAlert, servicesH1, servicesDescription, servicesStage } =
    services;

  return (
    <>
      {/* =========== Mobile & Tablet (lg:hidden) =========== */}
      <div className="block lg:hidden px-4 pt-16">
        {/* Section Header */}
        <div className="flex justify-center mb-5">
          <div className="relative inline-block px-3 py-2 tracking-widest border border-white/30 text-white rounded-xl">
            <span className="absolute top-0 left-0 w-full h-0.5 bg-linear-to-l from-black via-blue-700 to-black"></span>
            • {servicesAlert.alert}
          </div>
        </div>

        <div className="text-center font-semibold leading-tight">
          <div className="text-2xl sm:text-4xl">{servicesH1.line1}</div>
          <div className="text-white/60 text-base sm:text-lg mt-1">
            {servicesH1.line2}
          </div>
        </div>

        <div className="mt-4 text-center text-white/60 text-sm sm:text-base space-y-1">
          <div>{servicesDescription.line1}</div>
          <div>{servicesDescription.line2}</div>
        </div>

        {/* Cards stacked vertically */}
        <div className="mt-10 space-y-6">
          {servicesStage.map((logo, idx) => (
            <div
              key={idx}
              className="rounded-3xl border border-white/20 bg-cover bg-center p-5"
              style={{ backgroundImage: "url('/componentBg.png')" }}
            >
              {/* Top Row */}
              <div className="flex justify-between items-center">
                <div className="border border-white/20 rounded-xl px-3 py-2">
                  {logo.logo}
                </div>
                <div className="border border-white/20 rounded-xl px-3 py-1 text-sm sm:text-base">
                  {logo.button1}
                </div>
              </div>

              {/* Title */}
              <div className="text-xl sm:text-2xl font-bold mt-4 mb-3">
                {logo.title}
              </div>

              {/* Line */}
              <div className="h-0.5 bg-linear-to-l from-black via-white/40 to-black w-32 sm:w-40 my-3"></div>

              {/* Description */}
              <div className="text-white/80 text-sm sm:text-base space-y-1">
                <div>{logo.descriptionLine1}</div>
                <div>{logo.descriptionLine2}</div>
                <div>{logo.descriptionLine3}</div>
              </div>

              {/* Buttons */}
              <div className="flex flex-wrap gap-3 mt-5">
                <div className="border border-white/20 px-4 py-2 rounded-xl text-center">
                  {logo.button2}
                </div>
                <div className="border border-white/20 px-4 py-2 rounded-xl text-center">
                  {logo.button3}
                </div>
              </div>

              {/* Info List */}
              <div className="mt-5 space-y-1 text-white/80 text-sm sm:text-base">
                <div>☑️ {logo.info1}</div>
                <div>☑️ {logo.info2}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* =========== LAPTOP & DESKTOP (Original - UNTOUCHED) =========== */}
      <div className="hidden lg:block">
        <div className="h-0.5 bg-linear-to-l from-black via-white/10 to-black mt-50"></div>
        <div className="relative w-full flex justify-center py-20 ">
          <div className="relative z-10 w-[90%]  bg-[#0b0b0b] rounded-[30px]"></div>

          <div
            className="absolute top-0 translate-y-[-90%] w-[90%] h-30 rounded-full
          bg-[radial-gradient(ellipse_at_center,rgba(0,102,255,0.5),transparent)]
          blur-[80px] pointer-events-none"
          ></div>
        </div>

        <div className="">
          <div className="flex justify-center">
            <div className="flex justify-center">
              <div className="sticky top-20 h-fit ml-100">
                <div>
                  <Image
                    src="/servicesLeft.jpeg"
                    alt="logo"
                    width={300}
                    height={300}
                    priority
                    className="hover:cursor-pointer flex h-120 w-120"
                  />
                </div>
              </div>
            </div>
            <div className="flex-5 ">
              <div className="flex ml-10 mb-5">
                <div className="relative inline-block px-3 py-2 tracking-widest border border-white/30 text-white rounded-xl hover:shadow-[0_0_10px_rgba(59,130,246,0.4)] transition">
                  <span className="absolute top-0 left-0 w-full h-0.5 rounded-t-xl bg-linear-to-l from-black via-blue-700 to-black"></span>
                  • {servicesAlert.alert}
                </div>
              </div>
              <div className="lg:text-5xl font-semibold leading-tight">
                <div className="flex text-start pl-10">{servicesH1.line1}</div>
                <div className="flex text-start pl-10 text-white/50">
                  {servicesH1.line2}
                </div>
              </div>
              <div className="text-white/50 mt-5 mb-5">
                <div className="flex text-start pl-10 text-white/50">
                  {servicesDescription.line1}
                </div>
                <div className="flex text-start pl-10 text-white/50">
                  {servicesDescription.line2}
                </div>
              </div>

              <div>
                <div className=" w-150 ">
                  <div className=" overflow-hidden select-none">
                    {[0].map((i) => (
                      <div
                        key={i}
                        aria-hidden={i === 1}
                        className=" shrink-0 min-w-full will-change-transform"
                      >
                        {servicesStage.map((logo, idx) => (
                          <div
                            key={`${idx}`}
                            className="px-6 sm:px-8 md:px-10 flex items-center justify-center"
                          >
                            <div
                              className="w-150 h-90 p-5 rounded-3xl mb-10 relative overflow-hidden bg-cover bg-center"
                              style={{
                                backgroundImage: "url('/componentBg.png')",
                              }}
                            >
                              <div className=" w-150 h-100 p-5 rounded-3xl mb-5 ">
                                <div className="flex mb-1 gap-75 ">
                                  <div className=" border border-white/20  -mt-2  rounded-xl  mb-5">
                                    {logo.logo}
                                  </div>
                                  <div className="flex text-end text-xl border w-auto pr-2 pt-1  border-white/10 rounded-xl pl-2">
                                    {logo.button1}
                                  </div>
                                </div>

                                <div>
                                  <div className="text-2xl font-bold mb-5">
                                    {logo.title}
                                  </div>
                                </div>
                                <div className="h-0.5 bg-linear-to-l from-black via-white/50 to-black w-70 mt-5 mb-5"></div>
                                <div>
                                  <div>{logo.descriptionLine1}</div>
                                  <div>{logo.descriptionLine2}</div>
                                  <div>{logo.descriptionLine3}</div>
                                </div>
                                <div className="flex mt-5 gap-5">
                                  <div className="border border-white/20 p-2 rounded-xl">
                                    {logo.button2}
                                  </div>
                                  <span className="border border-white/20 p-2 rounded-xl">
                                    {logo.button3}
                                  </span>
                                </div>
                                <div className="pt-5">
                                  <div className="pb-2">☑️ {logo.info1}</div>
                                  <div>☑️ {logo.info2}</div>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
