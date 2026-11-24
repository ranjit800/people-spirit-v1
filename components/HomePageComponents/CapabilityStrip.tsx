"use client";

import Image from "next/image";
import marqueeSeparatorImage from "@/public/images/marq-text-separation.png";
import { useEffect, useRef } from "react";

const capabilities = [
  "Customer support",
  "Back-office",
  "Quality",
  "Process",
  "AI-assisted ops",
  "Email",
  "Chat",
];

const speed = 48;
const easingDuration = 450;

export function CapabilityStrip() {
  const trackRef = useRef<HTMLDivElement>(null);
  const firstGroupRef = useRef<HTMLDivElement>(null);
  const groupWidthRef = useRef(0);
  const offsetRef = useRef(0);
  const currentSpeedRef = useRef(speed);
  const startingSpeedRef = useRef(speed);
  const targetSpeedRef = useRef(speed);
  const transitionStartRef = useRef(0);
  const hoveredRef = useRef(false);

  function changeSpeed(target: number) {
    startingSpeedRef.current = currentSpeedRef.current;
    targetSpeedRef.current = target;
    transitionStartRef.current = performance.now();
  }

  useEffect(() => {
    const track = trackRef.current;
    const firstGroup = firstGroupRef.current;
    if (!track || !firstGroup) return;

    const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frameId = 0;
    let previousTime = 0;

    function measure() {
      groupWidthRef.current = firstGroup!.getBoundingClientRect().width;
      if (groupWidthRef.current > 0) offsetRef.current %= groupWidthRef.current;
    }

    function frame(time: number) {
      const elapsed = previousTime ? Math.min(time - previousTime, 50) : 0;
      previousTime = time;

      const progress = Math.min(Math.max((time - transitionStartRef.current) / easingDuration, 0), 1);
      const eased = 1 - (1 - progress) ** 3;
      currentSpeedRef.current = startingSpeedRef.current + (targetSpeedRef.current - startingSpeedRef.current) * eased;

      const groupWidth = groupWidthRef.current;
      if (groupWidth > 0) {
        offsetRef.current = (offsetRef.current + currentSpeedRef.current * elapsed / 1000) % groupWidth;
        track!.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;
      }
      frameId = requestAnimationFrame(frame);
    }

    function stop() {
      if (frameId) cancelAnimationFrame(frameId);
      frameId = 0;
      previousTime = 0;
    }

    function updateMotion() {
      stop();
      if (motionPreference.matches) {
        currentSpeedRef.current = 0;
        offsetRef.current = 0;
        track!.style.transform = "";
      } else if (!document.hidden) {
        currentSpeedRef.current = hoveredRef.current ? 0 : speed;
        startingSpeedRef.current = currentSpeedRef.current;
        targetSpeedRef.current = currentSpeedRef.current;
        frameId = requestAnimationFrame(frame);
      }
    }

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(firstGroup);
    motionPreference.addEventListener("change", updateMotion);
    document.addEventListener("visibilitychange", updateMotion);
    updateMotion();

    return () => {
      stop();
      observer.disconnect();
      motionPreference.removeEventListener("change", updateMotion);
      document.removeEventListener("visibilitychange", updateMotion);
    };
  }, []);

  return (
    <section className="overflow-hidden bg-[#292929] text-[#f5f5f5]" aria-label="Our capabilities">
      <div
        className="w-full overflow-hidden motion-reduce:overflow-x-auto"
        onMouseEnter={() => { hoveredRef.current = true; changeSpeed(0); }}
        onMouseLeave={() => { hoveredRef.current = false; changeSpeed(speed); }}
      >
        <div ref={trackRef} className="flex w-max will-change-transform motion-reduce:transform-none motion-reduce:will-change-auto">
          {Array.from({ length: 4 }, (_, groupIndex) => (
            <div
              className={`flex min-h-[69px] min-w-[100vw] shrink-0 items-center whitespace-nowrap max-[560px]:min-h-14 ${groupIndex ? "motion-reduce:hidden" : ""}`}
              ref={groupIndex === 0 ? firstGroupRef : undefined}
              role={groupIndex === 0 ? "list" : undefined}
              aria-hidden={groupIndex > 0 ? true : undefined}
              key={groupIndex}
            >
              {capabilities.map((item) => (
                <span className="relative flex min-w-max flex-1 items-center justify-center px-9 text-center text-base font-extrabold tracking-[.02em] uppercase max-[900px]:px-7 max-[900px]:text-sm max-[560px]:px-6 max-[560px]:text-xs" role={groupIndex === 0 ? "listitem" : undefined} key={item}>
                  {item}
                  <Image className="absolute top-1/2 right-0 h-6 w-auto -translate-y-1/2 max-[560px]:h-5" src={marqueeSeparatorImage} alt="" aria-hidden="true" width={7} height={20} loading="eager" unoptimized />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
