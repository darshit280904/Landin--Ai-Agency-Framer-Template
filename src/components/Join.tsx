"use client";
// import Image from "next/image";
import { join } from "../config/join.config";

export default function Process() {
  const { joinAlert, joinH1, joinDescription, joinButton } = join;

  return (
    <>
      {/* Outer wrapper */}
      <section className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 md:px-8">
        {/* Card: mobile/tablet full-width; lg+ original size */}
        <div className="relative flex justify-center mb-12 lg:mb-30">
          <div
            className="
              relative border border-white/20 rounded-xl overflow-hidden
              w-full h-80  mt-10        /* mobile */
              sm:h-[300px] md:h-[380px]   /* tablet */
              lg:w-250 lg:h-100           /* laptop/big: keep original */
            "
          >
            <video
              src="/background.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="absolute inset-0 w-full h-full object-cover rounded-xl"
            />
          </div>

          {/* Overlay content centered inside the same relative wrapper */}
          <div className="absolute inset-0 flex items-center justify-center px-4 sm:px-6">
            <div className="w-full max-w-3xl text-center">
              {/* Badge */}
              <div className="flex justify-center mt-4 sm:mt-6 lg:mt-10">
                <div className="relative inline-block px-3 py-2 tracking-widest border border-white/30 text-white rounded-xl hover:shadow-[0_0_10px_rgba(59,130,246,0.4)] transition">
                  <span className="absolute top-0 left-0 w-full h-0.5 rounded-t-xl bg-linear-to-l from-black via-blue-700 to-black"></span>
                  • {joinAlert.alert}
                </div>
              </div>

              {/* Heading */}
              <div className="mt-3 sm:mt-4 lg:mt-5 font-semibold leading-tight">
                <div className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl">
                  {joinH1.line1}
                </div>
                <div className="text-white/60 text-base sm:text-lg md:text-5xl">
                  {joinH1.line2}
                </div>
              </div>

              {/* Description */}
              <div className="mt-2 sm:mt-3">
                <div className="text-white/70 text-sm sm:text-base">
                  {joinDescription.line1}
                </div>
                <div className="text-white/70 text-sm sm:text-base">
                  {joinDescription.line2}
                </div>
              </div>

              {/* CTA */}
              <div className="flex justify-center mt-4 sm:mt-5">
                <button
                  className="
                    px-5 py-2 font-semibold border border-white/30 rounded-xl bg-blue-700 text-white
                    w-full max-w-xs              
                    lg:w-60 lg:max-w-none        
                  "
                >
                  {joinButton.button}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
