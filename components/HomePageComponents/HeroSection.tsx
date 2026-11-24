import Image from "next/image";
import heroRightImage from "@/public/images/hero-right-img.png";
import Link from "next/link";
import { HomeReveal } from "@/components/home-reveal";

export function HeroSection() {
  return (
    <section className="overflow-hidden bg-[var(--background)]" aria-labelledby="home-title">
  <div className="container relative grid min-h-237.5 grid-cols-[51%_49%] items-center pt-15 pb-25 max-[1100px]:min-h-180 max-[1100px]:pb-22.5 max-[800px]:min-h-0 max-[800px]:grid-cols-1 max-[800px]:pt-17.5 max-[800px]:pb-13.75 max-[560px]:pt-15 max-[560px]:pb-10">
        <HomeReveal className="relative z-10" trigger="load" delay={0.05}>
          <h1
            id="home-title"
            className="mb-8 text-[clamp(3.8rem,5.65vw,5.8rem)] leading-[1.04] font-bold tracking-[-.07em] text-(--foreground) max-[1100px]:mb-7 max-[1100px]:text-[clamp(2.85rem,5.2vw,3.5rem)] max-[800px]:max-w-185 max-[800px]:text-[clamp(2.9rem,7vw,4.25rem)] max-[560px]:text-[clamp(2.65rem,10vw,4rem)]"
          >
            Customer<br />experience.<br />
            <em className="bg-linear-to-r from-[#6bbce2] to-[#a5ce6d] bg-clip-text whitespace-nowrap text-transparent max-[900px]:whitespace-normal italic">Business process.</em><br />
            People handled.
          </h1>
          <p className="mb-[45px] max-w-[590px] text-[clamp(1.05rem,1.35vw,1.35rem)] leading-[1.42] text-[var(--muted)] max-[1100px]:mb-8 max-[1100px]:max-w-[405px] max-[1100px]:text-[15px] max-[1100px]:leading-[1.35] max-[560px]:text-base">
            We help ambitious businesses scale customer support and back-office operations with trained teams, measurable SLAs and AI-assisted workflows.
          </p>
          <div className="flex flex-wrap items-center gap-4 max-[1100px]:gap-3">
            <Link className="font-inter inline-flex items-center gap-5 rounded-full bg-[#a9ce69] py-[13px] pr-[14px] pl-6 text-sm font-extrabold text-[#242824] shadow-[0_12px_20px_#202b1c12] transition-transform hover:-translate-y-0.5 max-[1100px]:gap-3 max-[1100px]:py-2 max-[1100px]:pr-2 max-[1100px]:pl-5 max-[1100px]:text-xs" href="/contact">
              Partner with us <span className="grid h-7 w-7 place-items-center rounded-full bg-[#272727] text-white max-[1100px]:h-6 max-[1100px]:w-6" aria-hidden="true">↗</span>
            </Link>
            <Link className="font-inter inline-flex items-center gap-5 rounded-full border border-[var(--line)] bg-[var(--background)] py-[13px] pr-[14px] pl-6 text-sm font-extrabold shadow-[0_12px_20px_#202b1c0d] transition-transform hover:-translate-y-0.5 max-[1100px]:gap-3 max-[1100px]:py-2 max-[1100px]:pr-2 max-[1100px]:pl-5 max-[1100px]:text-xs" href="/services">
              Explore Services <span className="grid h-7 w-7 place-items-center rounded-full bg-[var(--soft)] max-[1100px]:h-6 max-[1100px]:w-6" aria-hidden="true">→</span>
            </Link>
          </div>
          <div className="mt-[52px] text-[.7rem] font-extrabold tracking-[.035em] text-[#8d99a2] uppercase max-[1100px]:mt-[34px] max-[1100px]:text-[.56rem] max-[560px]:leading-relaxed">
            Customer-first delivery <span className="mx-2 text-[#90c8db]">·</span> India + global markets <span className="mx-2 text-[#90c8db]">·</span> Flexible scaling
          </div>
        </HomeReveal>

        <HomeReveal className="w-full max-w-[675px] justify-self-end self-center max-[800px]:mx-auto max-[800px]:mt-6 max-[800px]:max-w-155 max-[800px]:justify-self-center" trigger="load" delay={0.22}>
          <Image className="h-auto w-full" src={heroRightImage} alt="Customer support specialist with email, analytics, headset and quality illustrations" width={675} height={722} sizes="(max-width: 800px) 100vw, (max-width: 1460px) 49vw, 675px" priority />
        </HomeReveal>

        <a className="absolute bottom-[30px] left-1/2 grid h-[46px] w-[46px] -translate-x-1/2 place-items-center rounded-full border border-[var(--line)] text-2xl text-[var(--foreground)] max-[1100px]:bottom-[24px] max-[800px]:static max-[800px]:col-span-full max-[800px]:mx-auto max-[800px]:mt-6 max-[800px]:translate-x-0" href="#about" aria-label="Scroll to about section">↓</a>
      </div>
    </section>
  );
}
