import { useLocation } from 'react-router-dom'

/**
 * A thin safelight bar that sweeps once per navigation. It is purely
 * decorative feedback, so it stays out of the accessibility tree and never
 * intercepts pointer events.
 */
export function NavProgress() {
  const { key } = useLocation()

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-[90] h-[2px] overflow-hidden"
    >
      <div key={key} className="nav-progress-bar h-full w-full" />
    </div>
  )
}
