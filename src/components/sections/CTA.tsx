import Button from '@/components/ui/Button';

export default function CTA() {
  return (
    <section className="content-auto bg-gradient-to-r from-circuit-dark via-ink to-neural-dark px-4 py-20 sm:px-8">
      <div className="mx-auto flex max-w-4xl flex-col items-center gap-6 text-center">
        <h2 className="font-display text-3xl font-semibold text-white sm:text-4xl">
          Ready to build the first robot?
        </h2>
        <p className="max-w-xl text-white/70">
          Kits ship across India in 3–5 days. Bulk pricing available for schools and workshops.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Button href="/kits" variant="secondary">
            Browse Kits
          </Button>
          <Button href="/contact" variant="ghost">
            Talk to Us
          </Button>
        </div>
      </div>
    </section>
  );
}
