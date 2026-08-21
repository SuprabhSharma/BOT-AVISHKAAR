import { STEPS } from '@/lib/constants';
import SectionHeading from '@/components/ui/SectionHeading';

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="content-auto bg-ink px-4 py-20 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Process"
          title="From box to build in four steps"
          light
        />

        <div className="relative mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="absolute left-0 right-0 top-6 hidden h-px bg-white/10 lg:block" />
          {STEPS.map((step, i) => (
            <div key={step.title} className="relative">
              <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-ink font-mono text-sm text-spark">
                {String(i + 1).padStart(2, '0')}
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/60">{step.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
