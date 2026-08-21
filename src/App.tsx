import { Suspense, lazy, useLayoutEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';

const Home = lazy(() => import('@/pages/Home'));
const Kits = lazy(() => import('@/pages/Kits'));
const About = lazy(() => import('@/pages/About'));
const Contact = lazy(() => import('@/pages/Contact'));

export default function App() {
  const location = useLocation();

  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [location.pathname]);

  return (
    <>
      <a
        href="#main-content"
        className="sr-only fixed left-4 top-4 z-[60] rounded-lg bg-spark px-4 py-2 text-sm font-semibold text-ink focus:not-sr-only"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main-content">
        <div key={location.pathname} className="route-transition">
          <Suspense fallback={<div className="px-4 py-24 text-center text-sm text-white/70">Loading...</div>}>
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/kits" element={<Kits />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
            </Routes>
          </Suspense>
        </div>
      </main>
      <Footer />
    </>
  );
}
