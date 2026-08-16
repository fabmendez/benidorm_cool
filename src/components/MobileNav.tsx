import { X } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'
import { cn } from '@/lib/utils'

type NavItem = { label: string; href: string }

type Props = {
  open: boolean
  onClose: () => void
  items: NavItem[]
}

export default function MobileNav({ open, onClose, items }: Props) {
  return (
    <div
      className={cn(
        'fixed inset-0 z-50 transition',
        open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0',
      )}
      aria-hidden={!open}
    >
      <button
        type="button"
        onClick={onClose}
        className={cn(
          'absolute inset-0 bg-black/40 backdrop-blur-sm transition',
          open ? 'opacity-100' : 'opacity-0',
        )}
        aria-label="Close navigation"
      />
      <div
        className={cn(
          'absolute right-0 top-0 h-full w-[min(90vw,420px)] border-l border-sky-200 bg-white p-6 shadow-2xl transition dark:border-sky-900 dark:bg-sky-950',
          open ? 'translate-x-0' : 'translate-x-full',
        )}
      >
        <div className="flex items-center justify-between">
          <Link to="/" className="font-display text-xl text-sky-950 dark:text-sky-50" onClick={onClose}>
            Benidorm.Cool
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-sky-200 bg-white p-2 text-sky-900 shadow-sm dark:border-sky-900 dark:bg-sky-950 dark:text-sky-100"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="mt-8 space-y-2">
          {items.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              end={item.href === '/'}
              onClick={onClose}
              className={({ isActive }) =>
                cn(
                  'block rounded-2xl border px-4 py-3 text-base transition',
                  isActive
                    ? 'border-sky-700 bg-sky-700 text-white dark:border-sky-300 dark:bg-sky-300 dark:text-sky-950'
                    : 'border-sky-200 bg-white text-sky-900 hover:border-sky-300 dark:border-sky-900 dark:bg-sky-950 dark:text-sky-100 dark:hover:border-sky-700',
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  )
}
