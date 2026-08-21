import SEO from '@/components/layout/SEO';
import Hero from '@/components/sections/Hero';
import Features from '@/components/sections/Features';
import ProductGrid from '@/components/sections/ProductGrid';
import HowItWorks from '@/components/sections/HowItWorks';
import Testimonials from '@/components/sections/Testimonials';
import CTA from '@/components/sections/CTA';

export default function Home() {
  return (
    <>
      <SEO path="/" />
      <Hero />
      <Features />
      <ProductGrid limit={3} title="Featured Kits" />
      <HowItWorks />
      <Testimonials />
      <CTA />
    </>
  );
}
