import { HomeReveal } from "@/components/home-reveal";

const metrics = [
  { value: "5 – 6", label: "Proposed Infra", note: "Flexible customisation as per client requirement" },
  { value: "5 Core", label: "Specialized capabilities", note: "From voice & chat to AI operations" },
  { value: "24/7", label: "Live operations", note: "Seamless global time-zone coverage" },
  { value: "5 – 10%", label: "Cost Optimisation", note: "Reaching elevated benchmark by expediting goals" },
];

export function MetricsStrip() {
  return (
    <section className="container grid grid-cols-4 rounded-[25px] bg-[#b7d0da] px-[34px] py-[57px] text-[#303334] shadow-xl max-[1000px]:grid-cols-2 max-[1000px]:gap-y-6 max-[1000px]:py-8 max-[560px]:rounded-[17px] max-[560px]:px-[15px] max-[560px]:py-7" aria-label="Peoplespirit at a glance">
      {metrics.map(({ value, label, note }, index) => (
        <HomeReveal className={`min-h-[125px] border-r border-[#88aebd70] px-6 max-[560px]:min-h-[118px] max-[560px]:px-3 ${index === 1 ? "max-[1000px]:border-r-0" : ""} ${index === metrics.length - 1 ? "border-r-0" : ""}`} delay={index * 0.08} key={label}>
          <strong className="block whitespace-nowrap text-[clamp(2.5rem,4vw,4rem)] leading-none font-extrabold tracking-[-.06em] max-[560px]:text-[clamp(1.35rem,6vw,2.2rem)]">{value}</strong>
          <b className="my-2 block text-[.95rem] max-[560px]:text-xs">{label}</b>
          <span className="block max-w-[190px] text-xs leading-[1.4] text-[#53666b] max-[560px]:text-[.66rem]">{note}</span>
        </HomeReveal>
      ))}
    </section>
  );
}
