import { FEATURES } from '@/lib/constants';
import SectionHeading from '@/components/ui/SectionHeading';

export default function Features() {
  return (
    <section className="content-auto bg-paper px-4 py-20 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Why Bot Avishkaar"
          title="Learning that leaves the screen"
          subtitle="Every kit is built to make abstract ideas — logic, sensing, code — physical and testable."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {FEATURES.map((f, i) => (
            <div key={f.title} className="rounded-2xl border border-ink/8 bg-white p-6">
              <span className="font-mono text-xs text-circuit">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-3 font-display text-lg font-semibold text-ink">{f.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink/60">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
