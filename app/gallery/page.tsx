"use client";

import Image from "next/image";
import Link from "next/link";
import Header from "../components/Header";

export default function GalleryPage() {
  return (
    <>
      <Header />

      <main className="w-full bg-gray-50 min-h-screen pt-24 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">

          {/* PAGE HEADER */}
          <div className="mb-12 text-center">
            <h1 className="text-4xl font-bold text-[#0f2b33]">Gallery</h1>
            <p className="text-gray-600 text-sm mt-2">
              Installation & Smart Monitoring Showcase
            </p>
          </div>

          {/* MASONRY GRID LAYOUT */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 auto-rows-[120px] sm:auto-rows-[160px] md:auto-rows-[200px]">

            {/* tall */}
            <div className="relative col-span-1 md:row-span-2 rounded-xl overflow-hidden shadow">
              <Image
                src="/images/slider1.jpg"
                alt="gallery image 1"
                fill
                className="object-cover rounded-xl"
                loading="lazy"
              />
            </div>

            {/* wide */}
            <div className="relative col-span-1 lg:col-span-2 rounded-xl overflow-hidden shadow">
              <Image
                src="/images/slider2.jpg"
                alt="gallery image 2"
                fill
                className="object-cover rounded-xl"
                loading="lazy"
              />
            </div>

            {/* small */}
            <div className="relative col-span-1 rounded-xl overflow-hidden shadow">
              <Image
                src="/images/camera1.jpg"
                alt="gallery image 3"
                fill
                className="object-cover rounded-xl"
                loading="lazy"
              />
            </div>

            {/* tall */}
            <div className="relative col-span-1 md:row-span-2 rounded-xl overflow-hidden shadow">
              <Image
                src="/images/slider3.jpg"
                alt="gallery image 4"
                fill
                className="object-cover rounded-xl"
                loading="lazy"
              />
            </div>

            {/* wide */}
            <div className="relative col-span-1 sm:col-span-2 lg:col-span-2 rounded-xl overflow-hidden shadow">
              <Image
                src="/images/slider3.jpg"
                alt="gallery image 5"
                fill
                className="object-cover rounded-xl"
                loading="lazy"
              />
            </div>

            {/* wide full row */}
            <div className="relative col-span-1 sm:col-span-2 lg:col-span-3 rounded-xl overflow-hidden shadow">
              <Image
                src="/images/smartmonitor.jpg"
                alt="gallery image 6"
                fill
                className="object-cover rounded-xl"
                loading="lazy"
              />
            </div>

          </div>

         
        </div>
      </main>
    </>
  );
}