/**
 * ── ADD A NEW KIT/PRODUCT HERE ──────────────────────────────────────
 * 1. Drop a product photo in /public/products/your-image.png
 * 2. Copy any object below, change every field.
 * 3. Save. The card grid, kit pages, and SEO update automatically.
 * ─────────────────────────────────────────────────────────────────────
 */
import type { Product } from '@/types/product';

export const products: Product[] = [
  {
    id: 'circuit-starter',
    name: 'Circuit Starter Kit',
    tagline: 'First robot, first line of code',
    description:
      'A beginner-friendly kit with sensors, a microcontroller, and a guided 10-lesson curriculum to build a line-following bot.',
    price: 2499,
    level: 'Beginner',
    image:
      'https://images.avishkaar.cc/products/Avishkaar_MRSK_5in1/Main_Carousel/1-hero-image.webp',
    tags: ['Robotics', 'Age 8+'],
    featured: true,
  },
  {
    id: 'neural-vision',
    name: 'Neural Vision Kit',
    tagline: 'Teach a robot to see',
    description:
      'Camera module + edge AI board. Students train a simple vision model and deploy it on-device to detect objects.',
    price: 4999,
    level: 'Intermediate',
    image:
      'https://images.avishkaar.cc/products/iot_starter_kit/ISK_NEW_IMAGE/Avishkaar.cc/Main+Carousel/01-hero-image.webp',
    tags: ['AI', 'Computer Vision'],
    featured: true,
  },
  {
    id: 'swarm-builder',
    name: 'Swarm Builder Kit',
    tagline: 'Multi-bot coordination',
    description:
      'Build and program three coordinating bots that communicate over Bluetooth — an intro to distributed systems.',
    price: 7999,
    level: 'Advanced',
    image:
      'https://images.avishkaar.cc/products/MRAK+2.0+KIT/Avishkaar.cc/Main+Carousel/01-hero+image-v2.webp',
    tags: ['Robotics', 'IoT'],
    featured: true,
  },
  {
    id: 'arm-forge',
    name: 'Arm Forge Kit',
    tagline: 'Precision, in your hands',
    description:
      'A 4-DOF robotic arm kit with inverse-kinematics lessons — pick, place, and program real motion.',
    price: 5999,
    level: 'Intermediate',
    image:
      'https://images.avishkaar.cc/products/hero_image/1-hero-image-abot-adv-avishkaar.cc.webp',
    tags: ['Robotics', 'Mechanics'],
  },
];

export const getProductById = (id: string) => products.find((p) => p.id === id);
export const getFeaturedProducts = () => products.filter((p) => p.featured);
