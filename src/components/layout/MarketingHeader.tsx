import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom'

import { Button } from '@/components/ui/Button'
import { Input } from '@/components/ui/Input'
import {
  ArrowRightIcon,
  CloseIcon,
  GridIcon,
  HelpIcon,
  ImageIcon,
  InfoIcon,
  MenuIcon,
  SlidersIcon,
  SparkIcon,
} from '@/components/ui/Icons'
import { Logo } from '@/components/ui/Logo'
import { Modal } from '@/components/ui/Modal'
import { cn } from '@/lib/cn'

const links = [
  { to: '/explore', label: 'Explore', icon: GridIcon },
  { to: '/prompts', label: 'Prompts', icon: ImageIcon },
  { to: '/pricing', label: 'Pricing', icon: SlidersIcon },
  { to: '/about', label: 'About', icon: InfoIcon },
  { to: '/help', label: 'Help', icon: HelpIcon },
]

function navClass({ isActive }: { isActive: boolean }): string {
  return cn(
    'rounded-full px-3.5 py-1.5 text-[13px] font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safelight',
    isActive
      ? 'bg-raised text-paper shadow-[var(--shadow-soft)]'
      : 'text-muted hover:text-paper',
  )
}

export function MarketingHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [signInOpen, setSignInOpen] = useState(false)
  const menuButtonRef = useRef<HTMLButtonElement>(null)
  const location = useLocation()
  const navigate = useNavigate()
  const [prevPath, setPrevPath] = useState(location.pathname)

  if (prevPath !== location.pathname) {
    setPrevPath(location.pathname)
    setMobileOpen(false)
  }

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 8)
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])


  useEffect(() => {
    if (!mobileOpen) return
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMobileOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [mobileOpen])

  return (
    <>
      <header
        className={cn(
          'fixed inset-x-0 top-0 z-40 transition-[background-color,border-color,box-shadow] duration-200',
          scrolled || mobileOpen
            ? 'border-b border-line bg-ink/95 shadow-[var(--shadow-soft)] backdrop-blur-md'
            : 'border-b border-line/40 bg-ink/70 backdrop-blur-sm',
        )}
      >
        <div className="container-marketing flex h-16 items-center justify-between gap-4">
          <Link
            to="/"
            aria-label="ImagineAI home"
            className="shrink-0 rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safelight"
          >
            <Logo />
          </Link>

          <nav
            aria-label="Primary"
            className="hidden items-center gap-0.5 rounded-full border border-line bg-surface/90 p-1 shadow-[var(--shadow-soft)] lg:flex"
          >
            {links.map((link) => (
              <NavLink key={link.to} to={link.to} className={navClass}>
                {link.label}
              </NavLink>
            ))}
          </nav>

          <div className="hidden shrink-0 items-center gap-2 lg:flex">
            <Button variant="ghost" size="sm" onClick={() => setSignInOpen(true)}>
              Sign in
            </Button>
            <Button size="sm" onClick={() => navigate('/generate')}>
              <SparkIcon className="size-3.5" />
              Open studio
            </Button>
          </div>

          <div className="flex items-center gap-2 lg:hidden">
            <Button size="sm" onClick={() => navigate('/generate')}>
              <SparkIcon className="size-3.5" />
              Create
            </Button>
            <Button
              ref={menuButtonRef}
              variant="secondary"
              size="icon"
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              onClick={() => setMobileOpen((current) => !current)}
            >
              {mobileOpen ? <CloseIcon className="size-4" /> : <MenuIcon className="size-4" />}
            </Button>
          </div>
        </div>

        {mobileOpen ? (
          <>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setMobileOpen(false)}
              className="animate-overlay-in fixed inset-0 top-16 z-30 bg-ink-deep/75 backdrop-blur-sm lg:hidden"
            />
            <div
              id="mobile-menu"
              className="drawer-enter relative z-40 border-t border-line bg-surface shadow-dialog lg:hidden"
            >
              <nav aria-label="Mobile" className="container-marketing flex flex-col gap-1 py-4">
                <p className="px-3 pb-1.5 font-mono text-[10px] uppercase tracking-wider text-subtle">
                  Navigation
                </p>
                {links.map((link) => {
                  const Icon = link.icon
                  return (
                    <NavLink
                      key={link.to}
                      to={link.to}
                      className={({ isActive }) =>
                        cn(
                          'flex items-center justify-between rounded-sm border px-3 py-2.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safelight',
                          isActive
                            ? 'border-line-strong bg-raised text-paper shadow-[var(--shadow-soft)]'
                            : 'border-transparent text-muted hover:bg-raised/60 hover:text-paper',
                        )
                      }
                    >
                      <span className="flex items-center gap-3">
                        <Icon className="size-4 text-subtle" />
                        {link.label}
                      </span>
                      <ArrowRightIcon className="size-3.5 text-subtle" />
                    </NavLink>
                  )
                })}

                <div className="mt-3 flex flex-col gap-2 border-t border-line pt-4">
                  <div className="flex items-center justify-between rounded-sm border border-line bg-ink/60 px-3 py-2">
                    <span className="text-xs text-muted">Free workspace tier</span>
                    <span className="font-mono text-xs font-medium text-safelight-hover">
                      10 free credits
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 pt-1">
                    <Button
                      variant="secondary"
                      onClick={() => {
                        setMobileOpen(false)
                        setSignInOpen(true)
                      }}
                    >
                      Sign in
                    </Button>
                    <Button onClick={() => navigate('/generate')}>
                      <SparkIcon className="size-3.5" />
                      Open studio
                    </Button>
                  </div>
                </div>
              </nav>
            </div>
          </>
        ) : null}
      </header>

      <Modal
        open={signInOpen}
        onClose={() => setSignInOpen(false)}
        title="Sign in"
        description="Sign in to your ImagineAI workspace."
        size="sm"
        footer={
          <p className="text-xs text-subtle">
            New here? Every workspace starts with 10 free monthly credits.
          </p>
        }
      >
        <form
          className="flex flex-col gap-4"
          onSubmit={(event) => {
            event.preventDefault()
            setSignInOpen(false)
            navigate('/generate')
          }}
        >
          <Input
            label="Email"
            type="email"
            placeholder="you@example.com"
            autoComplete="email"
          />
          <Input
            label="Password"
            type="password"
            placeholder="Your password"
            autoComplete="current-password"
          />
          <Button type="submit" className="w-full">
            Continue to studio
          </Button>
          <p className="text-center text-xs text-subtle">
            By continuing you agree to our Terms of Service and Privacy Policy.
          </p>
        </form>
      </Modal>
    </>
  )
}
