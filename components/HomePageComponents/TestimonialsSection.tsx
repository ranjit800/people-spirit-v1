"use client";

import { useRef } from "react";
import type { Swiper as SwiperInstance } from "swiper";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import { HomeReveal } from "@/components/home-reveal";
import { MobileCardCarousel } from "./MobileCardCarousel";
import { testimonials } from "./content";

const carouselTestimonials = [...testimonials, ...testimonials];

function TestimonialCard({ item, index }: { item: (typeof testimonials)[number]; index: number }) {
  const isBlue = index % testimonials.length === 1;

  return (
    <blockquote className={`m-0 flex aspect-[1.19] min-h-[320px] flex-col rounded-3xl p-[34px] text-[#303634] max-[700px]:aspect-auto ${isBlue ? "bg-[#72b9dd] text-white" : "bg-[#bdd09f]"}`}>
      <div className={`mb-7 tracking-[.12em] ${isBlue ? "text-[#ffde59]" : "text-[#1f2824]"}`} aria-label="Five stars">
        ★★★★★
      </div>
      <p className={`flex-1 text-[clamp(1rem,1.25vw,1.2rem)] leading-[1.55] font-medium italic ${isBlue ? "!text-white" : "!text-[#303634]"}`}>
        “{item.quote}”
      </p>
      <footer className={`flex items-center gap-4 border-t pt-[18px] ${isBlue ? "border-white/50" : "border-[#283b2c50]"}`}>
        <span className={`grid h-[52px] w-[52px] shrink-0 place-items-center rounded-full text-sm font-extrabold text-white ${isBlue ? "bg-[#2c5264]" : "bg-[#344136]"}`}>
          {item.initials}
        </span>
        <div>
          <strong className="block text-sm">{item.name}</strong>
          <small className={`block text-[.8rem] leading-tight ${isBlue ? "text-white/80" : "text-[#405159]"}`}>
            {item.role}
          </small>
        </div>
      </footer>
    </blockquote>
  );
}

export function TestimonialsSection() {
  const swiperRef = useRef<SwiperInstance | null>(null);

  return (
    <section className="pt-[50px] pb-[115px] max-[800px]:pb-20 max-[560px]:pb-16" aria-labelledby="testimonials-title">
      <div className="container">
        <HomeReveal className="mb-[60px] flex items-end justify-between gap-[30px] max-[700px]:mb-10 max-[700px]:flex-col max-[700px]:items-start">
          <div>
            <span className="mb-[18px] block text-xs font-extrabold tracking-[.12em] text-[#72bedd] uppercase">
              Proven partnerships
            </span>
            <h2 id="testimonials-title" className="m-0 text-[clamp(2.5rem,3.5vw,3.25rem)] leading-[1.08] font-extrabold max-[560px]:text-[2.3rem]">
              What our partners say
            </h2>
          </div>
          <div className="desktop-testimonial-controls flex shrink-0 gap-[15px] max-[700px]:self-end">
            <button className="h-11 w-11 cursor-pointer border-0 bg-transparent text-3xl text-[#70b9dc] hover:text-[var(--foreground)]" type="button" aria-label="Previous testimonial" onClick={() => swiperRef.current?.slidePrev()}>
              ←
            </button>
            <button className="h-11 w-11 cursor-pointer border-0 bg-transparent text-3xl text-[#70b9dc] hover:text-[var(--foreground)]" type="button" aria-label="Next testimonial" onClick={() => swiperRef.current?.slideNext()}>
              →
            </button>
          </div>
        </HomeReveal>

        <HomeReveal delay={0.12}>
          <div className="desktop-testimonial-carousel">
            <Swiper
              spaceBetween={30}
              slidesPerView={1}
              slidesPerGroup={1}
              breakpoints={{ 701: { slidesPerView: 2 }, 1101: { slidesPerView: 3 } }}
              loop
              speed={600}
              onSwiper={(swiper) => { swiperRef.current = swiper; }}
            >
              {carouselTestimonials.map((item, index) => (
                <SwiperSlide className="!h-auto" key={`${item.name}-${index}`}>
                  <TestimonialCard item={item} index={index} />
                </SwiperSlide>
              ))}
            </Swiper>
          </div>
          <MobileCardCarousel
            label="Partner testimonials"
            slides={testimonials.map((item, index) => <TestimonialCard item={item} index={index} key={`${item.name}-${index}`} />)}
          />
        </HomeReveal>
      </div>
    </section>
  );
}
