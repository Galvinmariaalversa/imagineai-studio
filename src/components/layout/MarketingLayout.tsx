import { Outlet, useLocation } from 'react-router-dom'

import { MarketingFooter } from '@/components/layout/MarketingFooter'
import { MarketingHeader } from '@/components/layout/MarketingHeader'
import { BackToTop } from '@/components/ui/BackToTop'

export function MarketingLayout() {
  const location = useLocation()

  return (
    <div className="flex min-h-dvh flex-col bg-ink">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-sm focus:bg-surface focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-paper focus:shadow-float"
      >
        Skip to content
      </a>
      <MarketingHeader />
      <main id="main-content" tabIndex={-1} className="flex-1 pt-16 focus:outline-none">
        <div key={location.pathname} className="route-enter">
          <Outlet />
        </div>
      </main>
      <MarketingFooter />
      <BackToTop />
    </div>
  )
}
