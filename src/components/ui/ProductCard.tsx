import { ArrowUpRight } from 'lucide-react';
import type { Product } from '@/types/product';

const LEVEL_COLOR: Record<Product['level'], string> = {
  Beginner: 'bg-circuit/10 text-circuit-dark',
  Intermediate: 'bg-neural/10 text-neural-dark',
  Advanced: 'bg-ink/10 text-ink',
};

export default function ProductCard({ product }: { product: Product }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-ink/8 bg-white transition-shadow hover:shadow-lg">
      <div className="relative aspect-[4/3] overflow-hidden bg-ink-soft">
        <img
          src={product.image}
          alt={product.name}
          width={800}
          height={600}
          loading="lazy"
          decoding="async"
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          onError={(e) => {
            (e.currentTarget as HTMLImageElement).style.display = 'none';
          }}
        />
        <span
          className={`absolute left-3 top-3 rounded-full px-3 py-1 font-mono text-[10px] uppercase tracking-wide ${LEVEL_COLOR[product.level]}`}
        >
          {product.level}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display text-lg font-semibold text-ink">{product.name}</h3>
        <p className="mt-1 text-sm text-ink/60">{product.tagline}</p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-ink/70">{product.description}</p>

        <div className="mt-5 flex items-center justify-between border-t border-ink/8 pt-4">
          <span className="font-mono text-base font-medium text-ink">
            ₹{product.price.toLocaleString('en-IN')}
          </span>
          <button className="inline-flex items-center gap-1 font-display text-sm font-semibold text-circuit transition-colors hover:text-neural">
            Explore
            <ArrowUpRight size={16} />
          </button>
        </div>
      </div>
    </article>
  );
}
