import React, { useEffect } from "react";
import Navbar from "./components/Navbar/navbar";
import Sidebar from "./components/Sidebar/sidebar";
import { Route, Routes, useLocation } from 'react-router-dom'
import Home from './pages/Home/Home'
import Video from './pages/Video/Video'
import { useAppStore } from "./store/useAppStore";

const App: React.FC = () => {
  const isCollapsed = useAppStore((state) => state.isCollapsed);
  const setIsCollapsed = useAppStore((state) => state.setIsCollapsed);
  const theme = useAppStore((state) => state.theme);
  const location = useLocation();

  // Apply theme to document
  useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  // Auto-collapse sidebar on mobile or video page
  useEffect(() => {
    const handleResize = () => {
      // Always collapse on mobile
      if (window.innerWidth < 768) {
        setIsCollapsed(true);
      }
      // On desktop, we don't force expand/collapse on resize to respect user preference
      // unless we want to reset it when moving from mobile -> desktop?
      // For now, let's just ensure it's collapsed on mobile.

      // Also collapse if on video page (though this is handled by the route check below)
      if (location.pathname.startsWith('/video/')) {
        setIsCollapsed(true);
      }
    };

    // Run on mount and resize
    handleResize();

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [location.pathname, setIsCollapsed]);

  const isVideoPage = location.pathname.startsWith('/video/');

  return (
    <div className="relative min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white overflow-x-hidden transition-colors duration-300">

      {/* FIXED NAVBAR */}
      <div className="fixed top-0 left-0 w-full z-50 bg-white dark:bg-gray-900 shadow-sm transition-colors duration-300">
        <Navbar />
      </div>

      {/* SIDEBAR */}
      {!isVideoPage && (
        <div
          className={`
            fixed top-16 left-0 z-40 h-[calc(100vh-4rem)] bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700
            transition-all duration-300 ease-in-out
            ${isCollapsed ? "-translate-x-full md:translate-x-0 md:w-16" : "translate-x-0 w-60"}
          `}
        >
          <Sidebar />
        </div>
      )}

      {/* OVERLAY FOR MOBILE */}
      {!isVideoPage && !isCollapsed && (
        <div
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
          onClick={() => setIsCollapsed(true)}
        />
      )}

      {/* MAIN CONTENT */}
      <div
        className={`
          pt-20 px-2 pb-8
          transition-all duration-300
          ${isVideoPage ? "" : (isCollapsed ? "md:ml-16" : "md:ml-60")}
        `}
      >
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/video/:categoryId/:videoId" element={<Video />} />
        </Routes>
      </div>
    </div>
  );
};

export default App;
