import Image from "next/image";
import operationsDashboardImage from "@/public/images/home/operations-dashboard.webp";
import agentPortraitImage from "@/public/images/home/agent-portrait.webp";
import { ActionLink } from "./ActionLink";
import { services } from "./content";
import { HomeReveal } from "@/components/home-reveal";

type ServiceIconName = (typeof services)[number]["icon"] | "ai";

function ServiceIcon({ name }: { name: ServiceIconName }) {
  return (
    <svg aria-hidden="true" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      {name === "chat" && <><path d="M20 11.5a8 8 0 0 1-8 8 8.7 8.7 0 0 1-3.7-.9L4 20l1.4-4.3A8 8 0 1 1 20 11.5Z" /><path d="M8 11h8" /></>}
      {name === "voice" && <><path d="M12 14a3 3 0 0 0 3-3V7a3 3 0 0 0-6 0v4a3 3 0 0 0 3 3Z" /><path d="M6 11a6 6 0 0 0 12 0M12 17v4m-4 0h8" /></>}
      {name === "document" && <><path d="M6 3h8l4 4v13a1 1 0 0 1-1 1H6a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1Z" /><path d="M14 3v5h4M8 12h7M8 16h5" /></>}
      {name === "chart" && <><rect x="4" y="13" width="4" height="7" rx="1" /><rect x="10" y="9" width="4" height="11" rx="1" /><rect x="16" y="4" width="4" height="16" rx="1" /></>}
      {name === "ai" && <path d="m13 2-8 11h6l-1 9 9-12h-6l1-8Z" />}
    </svg>
  );
}

function ServiceCard({ item, tone, compact = false }: { item: (typeof services)[number]; tone: "blue" | "green"; compact?: boolean }) {
  return (
    <article className={`${compact ? "min-h-[clamp(190px,15vw,250px)]" : "min-h-[clamp(214px,15vw,250px)]"} rounded-[22px] border border-(--line) bg-(--surface) p-6 shadow-[0_15px_27px_#00000008] max-[900px]:min-h-0 max-[560px]:p-5`}>
      <span className={`mb-5 grid h-10 w-10 place-items-center rounded-xl text-[#27302e] ${tone === "blue" ? "bg-[#e0eff7]" : "bg-[#e7f1d7]"}`}>
        <ServiceIcon name={item.icon} />
      </span>
      <h3 className="mb-1.5 text-lg font-bold leading-[1.3] tracking-[-.035em] max-[560px]:text-base">{item.title}</h3>
      <p className="m-0 text-[.84rem] leading-[1.55] max-[560px]:text-xs">{item.description}</p>
    </article>
  );
}

export function ServicesSection() {
  return (
    <section className="mt-25 bg-(--soft) pt-8 pb-7 max-[900px]:mt-20 max-[900px]:py-16" id="home-services" aria-labelledby="services-title">
      <div className="container">
        <div className="mx-auto mb-24 max-w-175 text-center min-[1100px]:mb-27 max-[900px]:mb-14 max-[560px]:mb-10">
          <span className="mb-3 block text-xs font-extrabold tracking-[.12em] text-[#72bedd] uppercase">What we do</span>
          <h2 id="services-title" className="mb-3 text-[clamp(2.4rem,4vw,2.65rem)] leading-[1.03] font-bold max-[560px]:text-[2.2rem]">Services that make<br />operations lighter</h2>
          <p className="mx-auto max-w-150 text-[.93rem] leading-normal">Modular customer support and back-office solutions configured around your workflows and software stack.</p>
        </div>

        <div className="grid w-full grid-cols-[minmax(0,1fr)_minmax(0,1.95fr)_minmax(0,1fr)] items-center gap-[clamp(20px,4vw,45px)] max-[900px]:grid-cols-2 max-[900px]:gap-5 max-[560px]:grid-cols-1">
          <HomeReveal className="grid gap-5 max-[900px]:col-start-1 max-[900px]:row-start-2 max-[560px]:col-span-1" delay={0.08}>
            <ServiceCard item={services[0]} tone="blue" compact />
            <ServiceCard item={services[1]} tone="green" />
          </HomeReveal>

          <HomeReveal className="grid min-w-0 gap-7 max-[900px]:col-span-2 max-[900px]:row-start-1 max-[560px]:col-span-1" delay={0.16}>
            <div className="relative aspect-video w-full overflow-hidden rounded-xl )">
              <div className="absolute inset-[7.5%] overflow-hidden rounded-lg">
                <Image className="object-cover" src={operationsDashboardImage} alt="Operations dashboard on a laptop" fill sizes="(max-width: 900px) 80vw, (max-width: 1660px) 39vw, 665px" />
              </div>
            </div>
            <article className="relative mx-4 flex min-h-24 items-center gap-3.5 rounded-[22px] border border-(--line) bg-(--surface) p-5 pr-22 shadow-[0_15px_27px_#00000008] max-[900px]:pr-28 max-[560px]:mx-0 max-[560px]:pr-5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-[#e7f1d7] text-[#27302e]"><ServiceIcon name="ai" /></span>
              <div className="min-w-0"><h3 className="mb-1 text-base font-bold">AI-assisted Operations</h3><p className="m-0 text-[.72rem] leading-normal">AI for speed and consistency while people stay accountable for complex edge cases.</p></div>
              <Image className="absolute -right-9 -bottom-6.25 h-20 w-20 rounded-full border-4 border-white object-cover object-top shadow-lg max-[900px]:right-3 max-[900px]:bottom-2 max-[560px]:hidden" src={agentPortraitImage} alt="" width={80} height={80} />
            </article>
          </HomeReveal>

          <HomeReveal className="grid gap-5 max-[900px]:col-start-2 max-[900px]:row-start-2 max-[560px]:col-start-1 max-[560px]:row-start-3" delay={0.24}>
            <ServiceCard item={services[2]} tone="blue" />
            <ServiceCard item={services[3]} tone="green" />
          </HomeReveal>
        </div>

        <div className="mt-20 text-center max-[560px]:mt-12"><ActionLink href="/services">View All Services</ActionLink></div>
      </div>
    </section>
  );
}
