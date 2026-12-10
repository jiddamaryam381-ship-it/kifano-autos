import { useCallback, useEffect, useState } from 'react';
import { MotionConfig, motion } from 'motion/react';
import { Header, type AppRoute } from './components/Header';
import { Footer } from './components/Footer';
import { HomePage } from './pages/HomePage';
import { InventoryPage } from './pages/InventoryPage';
import { VehicleDetailPage } from './pages/VehicleDetailPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

function parseHashRoute(): AppRoute {
  const hash = window.location.hash.replace(/^#/, '');
  if (!hash || hash === '/' || hash === 'home') return { page: 'home' };
  if (hash === 'about' || hash === '/about') return { page: 'about' };
  if (hash === 'contact' || hash === '/contact') return { page: 'contact' };
  if (hash.startsWith('vehicle/') || hash.startsWith('/vehicle/')) {
    const slug = hash.replace(/^\/?vehicle\//, '');
    if (slug) return { page: 'vehicle', slug };
  }
  if (hash.startsWith('inventory') || hash.startsWith('/inventory')) {
    return { page: 'inventory' };
  }
  return { page: 'home' };
}

function toHashString(route: AppRoute): string {
  switch (route.page) {
    case 'home':
      return '#home';
    case 'inventory':
      return '#inventory';
    case 'vehicle':
      return `#vehicle/${route.slug}`;
    case 'about':
      return '#about';
    case 'contact':
      return '#contact';
  }
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() => parseHashRoute());

  const navigate = useCallback((nextRoute: AppRoute) => {
    setRoute(nextRoute);
    const nextHash = toHashString(nextRoute);
    if (window.location.hash !== nextHash) {
      window.history.pushState(null, '', nextHash);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const routeKey =
    route.page === 'vehicle'
      ? `vehicle-${route.slug}`
      : route.page === 'inventory'
      ? `inventory-${route.initialCondition ?? 'All'}-${route.initialBrand ?? 'All'}-${route.initialQuery ?? ''}`
      : route.page;

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-[#09090B] text-[#FAFAFA]">
        <Header currentPage={route.page} onNavigate={navigate} />

        <main className="flex-1">
          <motion.div
            key={routeKey}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
          >
            {route.page === 'home' && <HomePage onNavigate={navigate} />}
            {route.page === 'inventory' && (
              <InventoryPage
                initialCondition={route.initialCondition}
                initialBrand={route.initialBrand}
                initialQuery={route.initialQuery}
                onNavigate={navigate}
              />
            )}
            {route.page === 'vehicle' && (
              <VehicleDetailPage slug={route.slug} onNavigate={navigate} />
            )}
            {route.page === 'about' && <AboutPage onNavigate={navigate} />}
            {route.page === 'contact' && (
              <ContactPage preselectedVehicle={route.preselectedVehicle} />
            )}
          </motion.div>
        </main>

        <Footer onNavigate={navigate} />
      </div>
    </MotionConfig>
  );
}
