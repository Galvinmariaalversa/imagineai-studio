import { Link } from 'react-router-dom'

import { Logo } from '@/components/ui/Logo'

const columns = [
  {
    title: 'Product',
    links: [
      { to: '/generate', label: 'Generate' },
      { to: '/explore', label: 'Explore' },
      { to: '/prompts', label: 'Prompt library' },
      { to: '/pricing', label: 'Pricing' },
    ],
  },
  {
    title: 'Studio',
    links: [
      { to: '/about', label: 'About' },
      { to: '/help', label: 'Help & FAQ' },
      { to: '/help#status', label: 'System status' },
    ],
  },
  {
    title: 'Account',
    links: [
      { to: '/pricing', label: 'Plans' },
      { to: '/help#credits-billing', label: 'Credits & billing' },
      { to: '/help#account-privacy', label: 'Privacy' },
    ],
  },
]

export function MarketingFooter() {
  return (
    <footer className="border-t border-line bg-ink-deep">
      <div className="container-marketing py-14">
        <div className="grid gap-10 md:grid-cols-[1.4fr_2fr]">
          <div className="flex max-w-sm flex-col gap-4">
            <Logo />
            <p className="text-sm leading-relaxed text-muted">
              Commercial text-to-image studio with multi-model inference, deterministic seeds,
              and transparent credit pricing.
            </p>
            <p className="text-xs text-subtle">Prices in INR, exclusive of applicable taxes.</p>
          </div>
          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {columns.map((column) => (
              <div key={column.title} className="flex flex-col gap-3">
                <p className="text-sm font-medium text-paper">{column.title}</p>
                <ul className="flex flex-col gap-2">
                  {column.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        to={link.to}
                        className="rounded-xs text-sm text-muted transition-colors hover:text-paper focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-safelight"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-2 border-t border-line pt-6 text-xs text-subtle sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 ImagineAI. All rights reserved.</p>
          <p>Private-by-default workspaces · Encrypted asset storage</p>
        </div>
      </div>
    </footer>
  )
}
