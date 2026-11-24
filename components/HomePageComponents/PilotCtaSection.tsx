import Image from "next/image";
import Link from "next/link";
import officeSupportImage from "@/public/images/home/office-support.webp";
import { HomeReveal } from "@/components/home-reveal";

const outcomes = [
  { label: "98%+ Service Level", position: "top-[9%] left-[71%]", color: "bg-[#b9d7e3]", dot: "bg-white" },
  { label: "< 12 sec First Response Time", position: "top-[28%] left-[79%]", color: "bg-[#c2d9a1]", dot: "bg-white" },
  { label: "Optimised AHT", position: "top-[43%] left-[64%]", color: "bg-white", dot: "bg-[#72bedd]" },
  { label: "Repeat Reduction", position: "top-[60%] left-[82%]", color: "bg-[#b9d7e3]", dot: "bg-white" },
  { label: "Elevated CSAT", position: "top-[72%] left-[60%]", color: "bg-[#c2d9a1]", dot: "bg-white" },
  { label: "90%+ Quality Standard", position: "top-[85%] left-[79%]", color: "bg-white", dot: "bg-[#72bedd]" },
];

export function PilotCtaSection() {
  return (
    <section
      className="container relative mb-[105px] flex aspect-[2.56] min-h-[620px] items-center overflow-hidden rounded-[36px] bg-[#242424] text-white max-[900px]:aspect-auto max-[900px]:min-h-0 max-[900px]:flex-col max-[900px]:items-stretch max-[560px]:mb-[50px] max-[560px]:rounded-[26px]"
      aria-labelledby="pilot-title"
    >
      <Image
        className="object-cover"
        src={officeSupportImage}
        alt=""
        fill
        sizes="(max-width: 1660px) 100vw, 1660px"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#202020df] via-[#202020c9] to-[#202020a8]" />

      <HomeReveal className="relative z-[1] max-w-[900px] py-[70px] pr-10 pl-[clamp(30px,5vw,85px)] max-[900px]:max-w-none max-[900px]:pb-0 max-[560px]:px-[30px] max-[560px]:pt-12" delay={0.1}>
        <span className="mb-[35px] inline-flex items-center gap-2.5 rounded-full bg-[#b5cf91] px-[18px] py-[9px] text-sm font-semibold text-white max-[560px]:mb-7 max-[560px]:text-xs">
          <span className="h-2.5 w-2.5 rounded-full bg-white" aria-hidden="true" />
          Zero-risk onboarding
        </span>
        <h2
          id="pilot-title"
          className="mb-[32px] text-[clamp(2.65rem,3.8vw,4rem)] leading-[.99] font-extrabold text-white max-[900px]:text-[clamp(2.3rem,5vw,3.4rem)] max-[560px]:mb-6 max-[560px]:text-[clamp(2rem,8vw,2.6rem)]"
        >
          Ready to move work to<br />a partner you can<br />measure?
        </h2>
        <p className="mb-[34px] max-w-[760px] text-[clamp(1rem,1.35vw,1.4rem)] leading-[1.5] !text-[#d1d6d5] max-[560px]:text-base">
          Launch a focused 30–50 seat pilot and scale once it&apos;s proven.
          <br className="max-[560px]:hidden" /> No long multi-year lock-in without results.
        </p>
        <Link className="font-inter inline-flex items-center gap-1 font-extrabold text-[#a9ce69]" href="/contact">
          Start a Pilot <span aria-hidden="true">↗</span>
        </Link>
      </HomeReveal>

      <div
        className="pointer-events-none absolute inset-0 z-[1] max-[900px]:relative max-[900px]:mt-8 max-[900px]:flex max-[900px]:flex-wrap max-[900px]:gap-3 max-[900px]:px-[clamp(30px,5vw,85px)] max-[900px]:pb-[50px] max-[560px]:px-[30px]"
        aria-label="Pilot outcomes"
      >
        {outcomes.map((outcome) => (
          <span
            className={`absolute inline-flex items-center gap-2.5 rounded-full px-4 py-[10px] text-sm font-semibold whitespace-nowrap text-[#34414a] shadow-sm max-[900px]:static max-[560px]:text-xs ${outcome.position} ${outcome.color}`}
            key={outcome.label}
          >
            <span className={`h-3 w-3 shrink-0 rounded-full ${outcome.dot}`} aria-hidden="true" />
            {outcome.label}
          </span>
        ))}
      </div>
    </section>
  );
}
