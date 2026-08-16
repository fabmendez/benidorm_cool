import { Menu, Moon, Sun } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { useMemo, useState } from 'react'
import MobileNav from '@/components/MobileNav'
import { cn } from '@/lib/utils'
import { useTheme } from '@/hooks/useTheme'

type NavItem = { label: string; href: string }

export default function TopNav() {
  const [open, setOpen] = useState(false)
  const { isDark, toggleTheme } = useTheme()

  const items: NavItem[] = useMemo(
    () => [
      { label: 'Home', href: '/' },
      { label: 'Places', href: '/places' },
      { label: 'Services', href: '/services' },
      { label: 'Stay', href: '/stay' },
      { label: 'Guides', href: '/guides' },
      { label: 'Community', href: '/community' },
    ],
    [],
  )

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-sky-200 bg-sky-50/80 backdrop-blur dark:border-sky-900 dark:bg-sky-950/60">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <Link to="/" className="flex items-baseline gap-2">
            <span className="font-display text-xl tracking-tight text-sky-950 dark:text-sky-50">Benidorm</span>
            <span className="rounded-full bg-sky-700 px-2 py-1 text-xs font-semibold text-white dark:bg-sky-300 dark:text-sky-950">
              .Cool
            </span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex">
            {items.map((item) => (
              <NavLink
                key={item.href}
                to={item.href}
                end={item.href === '/'}
                className={({ isActive }) =>
                  cn(
                    'rounded-full px-3 py-2 text-sm transition',
                    isActive
                      ? 'bg-sky-700 text-white dark:bg-sky-300 dark:text-sky-950'
                      : 'text-sky-900 hover:bg-sky-100 dark:text-sky-100 dark:hover:bg-sky-900',
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              className="rounded-full border border-sky-200 bg-white p-2 text-sky-900 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-sky-900 dark:bg-sky-950 dark:text-sky-100"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>

            <button
              type="button"
              className="rounded-full border border-sky-200 bg-white p-2 text-sky-900 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-sky-900 dark:bg-sky-950 dark:text-sky-100 md:hidden"
              onClick={() => setOpen(true)}
              aria-label="Open navigation"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </div>
      </header>
      {open ? <MobileNav open={open} onClose={() => setOpen(false)} items={items} /> : null}
    </>
  )
}
