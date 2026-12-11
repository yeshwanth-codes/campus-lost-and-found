import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { Compass, LayoutDashboard, PlusCircle, Shield } from 'lucide-react'
import { useToast } from '../context/ToastContext'
import { cx } from '../lib/cx'
import SiteFooter from '../components/SiteFooter'

const PAGES = {
  '/': { label: 'Home', notice: '© Harsha Campus Community Recovery. Light the way back.' },
  '/report': { label: 'Report', notice: '© Lumo Campus Community Recovery. Light the way back.' },
  '/dashboard': { label: 'Dashboard', notice: '© Harsha Campus Community Recovery. Light the way back.' },
}

const LINKS = [
  { to: '/', label: 'Home', icon: Compass, end: true },
  { to: '/report', label: 'Report', icon: PlusCircle },
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
]

export default function AppShell() {
  const { pathname } = useLocation()
  const page = PAGES[pathname] ?? PAGES['/']
  const { pushToast } = useToast()

  return (
    <div className="flex min-h-svh flex-col bg-surface font-body-md text-body-md text-on-surface">
      <header className="fixed top-0 z-50 w-full bg-[#14182B]/95 pt-safe shadow-[0_1px_8px_rgba(0,0,0,0.12)] backdrop-blur-xl">
        <div className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-between px-gutter-mobile md:px-gutter">
          <div className="flex flex-col">
            <div className="flex items-center gap-space-xs">
              <span className="font-headline-sm text-headline-sm leading-none font-semibold tracking-tight text-[#FFFAF1]">
                Harsha
              </span>
              <span className="rounded-full bg-primary-container/20 px-1.5 py-0.5 font-label-sm text-label-sm leading-none font-semibold text-primary-fixed-dim">
                Campus
              </span>
            </div>
            <span className="pt-0.5 font-label-sm text-label-sm leading-none font-semibold text-[#FFFAF1]/70">
              {page.label}
            </span>
          </div>
          <button
            aria-label="Campus Security Dispatch"
            className="flex min-h-[44px] min-w-[44px] items-center justify-center text-[#FFFAF1]/80 transition-colors hover:text-primary-container"
            type="button"
            onClick={() => pushToast('Campus Security Dispatch: (555) 019-2834 • 24/7 Desk')}
          >
            <Shield size={22} />
          </button>
        </div>
      </header>

      <main className="flex flex-1 flex-col bg-surface pt-16 pb-28">
        <Outlet />
        <SiteFooter notice={page.notice} />
      </main>

      <nav className="fixed bottom-0 z-50 w-full bg-[#14182B]/95 pb-safe shadow-[0_-2px_12px_rgba(0,0,0,0.15)] backdrop-blur-xl">
        <div className="mx-auto flex h-16 w-full max-w-[1200px] items-center justify-around px-gutter-mobile">
          {LINKS.map((link) => (
            <NavLink
              key={link.to}
              aria-label={link.label}
              className={({ isActive }) =>
                cx(
                  'flex min-h-[44px] w-20 min-w-[44px] flex-col items-center justify-center transition-colors',
                  isActive ? 'font-semibold text-primary-container' : 'text-[#FFFAF1]/70',
                )
              }
              end={link.end}
              to={link.to}
            >
              <link.icon size={24} />
              <span className="font-label-sm text-label-sm font-semibold tracking-wide">{link.label}</span>
            </NavLink>
          ))}
        </div>
      </nav>
    </div>
  )
}
