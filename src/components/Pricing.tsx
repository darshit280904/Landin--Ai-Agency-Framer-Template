"use client";
// import Image from "next/image";
import { pricing } from "../config/pricing.config";

export default function Pricing() {
  const { pricingAlert, pricingH1, pricingDescription, pricingPlan } = pricing;

  return (
    <>
      {/* Container limited to content width with mobile/tablet paddings */}
      <section className="w-full max-w-[1200px] mx-auto px-4 sm:px-6 md:px-8 pt-16">

        {/* Alert badge: center on mobile/tablet */}
        <div className="flex justify-center md:justify-start mb-6">
          <div className="relative inline-block px-3 py-2 tracking-widest border border-white/30 text-white rounded-xl hover:shadow-[0_0_10px_rgba(59,130,246,0.4)] transition">
            <span className="absolute top-0 left-0 w-full h-0.5 rounded-t-xl bg-linear-to-l from-black via-blue-700 to-black"></span>
            • {pricingAlert.alert}
          </div>
        </div>

        {/* Heading */}
        <div className="font-semibold leading-tight">
          <div className="text-2xl sm:text-3xl md:text-5xl text-white text-center md:text-left ">
            {pricingH1.line1}
          </div>
          <div className="text-xl sm:text-3xl md:text-5xl text-white/50 text-center md:text-left mt-2">
            {pricingH1.line2}
          </div>
        </div>

        {/* Description */}
        <div className="text-white/60 mt-5 mb-10">
          <div className="text-sm sm:text-base text-center md:text-left ">
            {pricingDescription.line1}
          </div>
          <div className="text-sm sm:text-base text-center md:text-left ">
            {pricingDescription.line2}
          </div>
        </div>

        {/* Cards Grid — optimized for mobile & tablet */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 gap-6 md:gap-8">
          {pricingPlan.map((plan, idx) => (
            <div key={idx} className="select-none">
              <div
                className="w-full rounded-3xl overflow-hidden bg-cover bg-center border border-white/10"
                style={{ backgroundImage: "url('/componentBg.png')" }}
              >
                <div className="backdrop-blur-[1px] p-4 sm:p-5 md:p-6">
                  {/* Top row: logo + badge */}
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="border border-white/20 rounded-xl text-2xl sm:text-3xl p-2 -mt-1">
                      {plan.logo}
                    </div>
                    <div className="relative inline-block px-3 py-2 tracking-widest border border-white/30 text-white rounded-xl hover:shadow-[0_0_10px_rgba(59,130,246,0.4)] transition whitespace-nowrap">
                      <span className="absolute top-0 left-0 w-full h-0.5 rounded-t-xl bg-linear-to-l from-black via-blue-700 to-black"></span>
                      {plan.button1}
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">
                    {plan.title}
                  </h3>

                  {/* Price */}
                  <div className="flex items-baseline gap-2 mb-4">
                    <div className="text-4xl sm:text-5xl font-bold text-white">
                      {plan.prize}
                    </div>
                    <div className="text-white/70">/Month</div>
                  </div>

                  {/* Divider */}
                  <div className="h-0.5 bg-linear-to-l from-black via-blue-700 to-black w-full mb-4"></div>

                  {/* Short description */}
                  <div className="text-sm sm:text-base text-white/80 space-y-1">
                    <div>{plan.descriptionLine1}</div>
                    <div>{plan.descriptionLine2}</div>
                  </div>

                  {/* Small buttons row */}
                  <div className="mt-4 flex flex-col sm:flex-row gap-3">
                    <button className="border border-white/20 px-3 py-2 rounded-xl text-sm sm:text-base">
                      {plan.button2}
                    </button>
                    <button className="border border-white/20 px-3 py-2 rounded-xl text-sm sm:text-base">
                      {plan.button3}
                    </button>
                  </div>

                  {/* Feature list */}
                  <ul className="pt-5 text-sm sm:text-base text-white/90 space-y-2">
                    <li>☑️ {plan.info1}</li>
                    <li>☑️ {plan.info2}</li>
                    <li>☑️ {plan.info3}</li>
                    <li>☑️ {plan.info4}</li>
                    <li>☑️ {plan.info5}</li>
                  </ul>

                  {/* CTA */}
                  <div className="mt-5">
                    <button className="w-full sm:w-auto px-4 py-3 border border-white/30 rounded-xl bg-blue-800 text-white text-base sm:text-lg">
                      {plan.button4}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

      </section>
    </>
  );
}
