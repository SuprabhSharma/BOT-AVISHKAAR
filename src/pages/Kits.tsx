import SEO from '@/components/layout/SEO';
import ProductGrid from '@/components/sections/ProductGrid';
import CTA from '@/components/sections/CTA';

export default function Kits() {
  return (
    <>
      <SEO
        title="Robotics & AI Kits"
        description="Browse Bot Avishkaar's full range of robotics and AI learning kits, from first circuits to multi-bot systems."
        path="/kits"
      />
      <div className="h-20 bg-ink" aria-hidden="true" />
      <ProductGrid title="All Kits" />
      <CTA />
    </>
  );
}
