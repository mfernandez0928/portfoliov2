import Link from "next/link";
import { MobileMenu } from "@/components/site/mobile-menu";

type Section = {
  id: string;
  label: string;
};

type NavbarProps = {
  sections: Section[];
};

export function Navbar({ sections }: NavbarProps) {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/70 backdrop-blur-xl">
      <div className="container-shell relative flex min-h-[76px] items-center justify-between gap-6">
        <Link href="#top" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-sky-400/20 bg-sky-400/10 font-mono text-sm font-semibold text-sky-200">
            MD
          </div>
          <div>
            <p className="font-display text-base font-semibold text-white">MarkDev</p>
            <p className="text-xs text-slate-500">Developer Portfolio</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {sections.map((section) => (
            <Link
              key={section.id}
              href={`#${section.id}`}
              className="text-sm text-slate-300 transition hover:text-white"
            >
              {section.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:block">
          <Link
            href="#contact"
            className="inline-flex items-center rounded-full border border-white/10 bg-white/5 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-white/10"
          >
            Contact
          </Link>
        </div>

        <MobileMenu sections={sections} />
      </div>
    </header>
  );
}
