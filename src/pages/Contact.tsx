import { FormEvent, useState } from 'react';
import SEO from '@/components/layout/SEO';
import SectionHeading from '@/components/ui/SectionHeading';
import Button from '@/components/ui/Button';
import { SITE } from '@/lib/constants';

export default function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    // TODO: wire to your form backend / email service
    setSent(true);
  };

  return (
    <>
      <SEO title="Contact" description="Get in touch with Bot Avishkaar for kits, bulk orders, or school workshops." path="/contact" />
      <div className="bg-ink px-4 pb-20 pt-32 sm:px-8">
        <div className="mx-auto max-w-2xl">
          <SectionHeading eyebrow="Contact" title="Talk to us" light subtitle={`Reach us directly at ${SITE.email}, or send a message below.`} />

          {sent ? (
            <p className="mt-10 font-mono text-sm text-spark">
              Thanks — we'll get back to you within 1 business day.
            </p>
          ) : (
            <form onSubmit={handleSubmit} className="mt-10 flex flex-col gap-4">
              <input
                required
                type="text"
                placeholder="Name"
                className="rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-white placeholder-white/40 outline-none focus:border-circuit-light"
              />
              <input
                required
                type="email"
                placeholder="Email"
                className="rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-white placeholder-white/40 outline-none focus:border-circuit-light"
              />
              <textarea
                required
                rows={4}
                placeholder="Message"
                className="rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-white placeholder-white/40 outline-none focus:border-circuit-light"
              />
              <Button variant="secondary" className="self-start">
                Send Message
              </Button>
            </form>
          )}
        </div>
      </div>
    </>
  );
}
