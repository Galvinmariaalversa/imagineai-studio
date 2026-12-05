import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'

import { Badge } from '@/components/ui/Badge'
import { Button } from '@/components/ui/Button'
import {
  CloseIcon,
  GridIcon,
  HelpIcon,
  ImageIcon,
  MenuIcon,
  SlidersIcon,
  SparkIcon,
  UserIcon,
} from '@/components/ui/Icons'
import { Logo } from '@/components/ui/Logo'
import { cn } from '@/lib/cn'

const navItems = [
  { to: '/generate', label: 'Create', icon: SparkIcon },
  { to: '/explore', label: 'Explore', icon: GridIcon },
  { to: '/prompts', label: 'Prompt library', icon: ImageIcon },
  { to: '/pricing', label: 'Plans & credits', icon: SlidersIcon },
  { to: '/help', label: 'Help', icon: HelpIcon },
]

function sidebarLinkClass({ isActive }: { isActive: boolean }): string {
  return cn(
    'flex items-center gap-3 rounded-sm border px-3 py-2 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safelight',
    isActive
      ? 'border-line-strong/80 bg-raised font-medium text-paper shadow-[var(--shadow-soft)]'
      : 'border-transparent text-muted hover:bg-raised/60 hover:text-paper',
  )
}

export function StudioLayout() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const [desktop, setDesktop] = useState(false)
  const location = useLocation()
  const navigate = useNavigate()
  const [prevPath, setPrevPath] = useState(location.pathname)

  if (prevPath !== location.pathname) {
    setPrevPath(location.pathname)
    setMobileOpen(false)
  }

  useEffect(() => {
    const query = window.matchMedia('(min-width: 1024px)')
    const update = () => setDesktop(query.matches)
    update()
    query.addEventListener('change', update)
    return () => query.removeEventListener('change', update)
  }, [])


  useEffect(() => {
    if (!mobileOpen) return
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  return (
    <div className="min-h-dvh bg-ink">
      <a
        href="#studio-main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-sm focus:bg-surface focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-paper focus:shadow-float"
      >
        Skip to content
      </a>

      {mobileOpen ? (
        <button
          type="button"
          aria-label="Close navigation"
          className="animate-overlay-in fixed inset-0 z-40 bg-ink-deep/70 backdrop-blur-sm lg:hidden"
          onClick={() => setMobileOpen(false)}
        />
      ) : null}

      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-line bg-ink transition-transform duration-250 ease-[cubic-bezier(0.22,1,0.36,1)] lg:translate-x-0',
          mobileOpen ? 'translate-x-0' : '-translate-x-full',
        )}
        aria-label="Studio navigation"
        aria-hidden={!desktop && !mobileOpen ? true : undefined}
        inert={!desktop && !mobileOpen}
      >
        <div className="flex h-16 items-center justify-between border-b border-line px-5">
          <Link
            to="/"
            aria-label="ImagineAI home"
            className="rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safelight"
          >
            <Logo />
          </Link>
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden"
            aria-label="Close navigation"
            onClick={() => setMobileOpen(false)}
          >
            <CloseIcon className="size-5" />
          </Button>
        </div>

        <nav className="flex flex-1 flex-col gap-1 overflow-y-auto p-3">
          <p className="px-3 pb-1 pt-3 text-xs text-subtle">Studio</p>
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <NavLink key={item.to} to={item.to} className={sidebarLinkClass}>
                <Icon className="size-[18px]" />
                {item.label}
              </NavLink>
            )
          })}

          <div className="mt-6 border-t border-line pt-4">
            <p className="px-3 pb-1 text-xs text-subtle">Your work</p>
            <Link
              to="/generate#recent"
              className="flex items-center gap-3 rounded-sm px-3 py-2.5 text-sm text-muted transition-colors hover:bg-raised/60 hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safelight"
            >
              <GridIcon className="size-[18px]" />
              Recent generations
            </Link>
            <Link
              to="/image/nocturne"
              className="flex items-center gap-3 rounded-sm px-3 py-2.5 text-sm text-muted transition-colors hover:bg-raised/60 hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safelight"
            >
              <ImageIcon className="size-[18px]" />
              Saved image
            </Link>
          </div>
        </nav>

        <div className="border-t border-line p-3">
          <div className="rounded-md border border-line bg-surface/80 p-4">
            <div className="flex items-center justify-between">
              <p className="font-mono text-[11px] uppercase tracking-wider text-subtle">Free tier</p>
              <Badge tone="neural" className="font-mono">10 credits</Badge>
            </div>
            <p className="mt-2 text-xs leading-relaxed text-muted">
              1024px diffusion · Up to 10 fast generations on Flux & SDXL Lightning.
            </p>
            <Button
              size="sm"
              className="mt-3 w-full"
              onClick={() => navigate('/pricing')}
            >
              Upgrade plan
            </Button>
          </div>
          <Link
            to="/help"
            className="mt-3 flex items-center gap-3 rounded-sm px-2 py-2 text-sm text-muted transition-colors hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safelight"
          >
            <span className="grid size-8 place-items-center rounded-full border border-line bg-surface text-subtle">
              <UserIcon className="size-4" />
            </span>
            <span className="flex min-w-0 flex-col">
              <span className="truncate font-medium text-paper">Personal Workspace</span>
              <span className="truncate font-mono text-[11px] text-subtle">Free Tier · 10 cr</span>
            </span>
          </Link>
        </div>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-30 border-b border-line bg-ink/95 shadow-[var(--shadow-soft)] backdrop-blur-md">
          <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2.5 lg:hidden">
              <Button
                variant="secondary"
                size="icon"
                aria-label="Open navigation"
                aria-expanded={mobileOpen}
                onClick={() => setMobileOpen(true)}
              >
                <MenuIcon className="size-4" />
              </Button>
              <Link
                to="/"
                aria-label="ImagineAI home"
                className="rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safelight"
              >
                <Logo />
              </Link>
            </div>
            <p className="hidden items-center gap-2 text-sm text-muted lg:flex">
              <span>Studio</span>
              <span className="text-subtle">/</span>
              <span className="font-medium text-paper">Text to Image</span>
              <span className="ml-2 inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-2.5 py-0.5 font-mono text-[11px] text-muted">
                <span className="size-1.5 rounded-full bg-success" aria-hidden="true" />
                Ready
              </span>
            </p>

            <div className="flex items-center gap-2">
              <Link
                to="/pricing"
                className="inline-flex items-center gap-2 rounded-full border border-line-strong bg-raised px-3 py-1.5 font-mono text-xs font-medium text-paper transition-colors hover:border-safelight/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safelight"
              >
                <span className="size-1.5 rounded-full bg-safelight" aria-hidden="true" />
                10 credits
              </Link>
              <Link
                to="/help"
                aria-label="Help and FAQ"
                className="hidden size-9 place-items-center rounded-sm text-muted transition-colors hover:bg-raised hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safelight sm:grid"
              >
                <HelpIcon className="size-5" />
              </Link>
              <Link
                to="/help"
                aria-label="Account"
                className="grid size-9 place-items-center rounded-full border border-line bg-surface text-subtle transition-colors hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safelight"
              >
                <UserIcon className="size-4" />
              </Link>
            </div>
          </div>
        </header>

        <main id="studio-main" tabIndex={-1} className="focus:outline-none">
          <div key={location.pathname} className="route-enter">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  )
}
