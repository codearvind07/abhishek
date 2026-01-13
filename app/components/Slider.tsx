"use client";

import { useEffect, useState } from "react";

const slides = [
  {
    src: "/images/slider1.jpg",
    title: "Reliable CCTV & Security Solutions",
    subtitle: "Professional installation for homes, offices & industries.",
    cta: "Learn More",
  },
  {
    src: "/images/slider2.jpg",
    title: "Smart Monitoring",
    subtitle: "View and control your cameras anywhere, anytime.",
    cta: "Get A Quote",
  },
  {
    src: "/images/slider3.jpg",
    title: "Professional Installation",
    subtitle: "DVR/NVR setup, wired and wireless cameras.",
    cta: "Our Services",
  },
  {
    src: "/images/slider4.jpg",
    title: "Maintenance & Support",
    subtitle: "Reliable maintenance plans to keep you secure.",
    cta: "Contact Us",
  },
];

export default function HeroSlider({ auto = true, interval = 4500 }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (!auto || paused) return;
    const timer = setInterval(
      () => setIndex((i) => (i === slides.length - 1 ? 0 : i + 1)),
      interval
    );
    return () => clearInterval(timer);
  }, [auto, interval, paused]);

  return (
    <div
      className="relative w-full overflow-hidden 
        h-[420px] sm:h-[480px] md:h-[550px] lg:h-[600px]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* SLIDES */}
      <div
        className="h-full w-full flex transition-transform duration-1000 ease-[cubic-bezier(.22,1,.36,1)]"
        style={{ transform: `translateX(-${index * 100}%)` }}
      >
        {slides.map((s, i) => (
          <div key={s.src} className="relative w-full flex-shrink-0 h-full">
            <div className="flex flex-col md:flex-row h-full">

              {/* IMAGE FIRST ON MOBILE */}
              <div className="relative flex-1 md:w-[60%] order-1 md:order-2">
                <img
                  src={s.src}
                  alt={s.title}
                  className={`absolute inset-0 w-full h-full object-cover transition-transform duration-1000 ${
                    i === index ? "scale-[1.06]" : "scale-100"
                  }`}
                />
                <div className="absolute inset-0 bg-black/10" />
              </div>

              {/* TEXT BELOW ON MOBILE */}
              <div
                className="order-2 md:order-1 md:w-[40%] flex items-center justify-center 
                  px-6 py-6 text-white
                  bg-gradient-to-b from-[#6968A6] via-[#8e79b7] to-[#eeb5a8]"
              >
                <div className="max-w-md space-y-3 text-center md:text-left">
                  <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-semibold leading-tight">
                    {s.title}
                  </h1>
                  <p className="text-sm sm:text-base md:text-lg">
                    {s.subtitle}
                  </p>

                  {/* CTA BUTTON */}
                  <button className="mt-3 px-5 sm:px-6 py-2.5 rounded-lg bg-white text-[#164a52] font-medium shadow hover:bg-gray-100 transition">
                    {s.cta}
                  </button>
                </div>
              </div>

            </div>
          </div>
        ))}
      </div>

      {/* ARROWS */}
      <button
        onClick={() => setIndex((i) => (i === 0 ? slides.length - 1 : i - 1))}
        className="absolute left-3 md:left-5 top-1/2 -translate-y-1/2 bg-white/90 text-black rounded-full w-9 h-9 md:w-10 md:h-10 flex items-center justify-center shadow hover:bg-white transition"
      >
        ‹
      </button>

      <button
        onClick={() => setIndex((i) => (i === slides.length - 1 ? 0 : i + 1))}
        className="absolute right-3 md:right-5 top-1/2 -translate-y-1/2 bg-white/90 text-black rounded-full w-9 h-9 md:w-10 md:h-10 flex items-center justify-center shadow hover:bg-white transition"
      >
        ›
      </button>

      {/* DOTS */}
      <div className="absolute bottom-4 w-full flex justify-center gap-2">
        {slides.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`w-2.5 h-2.5 md:w-3 md:h-3 rounded-full transition-all ${
              index === i ? "bg-white scale-125" : "bg-white/50"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
