"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, motion, useMotionValueEvent } from "framer-motion";

export function HeroSequence() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  const frameCount = 180;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const frameIndex = useTransform(scrollYProgress, [0, 1], [1, frameCount]);

  useEffect(() => {
    let loadedCount = 0;
    const loadedImages: HTMLImageElement[] = [];

    const firstImg = new Image();
    firstImg.src = `/Images/heroSection/ezgif-frame-001.png`;
    firstImg.onload = () => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext("2d");
      if (canvas && ctx) {
        canvas.width = firstImg.width;
        canvas.height = firstImg.height;
        ctx.drawImage(firstImg, 0, 0, canvas.width, canvas.height);
      }
    };
    loadedImages.push(firstImg);

    for (let i = 2; i <= frameCount; i++) {
      const img = new Image();
      const paddedIndex = i.toString().padStart(3, "0");
      img.src = `/Images/heroSection/ezgif-frame-${paddedIndex}.png`;
      img.onload = () => {
        loadedCount++;
        if (loadedCount === frameCount - 1) setIsLoaded(true);
      };
      loadedImages.push(img);
    }
    setImages(loadedImages);
  }, []);

  useMotionValueEvent(frameIndex, "change", (latest) => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    const index = Math.min(frameCount - 1, Math.max(0, Math.floor(latest) - 1));
    const img = images[index];

    if (canvas && ctx && img && img.complete) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    }
  });

  return (
    <div ref={containerRef} className="relative w-full h-[300vh] bg-transparent">
      <div className="sticky top-0 w-full h-screen overflow-hidden flex items-center justify-center">

        {/* Background Orbs */}
        <div className="absolute inset-0 z-0">
          <motion.div
            animate={{ scale: [1, 1.25, 1], opacity: [0.35, 0.55, 0.35] }}
            transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-1/4 left-1/4 w-[28rem] h-[28rem] bg-lime-400/30 rounded-full blur-[120px]"
          />
          <motion.div
            animate={{ scale: [1, 1.4, 1], opacity: [0.25, 0.5, 0.25] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
            className="absolute bottom-1/4 right-1/4 w-[32rem] h-[32rem] bg-emerald-500/25 rounded-full blur-[140px]"
          />
        </div>

        {/* Canvas */}
        <div className="relative z-10 w-full h-full flex items-center justify-center">
          <canvas
            ref={canvasRef}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Dark overlay for better text readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/10 to-black/40 z-15" />

        {/* Hero Content - Improved Accessibility */}
        <div className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center pointer-events-none px-4">

          {/* <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-3 px-6 py-3 rounded-full 
                       bg-white/90 backdrop-blur-2xl border border-white shadow-xl mb-8 mt-20 pointer-events-auto"
          >
            <span className="flex h-3 w-3 rounded-full bg-lime-500 animate-pulse" />
            <span className="text-emerald-800 text-sm font-semibold tracking-widest">
              FRESHLY PRESSED EVERY MORNING
            </span>
          </motion.div> */}

          <motion.h1
            style={{
              opacity: useTransform(scrollYProgress, [0, 0.3], [1, 0]),
              y: useTransform(scrollYProgress, [0, 0.3], [0, -70])
            }}
            className="text-5xl md:text-7xl lg:text-[5.2rem] font-bold text-white 
                       tracking-[-0.04em] leading-[1.05] mb-6 max-w-5xl
                       drop-shadow-[0_4px_20px_rgba(0,0,0,0.6)]"
          >
            Fresh Juice <br className="hidden md:block" />
            <span className="bg-gradient-to-r from-lime-300 via-white to-emerald-200 bg-clip-text text-transparent">
              Delivered Daily
            </span>
          </motion.h1>

          <motion.p
            style={{
              opacity: useTransform(scrollYProgress, [0, 0.3], [1, 0]),
              y: useTransform(scrollYProgress, [0, 0.3], [0, -40])
            }}
            className="text-lg md:text-2xl text-white/95 max-w-2xl mb-10 font-medium
                       drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)] leading-relaxed"
          >
            Cold-pressed organic juices bursting with flavor and nutrients.
            Pure nature in every bottle.
          </motion.p>
        </div>
      </div>
    </div>
  );
}