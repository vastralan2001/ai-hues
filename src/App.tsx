import type { ReactNode } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import Navbar from '@/components/Navbar'
import Footer from '@/components/Footer'
import Home from '@/pages/Home'
import Discover from '@/pages/Discover'
import ProjectDetail from '@/pages/ProjectDetail'
import Showcase from '@/pages/Showcase'
import Articles from '@/pages/Articles'
import ArticleDetail from '@/pages/ArticleDetail'
import BlendPreview from '@/pages/BlendPreview'
import ShowcaseDetail from '@/pages/ShowcaseDetail'
import Saved from '@/pages/Saved'

function PageWrapper({ children }: { children: ReactNode }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.4, ease: [0.19, 1, 0.22, 1] as [number, number, number, number] }}
    >
      {children}
    </motion.div>
  )
}

export default function App() {
  const location = useLocation()
  return (
    <div className="flex flex-col min-h-[100dvh]">
      <Navbar />
      <main className="flex-1">
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route
              path="/"
              element={
                <PageWrapper>
                  <Home />
                </PageWrapper>
              }
            />
            <Route
              path="/discover"
              element={
                <PageWrapper>
                  <Discover />
                </PageWrapper>
              }
            />
            <Route
              path="/project/:id"
              element={
                <PageWrapper>
                  <ProjectDetail />
                </PageWrapper>
              }
            />
            <Route
              path="/showcase"
              element={
                <PageWrapper>
                  <Showcase />
                </PageWrapper>
              }
            />
            <Route
              path="/showcase/:id"
              element={
                <PageWrapper>
                  <ShowcaseDetail />
                </PageWrapper>
              }
            />
            <Route
              path="/articles"
              element={
                <PageWrapper>
                  <Articles />
                </PageWrapper>
              }
            />
            <Route
              path="/article/:id"
              element={
                <PageWrapper>
                  <ArticleDetail />
                </PageWrapper>
              }
            />
            <Route
              path="/blend"
              element={
                <PageWrapper>
                  <BlendPreview />
                </PageWrapper>
              }
            />
            <Route
              path="/saved"
              element={
                <PageWrapper>
                  <Saved />
                </PageWrapper>
              }
            />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  )
}
