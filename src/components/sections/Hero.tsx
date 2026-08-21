import { ArrowRight } from 'lucide-react';
import Button from '@/components/ui/Button';
import { STATS } from '@/lib/constants';

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-ink pt-20">
      {/* split background: circuit blue left, neural orange right */}
      <div className="absolute inset-0 grid grid-cols-2">
        <div className="bg-gradient-to-br from-circuit-dark to-ink" />
        <div className="bg-gradient-to-bl from-neural-dark to-ink" />
      </div>
      <div className="absolute inset-0 bg-grid opacity-40" />

      {/* signature: animated circuit seam down the center */}
      <svg
        className="pointer-events-none absolute inset-y-0 left-1/2 hidden h-full w-24 -translate-x-1/2 sm:block"
        viewBox="0 0 96 800"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M48 0 V140 L18 170 V260 L48 290 V400 L78 430 V520 L48 550 V660 L18 690 V800"
          stroke="#FFD166"
          strokeWidth="2"
          strokeDasharray="6 6"
          className="motion-safe:animate-trace"
          opacity="0.6"
        />
        {[
          [48, 140],
          [18, 260],
          [48, 400],
          [78, 520],
          [48, 660],
        ].map(([cx, cy]) => (
          <circle key={cy} cx={cx} cy={cy} r="5" fill="#FFD166" className="motion-safe:animate-pulseGlow" />
        ))}
      </svg>

      <div className="relative mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-4 py-16 sm:px-8 lg:grid-cols-2">
        <div>
          <p className="eyebrow mb-5 text-spark">Robotics &amp; AI kits for young makers</p>
          <h1 className="font-display text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
            <span className="text-circuit-light">Build</span>{' '}
            <span className="text-white">the robot.</span>
            <br />
            <span className="text-neural-light">Grow</span> <span className="text-white">the brain.</span>
          </h1>
          <p className="mt-6 max-w-md text-base leading-relaxed text-white/70">
            Bot Avishkaar pairs real hardware with guided curriculum so students go from
            unboxing to a working, coded robot — one build at a time.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Button href="/kits" variant="secondary">
              Explore Kits <ArrowRight size={16} />
            </Button>
            <Button href="/kits" variant="ghost">
              View all kits
            </Button>
          </div>

          <dl className="mt-12 flex flex-wrap gap-x-10 gap-y-4">
            {STATS.map((s) => (
              <div key={s.label}>
                <dt className="eyebrow text-white/40">{s.label}</dt>
                <dd className="font-display text-2xl font-semibold text-white">{s.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="hidden justify-self-center lg:block">
          <img
            src="/logo.png"
            alt="Bot Avishkaar — half robot, half brain"
            className="w-72 drop-shadow-[0_0_60px_rgba(255,209,102,0.25)]"
          />
        </div>
      </div>
    </section>
  );
}
