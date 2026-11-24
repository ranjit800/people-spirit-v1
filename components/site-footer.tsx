import Image from "next/image";
import brandWordmarkImage from "@/public/images/home/brand-wordmark.webp";
import cryLogoImage from "@/public/images/home/cry-logo.webp";
import Link from "next/link";
import { navigation } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-[#262626] text-[#e8e8e8]">
      <div className="pointer-events-none absolute top-[-40px] left-1/2 -translate-x-1/2 whitespace-nowrap text-[clamp(6rem,17vw,18rem)] leading-none font-black tracking-[-.06em] text-white/5" aria-hidden="true">PEOPLESPIRIT</div>
      <div className="relative mx-auto grid w-full max-w-[1248px] grid-cols-[1.4fr_.6fr_.95fr_.7fr] gap-[clamp(24px,5vw,75px)] px-6 pt-[110px] pb-[74px] max-[800px]:grid-cols-2 max-[800px]:pt-[85px] max-[520px]:gap-x-[18px] max-[520px]:gap-y-8 max-[520px]:px-4">
        <div className="max-[520px]:col-span-2">
          <Link href="/" aria-label="Peoplespirit home"><Image className="h-auto w-[250px] max-w-full" src={brandWordmarkImage} alt="Peoplespirit" /></Link>
          <p className="mt-[22px] max-w-[300px] text-sm leading-relaxed text-[#a8acac]">Customer experience, business process and people — handled with measurable SLAs and genuine care from Kolkata, India.</p>
        </div>
        <div className="flex flex-col items-start gap-3 text-[.85rem] text-[#b9bcbc]"><h2 className="mt-3 text-sm font-extrabold text-[#a7cf69] uppercase">Explore</h2>{navigation.map(({ label, href }) => <Link className="hover:text-white hover:underline" href={href} key={href}>{label}</Link>)}</div>
        <div className="flex flex-col items-start gap-3 text-[.85rem] text-[#b9bcbc] max-[520px]:col-span-2"><h2 className="mt-3 text-sm font-extrabold text-[#72bedd] uppercase">Connect</h2><a className="hover:text-white hover:underline" href="mailto:connect@peoplespirit.in">Email: connect@peoplespirit.in</a><span>Headquarters: Kolkata, India</span><Link className="font-inter mt-4 font-extrabold text-[#a7cf69] hover:underline" href="/contact">Start a Pilot ↗</Link></div>
        <div className="flex flex-col items-start gap-3 text-[.85rem] text-[#b9bcbc]"><h2 className="mt-3 text-sm font-extrabold text-white uppercase">CSR &amp; Impact</h2><Image className="h-auto w-[120px] rounded-lg" src={cryLogoImage} alt="Child Rights and You" /><h3 className="m-0 text-xs uppercase">Follow us</h3><div className="flex gap-2" aria-label="Social channels to be added"><span className="grid h-[30px] w-[30px] place-items-center rounded-full bg-[#3b3b3b] text-xs font-bold">in</span><span className="grid h-[30px] w-[30px] place-items-center rounded-full bg-[#3b3b3b] text-xs font-bold">ig</span><span className="grid h-[30px] w-[30px] place-items-center rounded-full bg-[#3b3b3b] text-xs font-bold">f</span></div></div>
      </div>
      <div className="relative mx-auto flex w-full max-w-[1200px] items-center justify-between gap-6 border-t border-white/15 px-6 pt-7 pb-9 text-xs text-[#929797] max-[520px]:flex-col max-[520px]:items-start max-[520px]:px-4"><span>© 2026 PEOPLESPIRIT — a BPO company. All rights reserved.</span><div className="flex flex-wrap gap-[22px]"><span>Privacy Policy</span><span>Terms of Service</span><span>Security &amp; SLA Compliance</span></div></div>
    </footer>
  );
}
