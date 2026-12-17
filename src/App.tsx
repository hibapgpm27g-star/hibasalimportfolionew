/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect } from 'react';
import { HashRouter, Route, Routes, useLocation } from 'react-router-dom';
import { ThemeProvider } from './components/ThemeContext';
import { CustomCursor } from './components/CustomCursor';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { ThirtySecondModal } from './components/ThirtySecondModal';
import { FloatingPixelAvatar } from './components/FloatingPixelAvatar';
import { ErrorBoundary } from './components/ErrorBoundary';

import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { ToolkitPage } from './pages/ToolkitPage';
import { ProjectsPage } from './pages/ProjectsPage';
import { ProjectDetailPage } from './pages/ProjectDetailPage';
import { TeardownLabPage } from './pages/TeardownLabPage';
import { TeardownDetailPage } from './pages/TeardownDetailPage';
import { AwardsPage } from './pages/AwardsPage';
import { AwardDetailPage } from './pages/AwardDetailPage';
import { StickerBoardPage } from './pages/StickerBoardPage';
import { BlogPage } from './pages/BlogPage';
import { BlogDetailPage } from './pages/BlogDetailPage';
import { ResumePage } from './pages/ResumePage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <ThemeProvider>
      <HashRouter>
        <ScrollToTop />
        <CustomCursor />
        <Navbar />
        <main id="main-content" className="min-h-[75vh]">
          <ErrorBoundary fallbackTitle="Something went wrong loading this page.">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/toolkit" element={<ToolkitPage />} />
              <Route path="/projects" element={<ProjectsPage />} />
              <Route path="/projects/:slug" element={<ProjectDetailPage />} />
              <Route path="/teardown" element={<TeardownLabPage />} />
              <Route path="/teardown/:slug" element={<TeardownDetailPage />} />
              <Route path="/awards" element={<AwardsPage />} />
              <Route path="/awards/:slug" element={<AwardDetailPage />} />
              <Route path="/sticker-board" element={<StickerBoardPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/thinking-room" element={<BlogPage />} />
              <Route path="/blog/:slug" element={<BlogDetailPage />} />
              <Route path="/resume" element={<ResumePage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </ErrorBoundary>
        </main>
        <Footer />
        <ThirtySecondModal />
        <FloatingPixelAvatar />
      </HashRouter>
    </ThemeProvider>
  );
}
