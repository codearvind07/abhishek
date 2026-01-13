"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useEffect } from "react";
import logo from "../../public/images/logonew.png";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  // Prevent scroll on mobile menu open
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto h-20 flex items-center justify-between px-6">

        {/* LOGO */}
        <Link href="/" className="flex items-center gap-2 select-none">
          <Image
            src={logo}
            alt="Abhishek Security"
            width={130}
            height={45}
            className="w-auto h-12 object-contain"
            priority
          />
        </Link>

        {/* DESKTOP NAV */}
        <nav className="hidden md:flex items-center gap-6 text-[15px] font-medium">

          {[
            ["Home", "/"],
            ["Security", "/#security"],
            ["Automation", "/#automation"],
          ].map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className="text-gray-700 hover:text-[#164a52] transition-colors"
            >
              {label}
            </Link>
          ))}

          {/* PRODUCTS DROPDOWN */}
          <div
            className="relative"
            onMouseEnter={() => setShowDropdown(true)}
            onMouseLeave={() => setShowDropdown(false)}
          >
            <button className="flex items-center gap-1 text-gray-700 hover:text-[#164a52] transition-colors">
              Products
              <span className="text-xs mt-0.5">▼</span>
            </button>

            <div
              className={`absolute right-0 mt-3 w-56 rounded-lg bg-white border border-gray-200 shadow-xl transition-all duration-200 origin-top ${
                showDropdown
                  ? "opacity-100 scale-100 visible"
                  : "opacity-0 scale-95 invisible"
              }`}
            >
              <div className="py-2 select-none">
                {[
                  ["CCTV Installation", "/cctv-installation"],
                  ["Alarm Systems", "/alarm-systems"],
                  ["Video Door Phones", "/video-door-phones"],
                  ["Biometric Access", "/biometric-access"],
                ].map(([label, href]) => (
                  <Link
                    key={href}
                    href={href}
                    className="block px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-[#164a52] transition-colors"
                  >
                    {label}
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {[
            ["About", "/#about"],
            ["Gallery", "/gallery"],
            ["Contact", "/#contact"],
          ].map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className="text-gray-700 hover:text-[#164a52] transition-colors"
            >
              {label}
            </Link>
          ))}
        </nav>

        {/* MOBILE MENU BUTTON */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-2xl text-gray-700 w-10 h-10 flex items-center justify-center select-none"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* MOBILE NAV */}
      <div
        className={`md:hidden bg-white border-t border-gray-200 shadow-sm transition-all duration-300 ${
          open ? "max-h-[300px] opacity-100" : "max-h-0 opacity-0 overflow-hidden"
        }`}
      >
        <nav className="flex flex-col p-4 text-gray-700 text-[15px] font-medium">
          {[
            ["Home", "/"],
            ["Security", "/#security"],
            ["Automation", "/#automation"],
            ["Products", "/products"],
            ["About", "/#about"],
            ["Gallery", "/gallery"],
            ["Contact", "/#contact"],
          ].map(([label, href]) => (
            <Link
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="py-2 border-b border-gray-100"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
