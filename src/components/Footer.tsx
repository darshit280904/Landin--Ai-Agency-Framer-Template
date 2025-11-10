"use client";

import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  return (
    <footer id="contact" className="relative w-full bg-[#020617] text-white">
      <div className="w-full h-0.5 bg-white/10"></div>
      {/* Top Section */}
      <div className="max-w-7xl mx-auto px-6 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Left Section */}
        <div>
          <Image
            src="/logo.svg"
            alt="Logo"
            width={40}
            height={40}
            className="mb-4"
          />
          <p className="text-sm text-gray-300 mb-6">
            Made remotely with 💙 and passion – Westhill Studio.
          </p>

          {/* Subscribe box */}
          <div className="flex items-center bg-white/10 rounded-full overflow-hidden max-w-xs">
            <input
              type="email"
              placeholder="Enter Your Email..."
              className="bg-transparent text-sm text-gray-300 placeholder-gray-400 px-4 py-3 w-full outline-none"
            />
            <button className="bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium px-4 py-3 whitespace-nowrap transition rounded-r-full shadow-[0_0_10px_#2563eb,0_0_30px_#2563eb80]">
              Subscribe Us
            </button>
          </div>
        </div>

        {/* Template Pages */}
        <div>
          <h3 className="font-semibold mb-4 text-gray-100">Template Pages</h3>
          <ul className="space-y-2 text-gray-400">
            {["Home", "About", "Portfolio", "Contact", "FAQ"].map((page) => (
              <li key={page}>
                <Link href="#" className="hover:text-white transition">
                  {page}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Social Links */}
        <div>
          <h3 className="font-semibold mb-4 text-gray-100">Social</h3>
          <ul className="space-y-2 text-gray-400">
            {[
              { name: "Twitter (X)", href: "https://twitter.com" },
              { name: "Instagram", href: "https://instagram.com" },
              { name: "Youtube", href: "https://youtube.com" },
              { name: "Framer", href: "https://framer.com" },
            ].map((item) => (
              <li key={item.name}>
                <Link
                  href={item.href}
                  target="_blank"
                  className="hover:text-white transition"
                >
                  {item.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Sales Section */}
        <div className="flex flex-col items-start">
          <div className="relative inline-block px-3 py-2 mb-3 tracking-widest border border-white/30 text-white rounded-xl hover:shadow-[0_0_10px_rgba(59,130,246,0.4)] transition">
            <span className="absolute top-0 left-0 w-full h-0.5 rounded-t-xl bg-linear-to-l from-black via-blue-700 to-black"></span>
            Sales - 7,360,109
          </div>
          <div className="border border-white/10 p-1 rounded-xl">
            <div className="relative w-48 h-32 rounded-xl overflow-hidden border border-white/10 hover:cursor-pointer">
              <Image
                src="/videoPhoto.jpeg"
                alt="Sales Preview"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/30"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-white/10 py-6 px-6 text-sm flex flex-col sm:flex-row justify-between items-center text-gray-400">
        <div>© 2024 Mandro Design</div>
        <div className="flex gap-4 mt-2 sm:mt-0">
          <Link href="/terms" className="hover:text-white transition">
            Terms & Conditions
          </Link>
          <Link href="/privacy" className="hover:text-white transition">
            Privacy Policy
          </Link>
        </div>
      </div>
    </footer>
  );
}
