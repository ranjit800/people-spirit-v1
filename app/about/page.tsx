import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "About Us",
  description: "Meet Peoplespirit, a customer-first BPO partner combining empathetic teams, transparent operations, and AI-assisted precision.",
};

const capabilities = [
  { icon: "▣", title: "1200+ Capacitated Full Time Specialists", copy: "Career CX professionals covering Tier 1/2 support, fintech reconciliations, and trust & safety with unscripted empathetic fluency." },
  { icon: "◷", title: "24/7/365 Follow-the-Sun Protocol", copy: "Synchronized handovers between Kolkata delivery centers, US East, and European business hours for continuous uptime." },
  { icon: "◉", title: "< 40s First Response Benchmark", copy: "High-velocity live chat, email triage, and in-app response speed maintaining peak customer satisfaction under load spikes." },
  { icon: "⇄", title: "Live Telemetry & BI Streaming", copy: "Direct live telemetry into Looker, Tableau, and Snowflake data pipelines." },
] as const;

const principles = [
  { number: "01", icon: "◎", title: "Radical Transparency", copy: "No opaque reporting or obscured metrics. Our operational dashboards, QA scorecards, and shared communication channels remain fully open in real time, granting you complete visibility into daily performance." },
  { number: "02", icon: "♡", title: "Empathy First", copy: "Genuine brand fidelity stems from authentic human connection. We nurture emotional intelligence, continuous active listening, and workplace wellness so our specialists handle every conversation with care and composure." },
  { number: "03", icon: "✦", title: "Agile Pilot-to-Scale", copy: "Validate quality without extensive contractual commitments. Begin with a dedicated pod of 30–50 seats, benchmark resolution velocity and satisfaction, and scale confidently as performance proves itself." },
  { number: "04", icon: "✺", title: "AI-Enhanced Humans", copy: "Smart automation handles repetitive synthesis, triage, and data extraction behind the scenes, empowering our professionals to focus on complex problem-solving and critical high-value interactions." },
] as const;

const leaders = [
  { title: "Operations", image: "/images/about/operations.jpg", alt: "Operations professional wearing a headset", copy: "Headed by an expert with 20+ years of industry experience leading and improving customer success businesses across telecom, BFSI, and e-commerce." },
  { title: "Human Resource", image: "/images/about/human-resource.jpg", alt: "Human resources professional in an office", copy: "Our recruitment team supports fast onboarding across diverse skill sets while maintaining a strong focus on compliance and people development." },
  { title: "Training & Quality", image: "/images/about/training-quality.jpg", alt: "Training and quality professional in an office", copy: "AI-powered, Six Sigma certified resources nurture new and experienced team members, supporting course correction and consistent service delivery." },
] as const;

export default function AboutPage() {
  return (
    <div className={styles.page}>
      <section className={styles.hero} aria-labelledby="about-title">
        <div className={styles.heroInner}>
          <div className={styles.heroCopy}>
            <h1 id="about-title">We believe <span className={styles.greenText}>people make the difference</span> in an <span className={styles.blueText}>automated world.</span></h1>
            <p>PEOPLESPIRIT is a modern, customer-first BPO and customer experience operations partner. We bridge empathetic human talent with AI-assisted precision to handle complex customer interactions.</p>
            <a className={styles.primaryButton} href="#story">Explore Our Story</a>
            <div className={styles.heroStats} aria-label="Peoplespirit highlights">
              <div><strong>100%</strong><span>SLA Transparency</span></div>
              <div><strong>3 Weeks</strong><span>Rapid Pilot Launch</span></div>
              <div><strong>ISO 27001</strong><span>Certified Security</span></div>
            </div>
          </div>
          <div className={styles.heroVisual}>
            <div className={styles.heroImage}><Image src="/images/about/team-operations.jpg" alt="Customer operations team collaborating in an office" fill sizes="(max-width: 800px) 100vw, 50vw" priority /></div>
            <span className={styles.heroBadge}>✺ &nbsp; Trained empathy &amp; AI precision</span>
            <div className={styles.frontlineCard}>
              <div className={styles.frontlineImage}><Image src="/images/about/frontline-specialist.jpg" alt="Customer support specialist on a headset" fill sizes="230px" /><span>Frontline lead</span></div>
              <strong>98.7% SLA</strong><small>Fulfillment Rate</small>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.storySection} id="story" aria-labelledby="story-title">
        <div className={styles.container}>
          <span className={styles.eyebrow}>Purpose &amp; Direction</span>
          <h2 className={styles.sectionTitle} id="story-title">Built to replace commoditized call centers with <span className={styles.storyAccent}>genuine operational partnerships.</span></h2>
          <div className={styles.storyGrid}>
            <article className={styles.storyCard + " " + styles.missionCard}>
              <span className={styles.storyIcon} aria-hidden="true">⚑</span><span className={styles.cardEyebrow}>Our Mission</span>
              <h3>Empowering ambitious brands with reliable, transparent, and empathetic human operations that turn customer support into a growth engine.</h3>
              <p>We eliminate traditional outsourcing friction. Through direct communication, real-time shared ticketing dashboards, and a culture of ownership, we treat every end-customer interaction as an opportunity to build long-term brand equity.</p>
              <span className={styles.cardFootnote}>Human-Centered Operational DNA ◈</span>
            </article>
            <article className={styles.storyCard + " " + styles.visionCard}>
              <span className={styles.storyIcon} aria-hidden="true">◎</span><span className={styles.cardEyebrow}>Our Vision</span>
              <h3>To redefine global business process outsourcing by treating operations not as a transactional commodity, but as a genuine human craft enabled by cutting-edge technology.</h3>
              <p>We envision a global standard where BPO teams are celebrated as integral extensions of client brands—fostering high-retention workforces, ethical wage structures, and deep domain mastery that consistently outperforms automated scripts alone.</p>
              <span className={styles.cardFootnote}>Global Standard of Agile Delivery ✧</span>
            </article>
          </div>
        </div>
      </section>

      <section className={styles.proofSection} aria-labelledby="proof-title">
        <div className={styles.container}>
          <span className={styles.pillEyebrow}>Operational Proof &amp; Infrastructure</span>
          <h2 className={styles.sectionTitle} id="proof-title">Measurable capabilities designed to <span className={styles.proofAccent}>protect your brand promises.</span></h2>
          <p className={styles.sectionLead}>Rather than relying on vague assurances, Peoplespirit engineers institutional rigor, continuous QA calibration, and real-time operational telemetry directly into every dedicated delivery pod.</p>
          <div className={styles.proofGrid}>
            <div className={styles.pilotCard}>
              <span className={styles.pilotSymbol} aria-hidden="true">✦</span>
              <div className={styles.pilotNumber}>5-6 <span>Proposed Infra</span></div>
              <h3>Zero-Risk Validation Pod</h3>
              <p>Launch a dedicated pod within 3 weeks. Verify response latency, customer sentiment, and unscripted workflow mastery before expanding seats.</p>
              <ul><li>Direct Slack / Teams operational channels</li><li>90-day evaluation benchmark with zero lock-in</li><li>Dedicated Team Lead &amp; embedded QA trainer</li></ul>
              <div className={styles.pilotTarget}><span>Target Pilot CSAT</span><strong>90%+</strong></div>
            </div>
            <div className={styles.capabilityList}>
              {capabilities.map((item) => <article className={styles.capabilityItem} key={item.title}><span className={styles.capabilityIcon} aria-hidden="true">{item.icon}</span><div><h3>{item.title}</h3><p>{item.copy}</p></div></article>)}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.principlesSection} aria-labelledby="principles-title">
        <div className={styles.container}>
          <span className={styles.eyebrow}>The Spirit Standard</span>
          <h2 className={styles.sectionTitle} id="principles-title">How we work every single day.</h2>
          <p className={styles.sectionLead}>A purposeful operating philosophy engineered to reject complacency, eliminate agent fatigue, and protect your customer promises at every touchpoint.</p>
          <div className={styles.principlesGrid}>
            {principles.map((item, index) => <article className={styles.principleCard + " " + (index % 3 === 0 ? styles.greenPrinciple : styles.bluePrinciple)} key={item.title}><div className={styles.principleTop}><span>{item.number}</span><span className={styles.principleIcon} aria-hidden="true">{item.icon}</span></div><h3>{item.title}</h3><p>{item.copy}</p></article>)}
          </div>
        </div>
      </section>

      <section className={styles.leadershipSection} aria-labelledby="leadership-title">
        <div className={styles.container}>
          <div className={styles.leadershipHeader}>
            <div><span className={styles.eyebrow}>Leadership &amp; Mentorship</span><h2 className={styles.sectionTitle} id="leadership-title">Practitioners steering operations, not distant managers.</h2><p>Our leadership bench comprises seasoned veterans from top Tier-1 BPOs, fintech operations, and rapid-growth SaaS companies dedicated to continuous operational excellence.</p></div>
            <blockquote className={styles.quote}>“Good outsourcing should be measurable, collaborative, and remarkably simple to scale.”<footer><span>PS</span><div><strong>Operations Steering Council</strong><small>PEOPLESPIRIT Kolkata HQ</small></div></footer></blockquote>
          </div>
          <div className={styles.leadersGrid}>
            {leaders.map((leader) => <article className={styles.leaderCard} key={leader.title}><div className={styles.leaderImage}><Image src={leader.image} alt={leader.alt} fill sizes="(max-width: 700px) 100vw, (max-width: 1000px) 50vw, 33vw" /></div><div className={styles.leaderCopy}><h3>{leader.title}</h3><p>{leader.copy}</p></div></article>)}
          </div>
        </div>
      </section>

      <section className={styles.impactSection} aria-labelledby="impact-title">
        <div className={styles.container}><div className={styles.impactPanel}>
          <div className={styles.impactCopy}>
            <span className={styles.pillEyebrow}>Social Commitment &amp; Impact</span>
            <h2 className={styles.sectionTitle} id="impact-title">Operations with conscience. Supporting communities across geography</h2>
            <p>At PEOPLESPIRIT, we believe corporate success must directly empower our local community. In partnership with non-profits like <strong>Child Rights and You (CRY)</strong>, our delivery centers sponsor educational materials, digital learning labs, and nutrition drives for over 12,000 children annually.</p>
            <div className={styles.impactStats}><div><strong>12,000+</strong><span>Children Supported</span></div><div><strong>100%</strong><span>Green Powered HQ</span></div><div><strong>Top 5%</strong><span>Living Wage Score</span></div></div>
          </div>
          <div className={styles.charterCard}><span aria-hidden="true">♧</span><h3>The People-First Charter</h3><p>Every client contract dedicates a share of operational revenues back to regional youth vocational digital academies.</p><strong>Verified ESG Compliance ◈</strong></div>
        </div></div>
      </section>

      <section className={styles.ctaSection} aria-labelledby="about-cta-title">
        <div className={styles.container}><div className={styles.ctaPanel}>
          <span className={styles.ctaEyebrow}>✦ &nbsp; 4-Week Turnaround</span>
          <h2 id="about-cta-title">Ready to build a customer operations team you can truly rely on?</h2>
          <p>Experience the PEOPLESPIRIT difference with a zero-risk pilot. Transparent SLAs, live QA integration, and empathetic specialists onboarded in just 4 weeks.</p>
          <div className={styles.ctaActions}><Link className={styles.primaryButton} href="/contact">Start a Pilot</Link><a className={styles.secondaryButton} href="mailto:connect@peoplespirit.in?subject=Schedule%20a%20consultation">Schedule a Consultation</a></div>
          <ul><li>No Long-Term Lock-in</li><li>Dedicated Delivery Pod</li><li>Direct Slack / Teams Integration</li></ul>
        </div></div>
      </section>
    </div>
  );
}
