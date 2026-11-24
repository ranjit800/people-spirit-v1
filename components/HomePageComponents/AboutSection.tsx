import Image from "next/image";
import officeCollaborationImage from "@/public/images/home/office-collaboration.webp";
import officeSupportImage from "@/public/images/home/office-support.webp";
import agentPortraitImage from "@/public/images/home/agent-portrait.webp";
import { ActionLink } from "./ActionLink";
import { HomeReveal } from "@/components/home-reveal";

export function AboutSection() {
  return (
    <section className="pt-[115px] pb-[85px] max-[800px]:pt-20 max-[800px]:pb-16 max-[560px]:pt-16" id="about" aria-labelledby="about-title">
      <div className="container grid grid-cols-2 gap-[55px] max-[800px]:grid-cols-1 max-[800px]:gap-10 max-[560px]:gap-7">
        <HomeReveal className="relative h-[clamp(550px,40vw,720px)] max-[800px]:mx-auto max-[800px]:h-[570px] max-[800px]:w-full max-[800px]:max-w-[600px] max-[560px]:h-[380px]" delay={0.08}>
          <div className="absolute top-5 left-0 h-[51%] w-[51%] -rotate-3 overflow-hidden rounded-[25px] bg-[#e7ede4] shadow-xl max-[560px]:rounded-2xl"><Image className="object-cover" src={officeCollaborationImage} alt="People collaborating in a busy workplace" fill sizes="(max-width: 800px) 50vw, (max-width: 1280px) 25vw, 410px" /></div>
          <div className="absolute top-[13%] right-[7%] h-[54%] w-[45%] rotate-2 overflow-hidden rounded-[25px] bg-[#e7ede4] shadow-xl max-[560px]:rounded-2xl"><Image className="object-cover" src={officeSupportImage} alt="Customer support team at work" fill sizes="(max-width: 800px) 45vw, (max-width: 1280px) 22vw, 365px" /></div>
          <div className="absolute bottom-0 left-[7%] h-[52%] w-[46%] overflow-hidden rounded-[25px] border-8 border-[var(--background)] bg-[#e7ede4] shadow-xl max-[560px]:h-[45%] max-[560px]:rounded-2xl"><Image className="object-cover object-top" src={agentPortraitImage} alt="Customer support specialist" fill sizes="(max-width: 800px) 46vw, (max-width: 1280px) 23vw, 370px" /></div>
          <div className="absolute bottom-[-20px] left-[32%] z-[2] rounded-full bg-[#bdd49c] px-5 py-3 text-xs font-extrabold whitespace-nowrap text-[#263227] shadow-lg max-[560px]:bottom-[-8px] max-[560px]:left-[18%] max-[560px]:px-3 max-[560px]:py-2 max-[560px]:text-[.66rem]">● &nbsp; Kolkata, India · Serving global clients</div>
        </HomeReveal>
        <HomeReveal className="flex h-full flex-col pt-10 pb-3 max-[800px]:pt-0 max-[800px]:pb-0" delay={0.16}>
          <h2 id="about-title" className="mb-[26px] text-[clamp(2.7rem,4.2vw,4.6rem)] leading-[1.08] font-extrabold whitespace-nowrap text-[#72bedd] max-[1100px]:whitespace-normal max-[560px]:text-[2.6rem]">About Peoplespirit</h2>
          <h3 className="mb-7 text-[1.45rem] font-bold tracking-[-.045em]">People make processes work</h3>
          <p className="text-[clamp(1.05rem,1.2vw,1.25rem)] leading-[1.55]">PEOPLESPIRIT is a modern, customer-first BPO and customer experience partner from India. We help growing businesses access dependable operations without the complexity of building every capability in-house.</p>
          <blockquote className="mt-auto mb-[26px] rounded-2xl bg-[#73bcdf] px-[29px] py-[25px] text-[clamp(1.15rem,1.5vw,1.45rem)] leading-[1.4] font-bold italic text-white max-[800px]:mt-6 max-[560px]:p-5 max-[560px]:text-[1.1rem]">“Good outsourcing should be measurable, collaborative and easy to scale.”</blockquote>
          <div className="self-start"><ActionLink href="/about" variant="dark">Know More</ActionLink></div>
        </HomeReveal>
      </div>
    </section>
  );
}
