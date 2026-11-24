import { processSteps } from "./content";
import { HomeReveal } from "@/components/home-reveal";
import { MobileCardCarousel } from "./MobileCardCarousel";

function ProcessCard({ step, index }: { step: (typeof processSteps)[number]; index: number }) {
  return (
    <article className={`flex aspect-square flex-col items-center justify-center rounded-3xl p-[26px] text-center text-[#303634] max-[760px]:aspect-auto max-[760px]:min-h-[240px] ${index % 2 ? "bg-[#a9ce69]" : "bg-[#70b9dc]"}`}>
      <span className={`mb-[26px] grid h-[68px] w-[68px] shrink-0 place-items-center rounded-full bg-white text-3xl font-extrabold ${index % 2 ? "text-[#a9ce69]" : "text-[#70b9dc]"}`}>
        {index + 1}
      </span>
      <h3 className="mb-2 text-[1.05rem] font-bold">{step.title}</h3>
      <p className="m-0 max-w-[310px] text-[.8rem] leading-[1.5] text-[#405159]">
        {step.description}
      </p>
    </article>
  );
}

export function ProcessSection() {
  return (
    <section
      className="pt-[115px] pb-[150px] max-[800px]:pt-20 max-[800px]:pb-20 max-[560px]:pt-16 max-[560px]:pb-[70px]"
      aria-labelledby="process-title"
    >
      <div className="container">
        <HomeReveal className="mx-auto mb-[54px] max-w-[700px] text-center max-[560px]:mb-11">
          <span className="mb-[18px] block text-xs font-extrabold tracking-[.12em] text-[#72bedd] uppercase">
            How it works
          </span>
          <h2
            id="process-title"
            className="mb-[18px] text-[clamp(2.5rem,3.7vw,3.5rem)] leading-[1.05] font-bold max-[560px]:text-[2.35rem]"
          >
            Start small. Scale with<br />confidence.
          </h2>
          <p className="mx-auto max-w-[650px] text-base">
            A predictable onboarding process designed to de-risk outsourcing for high-growth teams.
          </p>
        </HomeReveal>

        <div className="desktop-card-grid grid grid-cols-4 gap-[30px] max-[1000px]:grid-cols-2">
          {processSteps.map((step, index) => (
            <HomeReveal delay={index * 0.08} key={step.title}>
              <ProcessCard step={step} index={index} />
            </HomeReveal>
          ))}
        </div>
        <MobileCardCarousel
          label="How our process works"
          slides={processSteps.map((step, index) => <ProcessCard step={step} index={index} key={step.title} />)}
        />
      </div>
    </section>
  );
}
