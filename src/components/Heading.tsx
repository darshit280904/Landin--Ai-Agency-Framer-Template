"use client";
import Image from "next/image";
import { useEffect, useState, useRef } from "react";
import { hero } from "../config/hero.config";
import { header } from "../config/config";

interface HeroAlert {
  alert1: string;
  alert2: string;
}
interface HeroH1 {
  line1: string;
  line2: string;
}
interface HeadingDescription {
  line1: string;
  line2: string;
}
interface HeroButton {
  button1: string;
  button2: string;
}
interface HeroLogo {
  text: string;
}
interface HeroConfig {
  heroAlert: HeroAlert;
  heroH1: HeroH1;
  headingDescription: HeadingDescription;
  heroButton: HeroButton;
  heroLogo: HeroLogo[];
}
const typedHero: HeroConfig = hero as unknown as HeroConfig;

export default function Heading() {
  const { heroAlert, heroH1, headingDescription, heroButton, heroLogo } =
    typedHero;
  const { navbar, button } = header;

  const [isBlur, setIsBlur] = useState(false);
  const [visible, setVisible] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  const lastY = useRef(0);
  const ticking = useRef(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;

      if (!ticking.current) {
        window.requestAnimationFrame(() => {
          setIsBlur(y > 8);

          const goingDown = y > lastY.current;
          const delta = Math.abs(y - lastY.current);

          if (y < 40) setVisible(true);
          else if (goingDown && delta > 6) setVisible(false);
          else if (!goingDown && delta > 6) setVisible(true);

          lastY.current = y;
          ticking.current = false;
        });
        ticking.current = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", handleEsc);
    return () => window.removeEventListener("keydown", handleEsc);
  }, []);

  return (
    <section className="relative w-full h-screen bg-black overflow-hidden">
      {/* Video Background */}
      <video
        src="/background.mp4"
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none"
        style={{ opacity: 0.6 }}
      />
      {/* Overlay */}
      <div className="absolute inset-0 w-full h-full bg-linear-to-br from-black/90 via-blue-950/50 to-black/70 z-10 pointer-events-none" />

      {/* ===== Sticky Header (responsive) ===== */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-transform duration-300 border-b border-white/20
        ${isBlur ? "backdrop-blur-md bg-black/30" : "bg-transparent"}
        ${visible ? "translate-y-0" : "-translate-y-full"}`}
      >
        {/* Desktop/Laptop header */}
        <div className="hidden lg:flex p-3 px-10 items-center w-full lg:pl-90">
          <div className="flex items-center gap-4 grow">
            <Image
              src="/logo.svg"
              alt="logo"
              width={32}
              height={32}
              priority
              className="h-6 w-8"
            />
            <div className="w-0.5 h-6 bg-white/20 ml-6" />
            <nav className="flex gap-8 ml-6 w-120">
              <a href="#home" className="hover:text-white transition">
                {navbar.home}
              </a>
              <a href="#about" className="hover:text-white transition">
                {navbar.about}
              </a>
              <a href="#portfolio" className="hover:text-white transition">
                {navbar.portfolio}
              </a>
              <a href="#contact" className="hover:text-white transition">
                {navbar.contact}
              </a>
              <a href="#faq" className="hover:text-white transition">
                {navbar.faq}
              </a>
            </nav>
          </div>
          <button className="relative w-40 p-4 rounded-2xl bg-blue-600 text-white font-semibold hover:opacity-90 lg:mr-80">
            {button.button}
          </button>
        </div>

        {/* Mobile/Tablet header: Logo + Hamburger */}
        <div className="lg:hidden flex items-center justify-between px-4 sm:px-6 py-3">
          <div className="flex items-center gap-3">
            <Image
              src="/logo.svg"
              alt="logo"
              width={28}
              height={28}
              priority
              className="h-7 w-7"
            />
            <span className="text-white/80 font-semibold"> Landin</span>
          </div>

          {/* Hamburger */}
          <button
            aria-label="Open Menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
            className="relative inline-flex items-center justify-center w-10 h-10 rounded-xl border border-white/20 text-white 
                       focus:outline-none focus:ring-2 focus:ring-white/30"
          >
            <span
              className={`block absolute h-0.5 w-5 bg-white transition-transform duration-300
              ${menuOpen ? "translate-y-0 rotate-45" : "-translate-y-2"}`}
            />
            <span
              className={`block absolute h-0.5 w-5 bg-white transition-opacity duration-300
              ${menuOpen ? "opacity-0" : "opacity-100"}`}
            />
            <span
              className={`block absolute h-0.5 w-5 bg-white transition-transform duration-300
              ${menuOpen ? "translate-y-0 -rotate-45" : "translate-y-2"}`}
            />
          </button>
        </div>

        {/* Slide-down Mobile Menu */}
        <div
          className={`lg:hidden absolute top-full left-0 right-0 overflow-hidden
          transition-all duration-300 ${
            menuOpen ? "max-h-[420px] opacity-100" : "max-h-0 opacity-0"
          }`}
        >
          <div className="bg-black/70 backdrop-blur-md border-b border-white/20 px-4 sm:px-6 py-4">
            <nav className="flex flex-col gap-3 text-white">
              <a
                onClick={() => setMenuOpen(false)}
                href="#home"
                className="py-2 border-b border-white/10"
              >
                {" "}
                {navbar.home}{" "}
              </a>
              <a
                onClick={() => setMenuOpen(false)}
                href="#about"
                className="py-2 border-b border-white/10"
              >
                {" "}
                {navbar.about}{" "}
              </a>
              <a
                onClick={() => setMenuOpen(false)}
                href="#portfolio"
                className="py-2 border-b border-white/10"
              >
                {" "}
                {navbar.portfolio}{" "}
              </a>
              <a
                onClick={() => setMenuOpen(false)}
                href="#contact"
                className="py-2 border-b border-white/10"
              >
                {" "}
                {navbar.contact}{" "}
              </a>
              <a
                onClick={() => setMenuOpen(false)}
                href="#faq"
                className="py-2"
              >
                {" "}
                {navbar.faq}{" "}
              </a>
            </nav>
            <div className="pt-4">
              <button
                onClick={() => setMenuOpen(false)}
                className="w-full py-3 rounded-xl bg-blue-600 text-white font-semibold border border-white/20"
              >
                {button.button}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* ===== Hero Content ===== */}
      <section
      id="home"
      className="
        relative isolate
        w-full
        min-h-[70vh]
        pt-24 sm:pt-28
        pb-14
        text-white
        mt-20
        z-10
      "
    >
      {/* Background (stays behind content on all screens) */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10 "
      >
        {/* tamaro existing background/linear/video overlay yaha muki do */}
        {/* example dark overlay */}
        
      </div>

      {/* Content container */}
      <div className="relative z-10 mx-auto max-w-full lg:pl-90 px-6 lg:px-8 ">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center ">
          {/* Left */}
          <div className="flex flex-col gap-6">
            {/* Badge */}
            <div className="inline-flex w-full max-w-60 items-center p-1 pl-3 text-xs font-semibold rounded-2xl bg-blue-600/20 border border-blue-600 text-blue-300">
              <div className="inline-flex items-center p-1 px-3 rounded-2xl bg-blue-600/50 border border-blue-400">
                {heroAlert.alert1}
              </div>
              <div className="ml-2 p-2 truncate">{heroAlert.alert2}</div>
            </div>

            {/* Heading */}
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-semibold leading-tight">
              <div>{heroH1.line1}</div>
              <div className="text-white bg-clip-text bg-linear-to-r from-white to-gray-400">
                {heroH1.line2}
              </div>
            </h1>

            {/* Description */}
            <p className="max-w-md text-white/70 text-base sm:text-lg">
              {headingDescription.line1} {headingDescription.line2}
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-3 pt-2">
              <button className="py-3 px-6 rounded-lg bg-white text-black font-semibold hover:bg-gray-200 transition-colors">
                {heroButton.button1}
              </button>
              <button className="py-3 px-6 rounded-lg border border-white/50 text-white font-semibold hover:bg-white/10 transition-colors">
                {heroButton.button2}
              </button>
            </div>

            {/* Logo Ticker (optional on mobile) */}
            <div className="relative pt-8 w-full hidden sm:block">
              <div className="h-px bg-linear-to-l from-transparent via-white/50 to-transparent w-full mb-6" />
              <div className="relative max-w-full mx-auto text-teal-50">
                <div className="absolute inset-x-0 top-0 h-16 z-10 pointer-events-none" />
                <div className="absolute inset-x-0 bottom-0 h-16 z-10 pointer-events-none" />
                <div className="flex overflow-hidden select-none">
                  {[0, 1].map((i) => (
                    <div
                      key={i}
                      aria-hidden={i === 1}
                      className="flex animate-scroll-left shrink-0 min-w-full will-change-transform"
                    >
                      {heroLogo.map((logo: { text: string }, idx: number) => (
                        <div
                          key={idx}
                          className="px-6 md:px-8 flex items-center justify-center -z-10"
                        >
                          <div className="text-lg md:text-xl font-semibold whitespace-nowrap">
                            {logo.text}
                          </div>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right visual */}
          <div className="flex justify-center lg:justify-end mr-70">
            <div className="relative w-full max-w-sm sm:max-w-md">
                <div className="relative z-10 rounded-2xl ring-1 ring-white/20 bg-black/30 overflow-hidden">
                  <div className="border border-white/20 p-1 rounded-2xl">
                <Image
                  src="/videoPhoto.jpeg"
                  alt="Creative visual element"
                  width={800}
                  height={800}
                  priority
                  className="w-full h-auto aspect-4/3 sm:aspect-video object-cover border border-white/20 rounded-2xl "
                  sizes="(max-width: 640px) 90vw, (max-width: 1024px) 50vw, 500px"
                    />
                    </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
    </section>
  );
}
