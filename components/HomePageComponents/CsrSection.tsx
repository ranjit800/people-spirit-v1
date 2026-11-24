import Image from "next/image";
import educationImage from "@/public/images/home/education.webp";
import cryLogoImage from "@/public/images/home/cry-logo.webp";
import schoolImage from "@/public/images/home/school.webp";
import nutritionImage from "@/public/images/home/nutrition.webp";
import cleanWaterImage from "@/public/images/home/clean-water.webp";
import brandMarkImage from "@/public/images/home/brand-mark.webp";
import { HomeReveal } from "@/components/home-reveal";

const imageClass = "object-cover";
const labelClass = "mb-1.5 inline-block rounded bg-[#a9ce69] px-2 py-1 text-[clamp(.55rem,.7vw,.7rem)] font-extrabold text-[#233021] uppercase";
const cardClass = "relative min-h-0 overflow-hidden rounded-[clamp(14px,2vw,24px)] bg-[#182537] text-white shadow-lg after:absolute after:inset-x-0 after:bottom-0 after:h-[70%] after:bg-gradient-to-t after:from-[#070919ed] after:to-transparent";
const captionClass = "absolute right-[clamp(12px,2vw,28px)] bottom-[clamp(12px,2vw,28px)] left-[clamp(12px,2vw,28px)] z-[1]";

export function CsrSection() {
  return (
    <section
      className="pt-20 pb-[115px] max-[800px]:pb-20 max-[560px]:pb-16"
      aria-labelledby="csr-title"
    >
      <div className="container px-[clamp(12px,1vw,16px)]">
        <HomeReveal>
        <span className="mb-3 inline-block rounded-full bg-[#eff4e6] px-3 py-1.5 text-xs font-extrabold tracking-[.06em] text-[#53605c] uppercase">
          Corporate Social Responsibility
        </span>
        <h2
          id="csr-title"
          className="mb-3 text-[clamp(2rem,4vw,4rem)] leading-[1.05] font-extrabold text-[#7fbc42]"
        >
          Contribution to the Society
        </h2>
        <p className="mb-[clamp(32px,4vw,64px)] max-w-[1000px] text-[clamp(.8rem,1.3vw,1.25rem)]">
          Empowering communities, nurturing children&apos;s education, and fostering sustainable grassroots dignity across India in proud alignment with our values and dedicated social partners.
        </p>
        </HomeReveal>

        <HomeReveal className="grid aspect-[2.52] grid-cols-[1.25fr_1fr_.73fr] grid-rows-[1.08fr_.92fr] gap-[clamp(12px,1.5vw,24px)] max-[760px]:aspect-auto max-[760px]:grid-cols-2 max-[760px]:grid-rows-none max-[560px]:grid-cols-1" delay={0.12}>
          <article className="relative row-span-2 min-h-0 max-[760px]:col-span-2 max-[760px]:row-span-1 max-[760px]:aspect-[1.7] max-[560px]:col-span-1 max-[560px]:aspect-square">
            <div className={`${cardClass} h-full`}>
              <Image
                className="object-cover object-[65%_center]"
                src={educationImage}
                alt="Children reading together"
                fill
                sizes="(max-width: 560px) 100vw, (max-width: 760px) 95vw, 40vw"
              />
              <div className={captionClass}>
                <span className={labelClass}>Education &amp; mentorship</span>
                <h3 className="m-0 text-[clamp(1rem,2vw,2rem)] leading-tight font-bold text-white">
                  Nurturing Bright Young Minds
                </h3>
              </div>
            </div>
            <span className="absolute -bottom-[10px] left-[clamp(14px,2vw,28px)] z-10 inline-flex items-center gap-2 rounded-full bg-white px-3 py-[5px] text-[clamp(.6rem,.9vw,.9rem)] font-bold whitespace-nowrap text-[#45515d] shadow-md">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#a9ce69]" aria-hidden="true" />
              Direct Community Support Across India
            </span>
          </article>

          <article className="flex min-h-0 flex-col overflow-hidden rounded-[clamp(14px,2vw,24px)] bg-gradient-to-br from-[#1b2b41] to-[#070b10] p-[clamp(12px,1.5vw,24px)] text-white shadow-lg max-[760px]:aspect-[1.35] max-[560px]:aspect-[1.25]">
            <div className="flex items-center gap-2 border-b border-white/10 pb-3 text-[clamp(.5rem,.7vw,.75rem)] font-extrabold tracking-[.04em] text-[#b9d1e0] uppercase">
              <span className="h-2 w-2 shrink-0 rounded-full bg-[#32c896]" aria-hidden="true" />
              CSR Official Partner
            </div>
            <div className="mt-3 flex min-h-0 flex-1 items-center gap-[clamp(10px,1.5vw,24px)]">
              <Image
                className="h-auto w-[43%] shrink-0 rounded-[10px] object-contain"
                src={cryLogoImage}
                alt="Child Rights and You"
              />
              <div className="min-w-0">
                <h3 className="m-0 text-[clamp(.75rem,1.15vw,1.25rem)] leading-tight font-bold text-white">
                  Child Rights and You
                </h3>
                <p className="mt-2 mb-0 text-[clamp(.55rem,.8vw,.9rem)] leading-[1.35] !text-[#b5c0cb]">
                  Empowering grassroots child welfare, healthcare rights &amp; education across India.
                </p>
              </div>
            </div>
          </article>

          <article className={`${cardClass} max-[760px]:aspect-[1.35] max-[560px]:aspect-[1.25]`}>
            <Image className={imageClass} src={schoolImage} alt="Children going to school" fill sizes="(max-width: 560px) 100vw, (max-width: 760px) 48vw, 25vw" />
            <div className={captionClass}>
              <span className={labelClass}>Empowerment</span>
              <h3 className="m-0 text-[clamp(.7rem,1vw,1.1rem)] leading-tight font-bold text-white">
                Girl Child Retention &amp; Secondary Enrolment
              </h3>
            </div>
          </article>

          <article className={`${cardClass} max-[760px]:aspect-[1.35] max-[560px]:aspect-[1.25]`}>
            <Image className={imageClass} src={nutritionImage} alt="Children at a community gathering" fill sizes="(max-width: 560px) 100vw, (max-width: 760px) 48vw, 30vw" />
            <div className={captionClass}>
              <span className={labelClass}>Nutrition &amp; health</span>
              <h3 className="m-0 text-[clamp(.7rem,1vw,1.1rem)] leading-tight font-bold text-white">
                Daily Balanced Nutrition &amp; Healthcare Camps
              </h3>
            </div>
          </article>

          <article className={`${cardClass} max-[760px]:aspect-[1.35] max-[560px]:aspect-[1.25]`}>
            <Image className={imageClass} src={cleanWaterImage} alt="Child drinking clean water" fill sizes="(max-width: 560px) 100vw, (max-width: 760px) 48vw, 25vw" />
            <div className={captionClass}>
              <span className={labelClass}>Clean water &amp; ESG</span>
              <h3 className="m-0 text-[clamp(.7rem,1vw,1.1rem)] leading-tight font-bold text-white">
                Safe Drinking Facilities &amp; Sanitation Units
              </h3>
            </div>
          </article>
        </HomeReveal>

        <div className="mx-auto mt-[30px] flex flex-col items-center gap-1 border-t border-[var(--line)] max-[560px]:mt-11">
          <Image
            className="h-auto w-[clamp(160px,19vw,300px)]"
            src={brandMarkImage}
            alt="Peoplespirit brand mark"
          />
          <span className="text-xs font-extrabold tracking-[.1em] text-[#9eb4cd]">
            PEOPLESPIRIT PVT LTD
          </span>
        </div>
      </div>
    </section>
  );
}
