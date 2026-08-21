import { KitCard } from '@/components/ui/KitCard';
import SEO from '@/components/layout/SEO';
import type { KitProduct } from '@/types/kit';

export const AVISHKAAR_KITS: KitProduct[] = [
  {
    id: 'mex-advanced-20',
    name: 'Avishkaar MEX DIY Robotics Advanced Kit 2.0',
    description: 'Build 150+ programmable metal robots with modular parts, programmable brain, motors, and smart sensors.',
    price: '₹12,599',
    originalPrice: '₹12,999',
    badge: 'Best Seller',
    ageGroup: '10+ Years',
    buyUrl: 'https://shop.avishkaar.cc/products/avishkaar-mex-diy-robotics-advanced-kit-20/',
    images: [
      'https://images.avishkaar.cc/products/MRAK+2.0+KIT/Avishkaar.cc/Main+Carousel/01-hero+image-v2.webp',
      'https://images.avishkaar.cc/products/MRAK+2.0+KIT/Avishkaar.cc/Main+Carousel/02-new-electronics.webp',
      'https://images.avishkaar.cc/products/MRAK+2.0+KIT/Avishkaar.cc/Main+Carousel/03-master-robotics.webp'
    ],
    specs: ['150+ STEM Projects', 'Metal Construction', 'Block & Python Coding']
  },
  {
    id: 'abot-advanced',
    name: 'Avishkaar ABot Advanced',
    description: 'Ideal introductory kit with IR sensors, programmable brain, and motors for intelligent automated bots.',
    price: '₹5,799',
    originalPrice: '₹5,999',
    badge: 'Popular',
    ageGroup: '8+ Years',
    buyUrl: 'https://shop.avishkaar.cc/products/abot-advanced/',
    images: [
      'https://images.avishkaar.cc/products/hero_image/1-hero-image-abot-adv-avishkaar.cc.webp',
      'https://images.avishkaar.cc/products/abot-advanced/main-carousel-image/abot-adv-2.webp',
      'https://images.avishkaar.cc/products/abot-advanced/main-carousel-image/abot-adv-3.webp'
    ],
    specs: ['10-in-1 Robotics Kit', 'IR Sensors Included', 'Mobile App Control']
  },
  {
    id: 'mex-starter',
    name: 'MEX 5-in-1 Robotics Starter Kit',
    description: 'Hands-on learning kit with plastic construction building blocks and electric brain for mechanical concepts.',
    price: '₹2,499',
    originalPrice: '₹3,499',
    badge: '28% OFF',
    ageGroup: '8 to 12 Years',
    buyUrl: 'https://shop.avishkaar.cc/products/mex-robotics-starter-kit/',
    images: [
      'https://images.avishkaar.cc/products/Avishkaar_MRSK_5in1/Main_Carousel/1-hero-image.webp',
      'https://images.avishkaar.cc/products/Avishkaar_MRSK_5in1/Main_Carousel/3-parts.webp',
      'https://images.avishkaar.cc/products/Avishkaar_MRSK_5in1/Main_Carousel/4-diy.webp'
    ],
    specs: ['5 Modular Builds', '150+ Interlocking Parts', 'Remote Control App']
  },
  {
    id: 'iot-starter',
    name: 'Avishkaar IoT Starter Kit',
    description: 'Build smart home devices, cloud-connected monitors, and automated IoT gadgets with Wi-Fi microcontrollers.',
    price: '₹4,499',
    originalPrice: '₹4,999',
    badge: 'New Launch',
    ageGroup: '10+ Years',
    buyUrl: 'https://shop.avishkaar.cc/products/iot-starter-kit/',
    images: [
      'https://images.avishkaar.cc/products/iot_starter_kit/ISK_NEW_IMAGE/Avishkaar.cc/Main+Carousel/01-hero-image.webp',
      'https://images.avishkaar.cc/products/iot_starter_kit/ISK_NEW_IMAGE/Avishkaar.cc/Main+Carousel/2-lifestyle-image.webp',
      'https://images.avishkaar.cc/products/iot_starter_kit/ISK_NEW_IMAGE/Avishkaar.cc/Main+Carousel/03-parts.webp'
    ],
    specs: ['Wi-Fi Brain', 'Cloud Dashboard Support', 'Environment Sensors']
  },
  {
    id: 'mex-explorer',
    name: 'MEX 10-in-1 Robotic Explorer Kit',
    description: 'DIY STEM projects powered by elastic potential energy and mechanical link mechanisms.',
    price: '₹999',
    originalPrice: '₹1,499',
    badge: '33% OFF',
    ageGroup: '6+ Years',
    buyUrl: 'https://shop.avishkaar.cc/products/mex-robotics-explorer-kit/',
    images: [
      'https://images.avishkaar.cc/products/MEX_MREK/avishkaar.cc/carousel/1-hero-image.webp',
      'https://images.avishkaar.cc/products/MEX_MREK/avishkaar.cc/carousel/2-lifestyle.webp',
      'https://images.avishkaar.cc/products/MEX_MREK/avishkaar.cc/carousel/3-parts.webp'
    ],
    specs: ['10 DIY Builds', '80+ Interlocking Parts', 'No Batteries Needed']
  }
];

export default function KitsPage() {
  return (
    <>
      <SEO
        title="Robotics Kits"
        description="Explore hands-on robotics and IoT kits for young makers, from first builds to advanced programmable projects."
        path="/kits"
      />
      <section className="content-auto relative min-h-screen overflow-hidden bg-slate-950 px-4 pb-16 pt-28 sm:px-6 sm:pb-20 sm:pt-32 lg:px-8">
        <div className="relative mx-auto max-w-7xl">
        {/* Header */}
        <div className="mx-auto mb-12 max-w-3xl text-center sm:mb-16">
          <span className="inline-block rounded-full bg-cyan-500/10 border border-cyan-500/20 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-cyan-400 mb-4">
            Next-Gen STEM Ecosystem
          </span>
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Avishkaar <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-indigo-400 to-fuchsia-500">Robotics & IoT</span>
          </h1>
          <p className="mt-4 text-base text-slate-400 sm:text-lg">
            Deploy advanced hardware, programmable microcontrollers, and modular robotics kits directly from your browser.
          </p>
        </div>

        {/* 100% Responsive Grid System */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {AVISHKAAR_KITS.map((product, index) => (
            <KitCard key={product.id} product={product} priority={index === 0} />
          ))}
        </div>
        </div>
      </section>
    </>
  );
}
