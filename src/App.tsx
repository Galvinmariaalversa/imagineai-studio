import { useEffect } from 'react'
import { Route, Routes, useLocation } from 'react-router-dom'

import { MarketingLayout } from '@/components/layout/MarketingLayout'
import { NavProgress } from '@/components/layout/NavProgress'
import { StudioLayout } from '@/components/layout/StudioLayout'
import { AboutPage } from '@/pages/AboutPage'
import { ExplorePage } from '@/pages/ExplorePage'
import { GeneratorPage } from '@/pages/GeneratorPage'
import { HelpPage } from '@/pages/HelpPage'
import { ImageDetailsPage } from '@/pages/ImageDetailsPage'
import { LandingPage } from '@/pages/LandingPage'
import { NotFoundPage } from '@/pages/NotFoundPage'
import { PricingPage } from '@/pages/PricingPage'
import { PromptLibraryPage } from '@/pages/PromptLibraryPage'

function ScrollManager() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const timer = window.setTimeout(() => {
        const target = document.querySelector(hash)
        if (target instanceof HTMLElement) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' })
          return
        }
        window.scrollTo(0, 0)
      }, 40)
      return () => window.clearTimeout(timer)
    }

    window.scrollTo({ top: 0, left: 0, behavior: 'instant' })
  }, [pathname, hash])

  return null
}

export default function App() {
  return (
    <>
      <ScrollManager />
      <NavProgress />
      <Routes>
        <Route element={<MarketingLayout />}>
          <Route index element={<LandingPage />} />
          <Route path="explore" element={<ExplorePage />} />
          <Route path="image/:id" element={<ImageDetailsPage />} />
          <Route path="prompts" element={<PromptLibraryPage />} />
          <Route path="pricing" element={<PricingPage />} />
          <Route path="about" element={<AboutPage />} />
          <Route path="help" element={<HelpPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
        <Route element={<StudioLayout />}>
          <Route path="generate" element={<GeneratorPage />} />
        </Route>
      </Routes>
    </>
  )
}
