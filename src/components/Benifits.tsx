"use client";
import Image from "next/image";
import { benifits } from "../config/benifits.config";

export default function Process() {
  const { benifitsAlert, benifitsH1, benifitsbutton } = benifits;

  return (
    <>
      {/* ================= MOBILE & TABLET (lg:hidden) ================= */}
      <div className="block lg:hidden px-4">
        {/* Alert */}
        <div className="flex justify-center mb-5">
          <div className="relative inline-block px-3 py-2 tracking-widest border border-white/30 text-white rounded-xl">
            <span className="absolute top-0 left-0 w-full h-0.5 rounded-t-xl bg-linear-to-l from-black via-blue-700 to-black" />
            • {benifitsAlert.alert}
          </div>
        </div>

        {/* Heading */}
        <div className="text-center font-bold leading-tight mt-5">
          <div className="text-2xl sm:text-4xl">{benifitsH1.line1}</div>
          <div className="text-white/60 text-base sm:text-lg mt-1">
            {benifitsH1.line2}
          </div>
        </div>

        {/* Chips row (wrap) */}
        <div className="flex flex-wrap gap-2 sm:gap-3 justify-center mt-5">
          <Chip>{benifitsbutton.button1}</Chip>
          <Chip>{benifitsbutton.button2}</Chip>
          <Chip>{benifitsbutton.button3}</Chip>
          <Chip>{benifitsbutton.button4}</Chip>
          <Chip>{benifitsbutton.button5}</Chip>
          <Chip>{benifitsbutton.button6}</Chip>
          <Chip>{benifitsbutton.button7}</Chip>
          <Chip>{benifitsbutton.button8}</Chip>
          <Chip>{benifitsbutton.button9}</Chip>
          <Chip>{benifitsbutton.button10}</Chip>

          <button className="text-black bg-white rounded-2xl px-4 py-2">
            Contact Now
          </button>
        </div>

        {/* Cards stacked vertically */}
        <div className="space-y-6 mt-10">
          {/* Card 1 */}
          <div className="p-4 sm:p-5 rounded-2xl border border-white/20">
            <Image
              src="/benifits1.jpg"
              alt="benifits"
              width={1000}
              height={600}
              className="w-full h-48 sm:h-56 object-cover rounded-xl"
            />
            <div className="font-semibold text-xl mt-5">
              Submit Unlimited Requests
            </div>
            <div className="w-40 sm:w-64 h-0.5 bg-linear-to-l from-black via-white/50 to-black mt-4 mb-4" />
            <div className="text-white/80 text-sm sm:text-base leading-relaxed">
              <div>
                Enjoy the freedom to submit unlimited requests without any
                restrictions.
              </div>
              <div>
                Whether you need design tweaks, we’re here to assist you at
                every step.
              </div>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 mt-5">
              <button className="border border-white/20 px-4 py-3 rounded-2xl">
                Book An Appointment
              </button>
              <button className="border border-white/20 px-4 py-3 rounded-2xl">
                What is Landin?
              </button>
            </div>
          </div>

          {/* Card 2 */}
          <div className="p-4 sm:p-5 rounded-2xl border border-white/20">
            <Image
              src="/benifits2.jpg"
              alt="benifits"
              width={1000}
              height={600}
              className="w-full h-44 sm:h-56 object-cover rounded-xl"
            />
            <div className="font-semibold text-xl mt-5">
              Requests & Revisions{" "}
              <button className="ml-2 border border-white/20 bg-indigo-600 px-2 rounded-xl text-sm">
                New
              </button>
            </div>
            <div className="w-40 sm:w-64 h-0.5 bg-linear-to-l from-black via-white/50 to-black mt-4 mb-4" />
            <div className="text-white/80 text-sm sm:text-base leading-relaxed">
              <div>Our process includes multiple rounds of requests and</div>
              <div>
                revisions, ensuring that your feedback is incorporated and that
                the final product meets your expectations.
              </div>
            </div>
          </div>

          {/* Card 3 */}
          <div className="p-4 sm:p-5 rounded-2xl border border-white/20">
            <Image
              src="/benifits3.jpg"
              alt="benifits"
              width={1000}
              height={600}
              className="w-full h-40 sm:h-48 object-cover rounded-xl"
            />
            <div className="font-semibold text-xl mt-5">Quick Turnaround</div>
            <div className="w-32 sm:w-40 h-0.5 bg-linear-to-l from-black via-white/50 to-black mt-4 mb-4" />
            <div className="text-white/80 text-sm sm:text-base leading-relaxed">
              We prioritize efficiency without compromising quality.
            </div>
          </div>

          {/* Card 4 */}
          <div className="p-4 sm:p-5 rounded-2xl border border-white/20">
            <Image
              src="/benifits4.jpg"
              alt="benifits"
              width={1000}
              height={600}
              className="w-full h-40 sm:h-48 object-cover rounded-xl"
            />
            <div className="font-semibold text-xl mt-5">Publish in Seconds</div>
            <div className="w-32 sm:w-40 h-0.5 bg-linear-to-l from-black via-white/50 to-black mt-4 mb-4" />
            <div className="text-white/80 text-sm sm:text-base leading-relaxed">
              Publish your site in seconds with our streamlined process.
            </div>
          </div>

          {/* Card 5 */}
          <div className="p-4 sm:p-5 rounded-2xl border border-white/20">
            <Image
              src="/benifits5.jpg"
              alt="benifits"
              width={1000}
              height={600}
              className="w-full h-44 sm:h-56 object-cover rounded-xl"
            />
            <div className="font-semibold text-xl mt-5">
              Requests & Revisions{" "}
              <button className="ml-2 border border-white/20 bg-indigo-600 px-2 rounded-xl text-sm">
                New
              </button>
            </div>
            <div className="w-32 sm:w-40 h-0.5 bg-linear-to-l from-black via-white/50 to-black mt-4 mb-4" />
            <div className="text-white/80 text-sm sm:text-base leading-relaxed">
              Whether you are just starting or scaling up, our flexible pricing
              plans are designed to fit your needs and budget, so you can get
              started without any financial stress.
            </div>
          </div>
        </div>

        {/* Bottom divider */}
        <div className="w-full h-0.5 bg-linear-to-l from-black via-white/40 to-black my-12" />
      </div>

      {/* ================= DESKTOP/LAPTOP (ORIGINAL — UNCHANGED) ================= */}
      <div className="hidden lg:block">
        <div className="flex justify-center mb-5">
          <div className="relative inline-block px-3 py-2 tracking-widest border border-white/30 text-white rounded-xl hover:shadow-[0_0_10px_rgba(59,130,246,0.4)] transition">
            <span className="absolute top-0 left-0 w-full h-0.5 rounded-t-xl bg-linear-to-l from-black via-blue-700 to-black"></span>
            • {benifitsAlert.alert}
          </div>
        </div>
        <div className=" pl-110 text-xl lg:text-5xl font-bold leading-tight mt-5">
          <div className="flex  gap-10">{benifitsH1.line1}</div>
          <div className="flex  gap-10 text-white/50">{benifitsH1.line2}</div>
        </div>
        <div className="flex gap-5 mb-5 pl-110 mt-5">
          <div className="border border-white/20 rounded-2xl  p-2 px-5">
            {benifitsbutton.button1}
          </div>
          <div className="border border-white/20 rounded-2xl  p-2 px-5">
            {benifitsbutton.button2}
          </div>
          <div className="border border-white/20 rounded-2xl  p-2 px-5">
            {benifitsbutton.button3}
          </div>
          <div className="border border-white/20 rounded-2xl  p-2 px-5">
            {benifitsbutton.button4}
          </div>
          <div className="border border-white/20 rounded-2xl  p-2 px-5">
            {benifitsbutton.button5}
          </div>
          <div className="border border-white/20 rounded-2xl  p-2 px-5">
            {benifitsbutton.button6}
          </div>
        </div>
        <div className="flex gap-5 pl-110 mt-5">
          <div className="border border-white/20 rounded-2xl  p-2 px-5">
            {benifitsbutton.button7}
          </div>
          <div className="border border-white/20 rounded-2xl  p-2 px-5">
            {benifitsbutton.button8}
          </div>
          <div className="border border-white/20 rounded-2xl  p-2 px-5">
            {benifitsbutton.button9}
          </div>
          <div className="border border-white/20 rounded-2xl  p-2 px-5 ">
            {benifitsbutton.button10}
          </div>
          <button className="text-black bg-white rounded-2xl p-2 hover:cursor-pointer">
            Contact Now
          </button>
        </div>

        <div className="flex">
          <div>
            <div className="p-5 rounded-2xl border border-white/20 w-190 mt-20 ml-70">
              <Image
                src="/benifits1.jpg"
                alt="benifits"
                width={1000}
                height={1000}
                className="w-180 h-80"
              />
              <div className="font-semibold text-xl mt-5">
                Submit Unlimited Requests
              </div>
              <div className="w-80 h-0.5 bg-linear-to-l from-black via-white/50 to-black mt-5 mb-5"></div>
              <div className="t">
                <div className="">
                  Enjoy the freedom to submit unlimited requests without any
                  restrictions.{" "}
                </div>
                <div className="">
                  Whether you need design tweaks, we’re here to assist you at
                  every step.
                </div>
              </div>
              <div className="flex gap-5 mt-5  ">
                <button className="border border-white/20 p-3 rounded-2xl">
                  Book An Appointment
                </button>
                <button className="border border-white/20 p-3 rounded-2xl">
                  What is Landin?
                </button>
              </div>
            </div>
          </div>

          <div>
            <div>
              <div>
                <div className="p-5 rounded-2xl border border-white/20 w-120 mt-20 ml-10">
                  <Image
                    src="/benifits2.jpg"
                    alt="benifits"
                    width={1000}
                    height={1000}
                    className="w-100 h-60"
                  />
                  <div className="font-semibold text-xl mt-5">
                    Requests & Revisions{" "}
                    <span>
                      <button className="border border-white/20 bg-indigo-600 px-1 rounded-xl">
                        New
                      </button>
                    </span>
                  </div>
                  <div className="w-80 h-0.5 bg-linear-to-l from-black via-white/50 to-black mt-5 mb-5"></div>
                  <div className="t">
                    <div className="">
                      Our process includes multiple rounds of requests and
                    </div>
                    <div className="">
                      revisions, ensuring that your feedback is incorporated and
                      <br />
                      that the final product meets your expectations.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex">
          <div>
            <div className="p-5 rounded-2xl border border-white/20 w-90 mt-10 ml-70">
              <Image
                src="/benifits3.jpg"
                alt="benifits"
                width={1000}
                height={1000}
                className="w-80 h-40"
              />
              <div className="font-semibold text-xl mt-5">Quick Turnaround</div>
              <div className="w-50 h-0.5 bg-linear-to-l from-black via-white/50 to-black mt-5 mb-5"></div>
              <div className="t">
                <div className="">
                  We prioritize efficiency without <br /> compromising quality.
                </div>
              </div>
            </div>
          </div>

          <div>
            <div className="p-5 rounded-2xl border border-white/20 w-90 mt-10 ml-10">
              <Image
                src="/benifits4.jpg"
                alt="benifits"
                width={1000}
                height={1000}
                className="w-80 h-40"
              />
              <div className="font-semibold text-xl mt-5">Publish in Seconds</div>
              <div className="w-50 h-0.5 bg-linear-to-l from-black via-white/50 to-black mt-5 mb-5"></div>
              <div className="t">
                <div className="">
                  Publish your site in seconds with our <br /> streamlined
                  process.
                </div>
              </div>
            </div>
          </div>

          <div>
            <div>
              <div>
                <div className="p-5 rounded-2xl border border-white/20 w-120  ml-10 -mt-15">
                  <Image
                    src="/benifits5.jpg"
                    alt="benifits"
                    width={1000}
                    height={1000}
                    className="w-100 h-60"
                  />
                  <div className="font-semibold text-xl mt-5">
                    Requests & Revisions{" "}
                    <span>
                      <button className="border border-white/20 bg-indigo-600 px-1 rounded-xl">
                        New
                      </button>
                    </span>
                  </div>
                  <div className="w-50 h-0.5 bg-linear-to-l from-black via-white/50 to-black mt-5 mb-5"></div>
                  <div className="t">
                    <div className="">
                      Whether you are just starting or scaling up, our flexible{" "}
                      <br />
                      pricing plans are designed to fit your needs and budget,{" "}
                      <br /> so you can get started without any financial
                      stress.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center">
          <div className="w-300 h-0.5 bg-linear-to-l from-black via-white/50 to-black mt-20 mb-20"></div>
        </div>
      </div>
    </>
  );
}

/* ---- small helper for pill chips ---- */
function Chip({ children }: { children: React.ReactNode }) {
  return (
    <span className="border border-white/20 rounded-2xl px-4 py-2 text-sm sm:text-base whitespace-nowrap">
      {children}
    </span>
  );
}
