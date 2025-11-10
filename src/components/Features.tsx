"use client";
import Image from "next/image";
import { features } from "../config/features.config";

export default function Process() {
  const {
    featuresAlert,
    featuresH1,
    featuresDescription,
    featuresButton,
    features1,
    features2,
  } = features;

  return (
    <>
      {/* =================== MOBILE & TABLET (lg:hidden) =================== */}
      <div className="block lg:hidden px-4">
        
        {/* Alert */}
        <div className="flex justify-center mb-5">
          <div className="relative inline-block px-3 py-2 tracking-widest border border-white/30 text-white rounded-xl">
            <span className="absolute top-0 left-0 w-full h-0.5 rounded-t-xl bg-linear-to-l from-black via-blue-700 to-black"></span>
            • {featuresAlert.alert}
          </div>
        </div>

        {/* Heading */}
        <div className="text-center font-bold leading-tight">
          <div className="text-3xl">{featuresH1.line1}</div>
          <div className="text-white/60 text-lg mt-1">{featuresH1.line2}</div>
        </div>

        {/* Description */}
        <div className="text-white/60 mt-4 text-center text-sm space-y-1">
          <div>{featuresDescription.line1}</div>
          <div>{featuresDescription.line2}</div>
        </div>

        {/* CTA */}
        <div className="flex justify-center my-8">
          <button className="px-5 py-3 border border-white/30 rounded-xl bg-blue-600">
            {featuresButton.button}
          </button>
        </div>

        {/* ==== CARDS STACKED VERTICALLY ==== */}
        <div className="flex flex-col gap-5">
          {[...features1, ...features2].map((logo, idx) => (
            <div
              key={idx}
              className="rounded-3xl p-5 border border-white/10 bg-cover bg-center"
              style={{ backgroundImage: "url('/componentBg.png')" }}
            >
              <div className="flex justify-between items-center">
                <Image src={logo.logo} alt="logo" height={40} width={40} />
                <span className="text-xl text-white/60">{logo.arrow}</span>
              </div>

              <div className="mt-4">
                <div className="font-bold text-lg">{logo.title}</div>
                <div className="font-semibold text-white/50">{logo.subTitle}</div>
              </div>

              <div className="h-0.5 bg-linear-to-l from-black via-white/50 to-black w-32 my-4"></div>

              <div className="text-white/70 text-sm leading-relaxed">
                <div>{logo.descriptionLine1}</div>
                <div>{logo.descriptionLine2}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Divider */}
        <div className="w-full h-0.5 bg-linear-to-l from-black via-white/40 to-black my-12"></div>
      </div>

      {/* =================== DESKTOP (UNCHANGED EXACTLY) =================== */}
      <div className="hidden lg:block">
        {/** YOUR ORIGINAL FULL DESKTOP CODE STAYS EXACTLY SAME BELOW **/}

        <div>
          <div>
            <div className="flex justify-center mb-5">
              <div className="relative inline-block px-3 py-2 tracking-widest border border-white/30 text-white rounded-xl hover:shadow-[0_0_10px_rgba(59,130,246,0.4)] transition">
                <span className="absolute top-0 left-0 w-full h-0.5 rounded-t-xl bg-linear-to-l from-black via-blue-700 to-black"></span>
                • {featuresAlert.alert}
              </div>
            </div>
            <div className="text-xl lg:text-5xl font-bold leading-tight">
              <div className="flex justify-center gap-10">{featuresH1.line1}</div>
              <div className="flex justify-center gap-10 text-white/50">
                {featuresH1.line2}
              </div>
            </div>
            <div className="text-white/50 mt-5 mb-5">
              <div className="flex justify-center gap-10">
                {featuresDescription.line1}
              </div>
              <div className="flex justify-center gap-10">
                {featuresDescription.line2}
              </div>
            </div>
            <div className="flex justify-center mb-20">
              <button className="p-3 border border-white/30 rounded-xl px-5 hover:cursor-pointer bg-blue-600">
                {featuresButton.button}
              </button>
            </div>
          </div>

          <div className="flex overflow-hidden select-none ml-100 gap-5">
            {features1.map((logo, idx) => (
              <div
                key={idx}
                className=" w-90 h-70  p-5 rounded-3xl mb-5   shrink-0 "
              >
                <div
                  className="w h-80 p-5 rounded-3xl mb-10 relative overflow-hidden bg-cover bg-center"
                  style={{
                    backgroundImage: "url('/componentBg.png')",
                  }}
                >
                  <div className="flex justify-between mb-1 ">
                    <Image
                      src={logo.logo}
                      alt="logo"
                      height={50}
                      width={50}
                      className="hover:cursor-pointer"
                    />
                    <span className="text-2xl text-white/50 hover:cursor-pointer hover:text-white duration-500">
                      {logo.arrow}
                    </span>
                  </div>
                  <div className="mt-5">
                    <div className="font-bold text-xl">{logo.title}</div>
                    <div className="font-semibold text-white/50">
                      {logo.subTitle}
                    </div>
                  </div>
                  <div className="w-50 h-0.5 bg-linear-to-l from-black via-white/50 to-black mt-5 mb-5"></div>
                  <div>
                    <div className="text-white/50">{logo.descriptionLine1}</div>
                    <div className="text-white/50">{logo.descriptionLine2}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex overflow-hidden select-none ml-100 gap-5">
            {features2.map((logo, idx) => (
              <div
                key={idx}
                className=" w-90 h-70  p-5 rounded-3xl mb-5   shrink-0 "
              >
                <div
                  className="w h-80 p-5 rounded-3xl mb-10 relative overflow-hidden bg-cover bg-center"
                  style={{
                    backgroundImage: "url('/componentBg.png')",
                  }}
                >
                  <div className="flex justify-between mb-1 ">
                    <Image
                      src={logo.logo}
                      alt="logo"
                      height={50}
                      width={50}
                      className="hover:cursor-pointer"
                    />
                    <span className="text-2xl text-white/50 hover:cursor-pointer hover:text-white duration-500">
                      {logo.arrow}
                    </span>
                  </div>
                  <div className="mt-5">
                    <div className="font-bold text-xl">{logo.title}</div>
                    <div className="font-semibold text-white/50">
                      {logo.subTitle}
                    </div>
                  </div>
                  <div className="w-50 h-0.5 bg-linear-to-l from-black via-white/50 to-black mt-5 mb-5"></div>
                  <div>
                    <div className="text-white/50">{logo.descriptionLine1}</div>
                    <div className="text-white/50">{logo.descriptionLine2}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-center">
          <div className="w-300 h-0.5 bg-linear-to-l from-black via-white/50 to-black mt-20 mb-20"></div>
        </div>
      </div>
    </>
  );
}
