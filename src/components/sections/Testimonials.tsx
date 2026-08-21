import { TESTIMONIALS } from '@/lib/constants';
import SectionHeading from '@/components/ui/SectionHeading';

export default function Testimonials() {
  return (
    <section className="content-auto bg-paper px-4 py-20 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading eyebrow="From the community" title="Parents, teachers, and makers" />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {TESTIMONIALS.map((t) => (
            <blockquote key={t.author} className="rounded-2xl border border-ink/8 bg-white p-6">
              <p className="text-sm leading-relaxed text-ink/70">&ldquo;{t.quote}&rdquo;</p>
              <footer className="mt-4 font-mono text-xs text-ink/50">
                {t.author} · {t.role}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
