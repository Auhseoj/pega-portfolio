import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';

export default function MainLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return (
    <div className="flex min-h-screen flex-col overflow-x-clip bg-[#F9F8F6] text-[#18181B]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-[#18181B] focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-[#FFFFFF] focus:outline-2 focus:outline-offset-2 focus:outline-zinc-900"
      >
        Skip to main content
      </a>

      <Navbar />

      <main
        id="main-content"
        className="mx-auto w-full max-w-5xl flex-1 overflow-x-hidden px-5 py-12 sm:px-8 sm:py-16"
      >
        <Outlet />
      </main>

      <Footer />
    </div>
  );
}
