import Image from "next/image";
import Link from "next/link";
import officeCollaborationImage from "@/public/images/home/office-collaboration.webp";
import officeSupportImage from "@/public/images/home/office-support.webp";
import { HomeReveal } from "@/components/home-reveal";

export function CareersSection() {
  return (
    <section
      id="careers"
      aria-labelledby="careers-title"
      className="container mb-[clamp(80px,8vw,155px)] grid aspect-[2.34] grid-cols-2 items-center gap-[clamp(30px,3.3vw,60px)] rounded-[clamp(20px,2.5vw,40px)] bg-[#bdd0a1] p-[clamp(45px,5vw,90px)] text-[#292b29] max-[800px]:aspect-auto max-[800px]:grid-cols-1 max-[800px]:gap-9 max-[560px]:p-7"
    >
      <HomeReveal delay={0.08}>
        <span className="mb-[clamp(14px,1.7vw,26px)] block text-[clamp(10px,.8vw,13px)] font-extrabold tracking-[.1em] text-[#65775b] uppercase">
          Join the team
        </span>
        <h2
          id="careers-title"
          className="mb-[clamp(12px,1.5vw,24px)] text-[clamp(2rem,3.8vw,4rem)] leading-[1.04] font-extrabold tracking-[-.055em] max-[560px]:text-[clamp(2rem,8vw,2.8rem)]"
        >
          Build your career with
          <br />
          people who care.
        </h2>
        <p className="max-w-[600px] text-[clamp(.78rem,1.15vw,1.1rem)] leading-[1.5] !text-[#4c5a4b]">
          We invest deeply in continuous learning, domain training,
          leadership mentoring, and an empathetic environment where talent is
          recognized and rewarded.
        </p>
        <Link
          className="font-inter mt-[clamp(20px,2.4vw,36px)] inline-flex items-center gap-[clamp(12px,1.2vw,20px)] rounded-full bg-[#292929] py-[clamp(10px,1vw,16px)] pr-[clamp(10px,1vw,16px)] pl-[clamp(19px,1.7vw,28px)] text-[clamp(.75rem,.85vw,.95rem)] font-bold text-white shadow-[0_14px_28px_rgba(35,44,28,.08)]"
          href="mailto:connect@peoplespirit.in?subject=Career%20opportunities"
        >
          View Open Roles
          <span
            className="grid size-[clamp(22px,1.6vw,28px)] place-items-center rounded-full bg-[#a9ce69] text-[#292929]"
            aria-hidden="true"
          >
            ↗
          </span>
        </Link>
      </HomeReveal>

      <HomeReveal className="grid aspect-[1.34] grid-cols-2 grid-rows-[.95fr_1.05fr] gap-[clamp(12px,1.5vw,28px)] max-[800px]:w-full" delay={0.16}>
        <div className="relative overflow-hidden rounded-[clamp(12px,1.5vw,22px)]">
          <Image
            className="object-cover object-center"
            src={officeCollaborationImage}
            alt="Peoplespirit team members collaborating"
            fill
            sizes="(max-width: 800px) 42vw, 20vw"
          />
        </div>
        <div className="relative overflow-hidden rounded-[clamp(12px,1.5vw,22px)]">
          <Image
            className="object-cover object-center"
            src={officeSupportImage}
            alt="Customer support team"
            fill
            sizes="(max-width: 800px) 42vw, 20vw"
          />
        </div>
        <div className="relative col-span-2 overflow-hidden rounded-[clamp(12px,1.5vw,22px)]">
          <Image
            className="object-cover object-center"
            src={officeCollaborationImage}
            alt="Workplace and team"
            fill
            sizes="(max-width: 800px) 85vw, 40vw"
          />
        </div>
      </HomeReveal>
    </section>
  );
}
