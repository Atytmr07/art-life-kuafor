"use client";

import { useState } from "react";
import Image from "next/image";

interface Props {
  src: string;
  alt: string;
  label: string;
  index: number;
}

export default function GalleryItem({ src, alt, label, index }: Props) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className="group relative overflow-hidden bg-[#F0DFDD] w-full h-full min-h-[200px] cursor-pointer">
      {/* Skeleton pulse while loading */}
      {!loaded && (
        <div className="absolute inset-0 bg-[#F0DFDD] animate-pulse" />
      )}

      <Image
        src={src}
        alt={alt}
        fill
        sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        className={`object-cover object-center transition-transform duration-700 ease-out
                    group-hover:scale-[1.05] ${loaded ? "opacity-100" : "opacity-0"}`}
        onLoad={() => setLoaded(true)}
      />

      {/* Warm dark overlay on hover */}
      <div className="absolute inset-0 bg-[#2E2520]/0 group-hover:bg-[#2E2520]/35
                      transition-colors duration-500" />

      {/* Index counter + label */}
      <div className="absolute inset-x-0 bottom-0 p-3 md:p-4
                      translate-y-1 opacity-0
                      group-hover:translate-y-0 group-hover:opacity-100
                      transition-all duration-400 ease-out
                      flex items-end justify-between">
        <span className="inline-block bg-[#FAF8F5]/95 text-[#2E2520]
                          text-[10px] font-sans tracking-[0.2em] uppercase
                          px-3 py-1.5 font-semibold">
          {label}
        </span>
        <span className="text-white/60 text-[10px] font-sans tracking-wider">
          {String(index + 1).padStart(2, "0")}
        </span>
      </div>
    </div>
  );
}
