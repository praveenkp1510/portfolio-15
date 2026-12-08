import React, { Suspense, lazy } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import { ThemeProvider } from './context/ThemeContext';
import { MotionProvider } from './context/MotionContext';
import { Navbar } from './Components/common/Navbar';
import { SocialBar } from './Components/common/SocialBar';
import { Footer } from './Components/common/Footer';
import { BackgroundEffects } from './Components/common/BackgroundEffects';
import { SolarBackground } from './Components/common/SolarBackground';
import { Preloader } from './Components/common/Preloader';
import { CustomCursor } from './Components/common/CustomCursor';

// Lazy load pages
const Home = lazy(() => import('./pages/Home'));
const Projects = lazy(() => import('./pages/Projects'));

// Error boundary component
class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, errorInfo) {
    console.error('Error caught by boundary:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#282C33] text-white flex items-center justify-center p-6 font-mono">
          <div className="text-center max-w-md p-8 border border-[#ABB2BF] bg-[#282C33]">
            <h1 className="text-2xl font-bold mb-4 text-[#C778DD]">&lt;Error /&gt;</h1>
            <p className="text-[#ABB2BF] mb-6 text-xs">
              An unexpected error occurred. Please refresh or try again.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="retro-btn"
            >
              Refresh Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}

// Loading component for lazy loaded pages
const PageLoader = () => (
  <div className="min-h-screen bg-[#282C33] flex items-center justify-center font-mono">
    <div className="flex flex-col items-center gap-3">
      <div className="w-8 h-8 border-2 border-[#C778DD] rotate-45 animate-spin flex items-center justify-center" />
      <span className="text-xs text-[#ABB2BF] tracking-widest lowercase">
        #loading...
      </span>
    </div>
  </div>
);

function AppShell() {
  const location = useLocation();

  return (
    <div className="relative z-0 min-h-screen bg-transparent text-[#ABB2BF] font-mono flex flex-col justify-between selection:bg-[#C778DD] selection:text-white">
      <SolarBackground />
      <Preloader />
      <CustomCursor />
      <BackgroundEffects />
      <SocialBar />
      <Navbar />
      <main className="relative z-10 flex-1 overflow-x-clip">
        <Suspense fallback={<PageLoader />}>
          <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Home />} />
              <Route path="/projects" element={<Projects />} />
            </Routes>
          </AnimatePresence>
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <ErrorBoundary>
      <ThemeProvider>
        <MotionProvider>
          <AppShell />
        </MotionProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
