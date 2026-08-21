import SEO from '@/components/layout/SEO';
import SectionHeading from '@/components/ui/SectionHeading';
import { STATS } from '@/lib/constants';

export default function About() {
  return (
    <>
      <SEO
        title="About"
        description="Bot Avishkaar's mission is to make robotics and AI hands-on, curriculum-backed, and accessible to every student."
        path="/about"
      />
      <div className="bg-ink px-4 pb-16 pt-32 sm:px-8">
        <div className="mx-auto max-w-4xl">
          <SectionHeading
            eyebrow="About Us"
            title="Innovate. Build. Learn."
            light
            subtitle="Bot Avishkaar was founded on one idea: kids understand technology best when they can hold it. We design hardware kits and curriculum that turn robotics and AI concepts into something a student can build, break, and rebuild."
          />

          <dl className="mt-12 flex flex-wrap gap-x-12 gap-y-6">
            {STATS.map((s) => (
              <div key={s.label}>
                <dt className="eyebrow text-white/40">{s.label}</dt>
                <dd className="font-display text-3xl font-semibold text-white">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </>
  );
}
