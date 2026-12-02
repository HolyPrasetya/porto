import { Reveal, TextReveal } from "@/components/motion/Reveal";

export default function SectionHeader({
  n,
  label,
  title,
  className = "",
}: {
  n: string;
  label: string;
  title: string;
  className?: string;
}) {
  return (
    <header className={className}>
      <Reveal>
        <p className="meta-lg mb-6 flex items-center gap-4">
          <span>{n} / 07</span>
          <span className="h-px w-12 bg-[var(--fg)]/25" />
          <span>{label}</span>
        </p>
      </Reveal>
      <TextReveal
        text={title}
        as="h2"
        className="display max-w-[16ch] text-[clamp(2.4rem,6vw,5.2rem)]"
      />
    </header>
  );
}
