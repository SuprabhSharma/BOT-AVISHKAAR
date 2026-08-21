import React, { useMemo, useState } from 'react';
import type { KitProduct } from '@/types/kit';

interface KitCardProps {
  product: KitProduct;
  priority?: boolean;
}

const FALLBACK_IMAGE =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 800 500'><defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'><stop offset='0%' stop-color='%230f172a'/><stop offset='100%' stop-color='%231e293b'/></linearGradient></defs><rect width='800' height='500' fill='url(%23g)'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='%23cbd5e1' font-family='Arial, sans-serif' font-size='30'>Image unavailable</text></svg>";

const KitCardComponent: React.FC<KitCardProps> = ({ product, priority = false }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const images = useMemo(() => {
    if (product.images.length > 0) return product.images;
    return [FALLBACK_IMAGE];
  }, [product.images]);

  return (
    <div
      className="group relative flex flex-col overflow-hidden rounded-3xl bg-slate-900/40 p-[1px] transition-transform duration-300 motion-safe:hover:-translate-y-1"
    >
      {/* Animated Cyber Glowing Border */}
      <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 via-indigo-500 to-fuchsia-500 opacity-15 transition-opacity duration-300 group-hover:opacity-70" />

      {/* Main Glassmorphic Container */}
      <div className="relative flex h-full flex-col overflow-hidden rounded-[23px] bg-slate-950/95">
        
        {/* Dynamic Image Canvas */}
        <div className="relative aspect-[16/10] w-full overflow-hidden bg-slate-900/80">
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent z-10" />

          <img
            src={images[currentImageIndex]}
            alt={`${product.name} visual ${currentImageIndex + 1}`}
            width={800}
            height={500}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : 'auto'}
            decoding="async"
            referrerPolicy="no-referrer"
            onError={(e) => {
              if (e.currentTarget.src !== FALLBACK_IMAGE) e.currentTarget.src = FALLBACK_IMAGE;
            }}
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 ease-out motion-safe:group-hover:scale-[1.03]"
          />

          {/* Badges */}
          <div className="absolute top-4 left-4 z-20 flex gap-2">
            {product.badge && (
              <span className="rounded-full bg-cyan-500/10 border border-cyan-400/30 px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-cyan-300">
                {product.badge}
              </span>
            )}
            <span className="rounded-full bg-slate-900/70 border border-slate-700/50 px-3.5 py-1 text-[11px] font-medium text-slate-300">
              {product.ageGroup}
            </span>
          </div>

          {/* Slide Dots */}
          {images.length > 1 && (
            <div className="absolute bottom-4 left-1/2 z-20 flex -translate-x-1/2 gap-1.5 rounded-full bg-slate-950/70 px-3 py-1.5 border border-slate-800/80">
              {images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentImageIndex(idx)}
                  aria-label={`Slide ${idx + 1}`}
                  aria-current={idx === currentImageIndex}
                  className={`h-1 rounded-full transition-[width,background-color] duration-200 ${
                    idx === currentImageIndex
                      ? 'w-6 bg-gradient-to-r from-cyan-400 to-indigo-500'
                      : 'w-1.5 bg-slate-600 hover:bg-slate-400'
                  }`}
                />
              ))}
            </div>
          )}
        </div>

        {/* Card Body */}
        <div className="flex flex-1 flex-col justify-between p-6">
          <div>
            <h3 className="text-xl font-bold tracking-tight text-white transition-colors duration-300 group-hover:text-cyan-400">
              {product.name}
            </h3>
            <p className="mt-2.5 text-xs text-slate-400 line-clamp-2 leading-relaxed">
              {product.description}
            </p>

            {/* Spec Chips */}
            <div className="mt-5 flex flex-wrap gap-2">
              {product.specs.map((spec) => (
                <span
                  key={spec}
                  className="rounded-lg bg-slate-900/80 border border-indigo-500/20 px-2.5 py-1 text-[11px] font-medium text-slate-300 group-hover:border-indigo-500/40 transition-colors"
                >
                  {spec}
                </span>
              ))}
            </div>
          </div>

          {/* Price & Action Button */}
          <div className="mt-6 flex items-center justify-between border-t border-slate-800/60 pt-4">
            <div>
              <div className="text-2xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-slate-100 to-slate-300">
                {product.price}
              </div>
              {product.originalPrice && (
                <div className="text-xs font-semibold text-slate-500 line-through">
                  {product.originalPrice}
                </div>
              )}
            </div>

            <a
              href={product.buyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="relative inline-flex items-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-cyan-500 to-indigo-600 px-5 py-2.5 text-xs font-extrabold uppercase tracking-wider text-white shadow-lg transition-colors duration-200 hover:from-cyan-400 hover:to-indigo-500 active:scale-95"
            >
              <span>Explore</span>
              <svg
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
};

export const KitCard = React.memo(KitCardComponent);
