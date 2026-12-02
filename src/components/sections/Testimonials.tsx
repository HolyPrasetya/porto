import SectionHeader from "@/components/layout/SectionHeader";
import { Reveal } from "@/components/motion/Reveal";

const lead =
  "An ambitious person who always puts in the effort to pursue what he wants. Flexible and creative, he never limits himself to just one solution but always finds alternative ways to solve problems.";
const others = [
  "A smart, energetic, friendly, and creative person. Hardworking, and talented who always willing to learn and improve.",
  "Kind, caring, highly curious, competitive, and responsible.",
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="section border-t border-line">
      <div className="wrap">
        <SectionHeader n="06" label="Hear Me Out" title={'What people say about "Holy"?'} />

        <figure className="mt-20 max-w-5xl">
          <Reveal>
            <blockquote className="display text-[clamp(1.8rem,4.2vw,3.6rem)] !leading-[1.12] !tracking-[-0.03em]">
              <span aria-hidden className="ax ink">“</span>
              {lead}
              <span aria-hidden className="ax ink">”</span>
            </blockquote>
          </Reveal>
        </figure>

        <div className="mt-20 grid gap-12 border-t border-line pt-12 md:grid-cols-2">
          {others.map((q, i) => (
            <Reveal key={q} delay={i * 0.1}>
              <blockquote className="font-display text-xl font-semibold leading-snug sm:text-2xl">
                “{q}”
              </blockquote>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
