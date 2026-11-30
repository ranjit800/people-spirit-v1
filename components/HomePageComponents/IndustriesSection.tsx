import { industries } from "./content";
import { HomeReveal } from "@/components/home-reveal";
import { ActionLink } from "./ActionLink";
import { MobileCardCarousel } from "./MobileCardCarousel";

type IndustryIconName = (typeof industries)[number]["icon"];

function IndustryIcon({ name }: { name: IndustryIconName }) {
  return (
    <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {name === "bag" && <><path d="M5 9h14l1 11H4L5 9Z" /><path d="M9 10V7a3 3 0 0 1 6 0v3" /></>}
      {name === "wifi" && <><path d="M2.5 8.5a14 14 0 0 1 19 0" /><path d="M5.5 12a9.5 9.5 0 0 1 13 0" /><path d="M8.8 15.4a4.7 4.7 0 0 1 6.4 0" /><circle cx="12" cy="19" r="1" fill="currentColor" stroke="none" /></>}
      {name === "globe" && <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3c2.5 2.5 4 5.5 4 9s-1.5 6.5-4 9c-2.5-2.5-4-5.5-4-9s1.5-6.5 4-9Z" /></>}
      {name === "briefcase" && <><rect x="3" y="7" width="18" height="14" rx="2" /><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 13c2.5 1.5 5.5 2 9 2s6.5-.5 9-2M10 13v3h4v-3" /></>}
    </svg>
  );
}

function IndustryCard({ item, index }: { item: (typeof industries)[number]; index: number }) {
  return (
    <article className="flex aspect-[16/25] min-h-[405px] flex-col justify-between rounded-[26px] border border-[#a9cf6b] bg-gradient-to-b from-[#bedaa1] to-[#a7d7e9] p-[30px] text-[#303634] shadow-[0_12px_25px_#0000000d] max-[900px]:aspect-[4/5] max-[900px]:min-h-[330px] max-[560px]:aspect-auto max-[560px]:min-h-[clamp(340px,80vw,450px)] max-[560px]:p-6">
      <div className="flex items-start justify-between">
        <span className="text-5xl leading-none font-extrabold">{index + 1}</span>
        <span className="grid h-11 w-11 place-items-center rounded-xl bg-[#a5cc67] text-[#26342a] shadow-md" aria-hidden="true"><IndustryIcon name={item.icon} /></span>
      </div>
      <div>
        <h3 className="mb-2 max-w-[200px] text-[1.35rem] leading-[1.25] font-bold tracking-[-.04em]">{item.title}</h3>
        <p className="m-0 text-[.82rem] leading-[1.65] text-[#486061]">{item.description}</p>
      </div>
    </article>
  );
}

export function IndustriesSection() {
  return (
    <section className="py-[115px] max-[800px]:py-20 max-[560px]:py-16" id="industries" aria-labelledby="industries-title">
      <div className="container">
        <HomeReveal>
          <span className="mb-3 block text-xs font-extrabold tracking-[.12em] text-[#72bedd] uppercase">Built for</span>
          <h2 id="industries-title" className="mb-[58px] max-w-[700px] text-[clamp(2.6rem,3.7vw,3.5rem)] leading-[1.03] font-bold max-[560px]:mb-10 max-[560px]:text-[clamp(2.1rem,8vw,2.6rem)]">
            Businesses with customers to<br />take care of.
          </h2>
        </HomeReveal>
        <div className="desktop-card-grid grid grid-cols-4 gap-[22px] max-[900px]:grid-cols-2">
          {industries.map((item, index) => (
            <HomeReveal delay={index * 0.08} key={item.title}>
              <IndustryCard item={item} index={index} />
            </HomeReveal>
          ))}
        </div>
        <MobileCardCarousel
          label="Industries we support"
          slides={industries.map((item, index) => <IndustryCard item={item} index={index} key={item.title} />)}
        />
        <div className="mt-12 text-center"><ActionLink href="/industries">Explore All Industries</ActionLink></div>
      </div>
    </section>
  );
}
