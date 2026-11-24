import Image from "next/image";
import officeCollaborationImage from "@/public/images/home/office-collaboration.webp";
import { reasons } from "./content";
import { HomeReveal } from "@/components/home-reveal";

type ReasonIconName = (typeof reasons)[number]["icon"];

function ReasonIcon({ name }: { name: ReasonIconName }) {
  return (
    <svg aria-hidden="true" className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {name === "human" && <><path d="M8 13.5 11 16l5-6" /><path d="M4 18.5 7.5 20l3.5-1.5 5-5.5a2 2 0 0 0-2.8-2.8L9 14" /><path d="M15 4.5c.4-1.5 2.6-1.5 3 0 .4-1.5 2.6-1.5 3 0 .4 1.6-1.5 3.1-3 4.2-1.5-1.1-3.4-2.6-3-4.2Z" /></>}
      {name === "measured" && <><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M8 9h8M8 12h8M8 15h5" /></>}
      {name === "flexible" && <><rect x="3" y="5" width="11" height="14" rx="2" /><rect x="16" y="8" width="5" height="9" rx="1.5" /></>}
      {name === "ai" && <><circle cx="9" cy="8" r="3" /><path d="M4 19v-1a5 5 0 0 1 8-4M18 5v4m-2-2h4M17 14l1 2 2 1-2 1-1 2-1-2-2-1 2-1 1-2Z" /></>}
    </svg>
  );
}

export function WhySection() {
  return (
    <section className="bg-[var(--soft)] py-[115px] max-[800px]:py-20 max-[560px]:py-16" aria-labelledby="why-title">
      <div className="container grid grid-cols-2 items-center gap-[62px] max-[800px]:grid-cols-1 max-[800px]:gap-12">
        <HomeReveal className="relative aspect-[11/10] w-full rounded-[26px] max-[800px]:mx-auto max-[800px]:max-w-[650px] max-[560px]:aspect-[4/3]" delay={0.08}>
          <Image className="rounded-[26px] object-cover" src={officeCollaborationImage} alt="Peoplespirit team collaborating" fill sizes="(max-width: 800px) 90vw, (max-width: 1100px) 45vw, 800px" />
          <div className="absolute right-7 -bottom-5 left-7 flex items-center gap-4 rounded-[19px] bg-[var(--surface)] p-5 shadow-xl max-[560px]:right-3 max-[560px]:-bottom-4 max-[560px]:left-3 max-[560px]:gap-3 max-[560px]:p-3">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#a9ce69] text-2xl text-[#263026] max-[560px]:h-10 max-[560px]:w-10" aria-hidden="true">✓</span>
            <div><strong className="block text-base max-[560px]:text-sm">Not a black box.</strong><small className="text-xs text-[var(--muted)] max-[560px]:text-[.65rem]">An authentic, responsive extension of your everyday team.</small></div>
          </div>
        </HomeReveal>
        <HomeReveal delay={0.16}>
          <span className="mb-[18px] block text-xs font-extrabold tracking-[.12em] text-[#72bedd] uppercase">Why Peoplespirit</span>
          <h2 id="why-title" className="mb-8 text-[clamp(2.5rem,3.7vw,3.5rem)] leading-[1.04] font-bold max-[560px]:text-[2.3rem]">Not just more hands.<br />A better operating layer.</h2>
          <div className="grid grid-cols-2 gap-[18px] max-[560px]:grid-cols-1 max-[560px]:gap-4">
            {reasons.map((item, index) => (
              <HomeReveal delay={index * 0.08} key={item.title}>
                <article className={"flex aspect-[4/3] flex-col rounded-[22px] p-6 text-white max-[560px]:aspect-auto max-[560px]:min-h-[210px] max-[560px]:p-5 " + (index === 1 || index === 2 ? "bg-[#a9ce69]" : "bg-[#70b9dc]")}>
                <div className="mb-3 flex items-start justify-between">
                  <span className="text-3xl leading-none font-extrabold">{index + 1}</span>
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-black/25" aria-hidden="true"><ReasonIcon name={item.icon} /></span>
                </div>
                <h3 className="mb-1.5 text-[clamp(1rem,1.1vw,1.2rem)] font-bold">{item.title}</h3>
                <p className="m-0 text-[clamp(.66rem,.72vw,.8rem)] leading-[1.4] text-white/90 max-[560px]:text-xs">{item.description}</p>
                </article>
              </HomeReveal>
            ))}
          </div>
        </HomeReveal>
      </div>
    </section>
  );
}
