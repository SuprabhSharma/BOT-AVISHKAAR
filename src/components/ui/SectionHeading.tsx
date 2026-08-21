interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  light?: boolean;
}

export default function SectionHeading({ eyebrow, title, subtitle, light }: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      <p className={`eyebrow mb-3 ${light ? 'text-spark' : 'text-circuit-dark'}`}>{eyebrow}</p>
      <h2 className={`font-display text-3xl font-semibold sm:text-4xl ${light ? 'text-white' : 'text-ink'}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-base leading-relaxed ${light ? 'text-white/70' : 'text-ink/60'}`}>{subtitle}</p>
      )}
    </div>
  );
}
