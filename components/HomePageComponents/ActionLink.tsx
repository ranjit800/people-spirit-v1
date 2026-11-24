import Link from "next/link";

type ActionLinkProps = { href: string; children: React.ReactNode; variant?: "green" | "dark" | "light" };

const variants = {
  green: "bg-[#a9ce69] text-[#242824] [&>span]:bg-[#272727] [&>span]:text-white",
  dark: "bg-[#292929] text-white [&>span]:bg-[#a9ce69] [&>span]:text-[#232323]",
  light: "bg-white text-[#292929] [&>span]:bg-[#272727] [&>span]:text-white",
};

export function ActionLink({ href, children, variant = "green" }: ActionLinkProps) {
  return <Link className={`font-inter inline-flex items-center gap-5 rounded-full py-[13px] pr-[14px] pl-6 text-sm font-extrabold shadow-[0_12px_20px_#202b1c12] transition-transform hover:-translate-y-0.5 max-[560px]:gap-2 max-[560px]:py-[9px] max-[560px]:pr-[9px] max-[560px]:pl-4 max-[560px]:text-xs ${variants[variant]}`} href={href}>{children}<span className="grid h-7 w-7 place-items-center rounded-full max-[560px]:h-6 max-[560px]:w-6" aria-hidden="true">↗</span></Link>;
}
