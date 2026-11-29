import { FadeIn } from "@/components/site/fade-in";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description: string;
};

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <FadeIn className="max-w-3xl">
      <p className="font-mono text-xs uppercase tracking-[0.3em] text-slate-500">{eyebrow}</p>
      <h2 className="mt-4 font-display text-3xl font-semibold leading-tight text-white sm:text-4xl">
        {title}
      </h2>
      <p className="mt-4 text-base leading-8 text-slate-400">{description}</p>
    </FadeIn>
  );
}
