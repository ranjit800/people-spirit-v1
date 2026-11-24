"use client";

import { Suspense, useCallback, useEffect, useRef } from "react";
import type { ReactNode } from "react";
import type { Swiper as SwiperInstance } from "swiper";
import { A11y, Autoplay, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/autoplay";

type MobileCardCarouselProps = {
  label: string;
  slides: ReactNode[];
};

export function MobileCardCarousel({ label, slides }: MobileCardCarouselProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const swiperRef = useRef<SwiperInstance | null>(null);
  const visibleRef = useRef(false);
  const mobileRef = useRef(false);
  const reducedMotionRef = useRef(false);

  const syncAutoplay = useCallback(() => {
    const swiper = swiperRef.current;
    if (!swiper || swiper.destroyed) return;

    if (visibleRef.current && mobileRef.current && !reducedMotionRef.current) {
      swiper.autoplay.start();
    } else {
      swiper.autoplay.stop();
    }
  }, []);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const mobileQuery = window.matchMedia("(max-width: 760px)");
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const updatePreferences = () => {
      mobileRef.current = mobileQuery.matches;
      reducedMotionRef.current = reducedMotionQuery.matches;
      syncAutoplay();
    };

    const observer = new IntersectionObserver(([entry]) => {
      visibleRef.current = entry.isIntersecting;
      syncAutoplay();
    }, { threshold: 0.2 });

    updatePreferences();
    observer.observe(container);
    mobileQuery.addEventListener("change", updatePreferences);
    reducedMotionQuery.addEventListener("change", updatePreferences);

    return () => {
      observer.disconnect();
      mobileQuery.removeEventListener("change", updatePreferences);
      reducedMotionQuery.removeEventListener("change", updatePreferences);
      swiperRef.current?.autoplay.stop();
    };
  }, [syncAutoplay]);

  return (
    <div ref={containerRef} className="mobile-card-carousel min-[761px]:hidden" aria-label={label}>
      <Suspense fallback={<div className="mobile-card-fallback">{slides[0]}</div>}>
      <Swiper
        modules={[A11y, Autoplay, Pagination]}
        slidesPerView={1}
        slidesPerGroup={1}
        spaceBetween={16}
        speed={600}
        loop
        autoplay={{ delay: 3500, disableOnInteraction: false, pauseOnMouseEnter: true }}
        pagination={{ clickable: true }}
        a11y={{ containerMessage: label }}
        onSwiper={(swiper) => {
          swiperRef.current = swiper;
          syncAutoplay();
        }}
      >
        {slides.map((slide, index) => (
          <SwiperSlide className="!h-auto" key={index}>{slide}</SwiperSlide>
        ))}
      </Swiper>
      </Suspense>
    </div>
  );
}
