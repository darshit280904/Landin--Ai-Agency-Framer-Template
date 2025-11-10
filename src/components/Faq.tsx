"use client";
// import Image from "next/image";
import { useState } from "react";
import { faq } from "../config/faq.config";

export default function Process() {
  const { faqAlert, faqH1, faqDescription, faqPlan } = faq;
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const toggleFAQ = (index: number) => {
    setActiveIndex((prevIndex) => (prevIndex === index ? null : index));
  };

  return (
    <>
      {/* Top divider */}
      <div
        id="faq"
        className="h-0.5 bg-linear-to-l from-black via-white/10 to-black  md:mt-8 lg:mt-50"
      ></div>

      {/* Glow band (unchanged on lg) */}
      <div className="relative w-full flex justify-center py-10 md:py-16 lg:py-20">
        <div className="relative z-10 w-[94%] md:w-[92%] lg:w-[90%] bg-[#0b0b0b] rounded-[20px] md:rounded-[26px] lg:rounded-[30px]"></div>
        <div
          className="absolute top-0 translate-y-[-90%] w-[94%] md:w-[92%] lg:w-[90%] h-24 md:h-28 lg:h-30 rounded-full
          bg-[radial-gradient(ellipse_at_center,rgba(0,102,255,0.5),transparent)]
          blur-[70px] md:blur-[80px] pointer-events-none"
        />
      </div>

      {/* Mid divider */}
      <div className="flex justify-center">
        <div className="h-0.5 w-[90%] md:w-[85%] lg:w-300 bg-linear-to-l from-black via-blue-700 to-black"></div>
      </div>

      {/* Content: mobile/tablet stacked, lg original two-column with left padding */}
      <div className="w-full mt-10 md:mt-16 lg:mt-30 mb-12 md:mb-16 lg:mb-20 px-4 sm:px-6 md:px-8 lg:px-0">
        <div className="flex flex-col lg:flex-row w-full gap-6 md:gap-10 lg:gap-10 lg:pl-100">

          {/* Left column: title/desc */}
          <div className="lg:max-w-[520px]">
            {/* Badge */}
            <div className="relative inline-block px-3 py-2 tracking-widest border border-white/30 text-white rounded-xl hover:shadow-[0_0_10px_rgba(59,130,246,0.4)] transition">
              <span className="absolute top-0 left-0 w-full h-0.5 rounded-t-xl bg-linear-to-l from-black via-blue-700 to-black"></span>
              • {faqAlert.alert}
            </div>

            {/* Heading */}
            <div className="mt-4 md:mt-5 lg:mt-0 lg:text-5xl font-semibold leading-tight">
              <div className="text-3xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold">
                {faqH1.line1}
              </div>
              <div className="text-white/60 text-2xl sm:text-lg md:text-5xl lg:text-white/50">
                {faqH1.line2}
              </div>
            </div>

            {/* Description */}
            <div className="mt-4 md:mt-5">
              <div className="text-white/60 text-sm sm:text-base md:text-base lg:text-white/50">
                {faqDescription.line1}
              </div>
              <div className="text-white/60 text-sm sm:text-base md:text-base lg:text-white/50">
                {faqDescription.line2}
              </div>
            </div>
          </div>

          {/* Right column: FAQ list */}
          <div className="flex-1">
            {/* Mobile/Tablet width full; lg keeps your fixed width look */}
            <div className="flex flex-col items-stretch md:items-center gap-3 select-none">
              {faqPlan.map((item, index) => (
                <div
                  key={index}
                  className="
                    w-full md:w-[85%] lg:w-150
                    border border-white/20 bg-black rounded-2xl
                    p-4 sm:p-5 md:p-6
                    cursor-pointer transition-all duration-300 hover:bg-black/30
                  "
                  onClick={() => toggleFAQ(index)}
                >
                  <div className="flex justify-between items-center gap-4">
                    <p className="font-medium text-white text-sm sm:text-base md:text-lg">
                      {item.title}
                    </p>
                    <span className="text-base sm:text-lg select-none">
                      {activeIndex === index ? "x" : "+"}
                    </span>
                  </div>

                  {activeIndex === index && (
                    <p className="text-gray-300 mt-3 leading-relaxed text-xs sm:text-sm md:text-base">
                      {item.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
