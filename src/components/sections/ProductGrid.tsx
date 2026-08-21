import SectionHeading from '@/components/ui/SectionHeading';
import ProductCard from '@/components/ui/ProductCard';
import { products } from '@/data/products';

interface ProductGridProps {
  limit?: number;
  title?: string;
}

export default function ProductGrid({ limit, title = 'Robotics & AI Kits' }: ProductGridProps) {
  const list = limit ? products.slice(0, limit) : products;

  return (
    <section id="kits" className="content-auto bg-white px-4 py-20 sm:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Kits"
          title={title}
          subtitle="Ordered by level — pick where a student is today, upgrade when they outgrow it."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
