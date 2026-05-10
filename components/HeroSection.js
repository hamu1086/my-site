"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const BACKGROUNDS = [
  "/haikei.jpeg",
  "/haikei2.JPG",
  "/haikei3.JPG",
];

const INTERVAL_MS = 2000;

export default function HeroSection() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActive((i) => (i + 1) % BACKGROUNDS.length);
    }, INTERVAL_MS);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative min-h-[min(92vh,920px)] overflow-hidden">
      {/* 背景スライド */}
      <div className="absolute inset-0 bg-kon" aria-hidden="true">
        {BACKGROUNDS.map((src, i) => (
          <div
            key={src}
            className="absolute inset-0 transition-opacity duration-[1100ms] ease-in-out"
            style={{ opacity: active === i ? 1 : 0 }}
          >
            <Image
              src={src}
              alt=""
              fill
              priority={i === 0}
              className="object-cover"
              sizes="100vw"
            />
          </div>
        ))}
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/35 to-[#f7f4ef]" />
      </div>

      <div className="relative z-10 mx-auto flex max-w-5xl flex-col items-center gap-10 px-5 pb-24 pt-24 md:flex-row md:items-center md:justify-between md:gap-16 md:pt-28">
        <div className="relative h-[min(52vw,280px)] w-[min(52vw,280px)] shrink-0 sm:h-72 sm:w-72 md:h-80 md:w-80">
          <div className="absolute inset-0 rounded-full bg-gradient-to-br from-kin/90 to-enji/80 p-[5px] shadow-2xl shadow-black/40">
            <div className="relative h-full w-full overflow-hidden rounded-full bg-[#f7f4ef]">
              <Image
                src="/ham.JPG"
                alt="伊藤優太"
                fill
                className="object-cover object-[center_15%]"
                sizes="(max-width:768px) 52vw, 320px"
                priority
              />
            </div>
          </div>
        </div>

        <div className="max-w-xl text-center md:text-left">
          <p className="font-mincho text-sm tracking-[0.35em] text-[#f5f0e6]/90">
            ポートフォリオ
          </p>
          <h1 className="mt-4 font-mincho text-4xl font-medium tracking-[0.12em] text-[#f5f0e6] drop-shadow md:text-5xl">
            伊藤優太
          </h1>
          <p className="mt-6 text-sm leading-relaxed text-[#f5f0e6]/85 md:text-base">
            愛知の祭りと慶應義塾大学での学びを軸に、制作と記録を続けています。
          </p>
        </div>
      </div>
    </section>
  );
}
