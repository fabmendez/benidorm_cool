import { Search } from 'lucide-react'
import { cn } from '@/lib/utils'

type Option = { value: string; label: string }

type Props = {
  query: string
  onQueryChange: (value: string) => void
  categories: Option[]
  activeCategory?: string
  onCategoryChange: (value: string | undefined) => void
  className?: string
}

export default function FilterShell({
  query,
  onQueryChange,
  categories,
  activeCategory,
  onCategoryChange,
  className,
}: Props) {
  return (
    <div
      className={cn(
        'rounded-2xl border border-sky-200 bg-sky-50/80 p-3 shadow-sm backdrop-blur dark:border-sky-900 dark:bg-sky-950/60',
        className,
      )}
    >
      <div className="flex min-h-11 items-center gap-2 rounded-xl border border-sky-200 bg-white px-3 py-2 shadow-sm dark:border-sky-900 dark:bg-sky-950">
        <Search className="h-4 w-4 text-sky-600 dark:text-sky-300" />
        <input
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Search"
          className="w-full bg-transparent text-sm text-sky-950 placeholder:text-sky-500 focus:outline-none dark:text-sky-50 dark:placeholder:text-sky-400"
        />
      </div>

      <div className="mt-3 flex gap-2 overflow-x-auto pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
        <button
          type="button"
          onClick={() => onCategoryChange(undefined)}
          className={cn(
            'shrink-0 rounded-full border px-3 py-1.5 text-sm transition',
            !activeCategory
              ? 'border-sky-700 bg-sky-700 text-white dark:border-sky-300 dark:bg-sky-300 dark:text-sky-950'
              : 'border-sky-200 bg-white text-sky-900 hover:border-sky-300 hover:bg-sky-50 dark:border-sky-900 dark:bg-sky-950 dark:text-sky-100 dark:hover:border-sky-700 dark:hover:bg-sky-900/40',
          )}
        >
          All
        </button>
        {categories.map((c) => {
          const active = c.value === activeCategory
          return (
            <button
              key={c.value}
              type="button"
              onClick={() => onCategoryChange(c.value)}
              className={cn(
                'shrink-0 rounded-full border px-3 py-1.5 text-sm transition',
                active
                  ? 'border-sky-700 bg-sky-700 text-white dark:border-sky-300 dark:bg-sky-300 dark:text-sky-950'
                  : 'border-sky-200 bg-white text-sky-900 hover:border-sky-300 hover:bg-sky-50 dark:border-sky-900 dark:bg-sky-950 dark:text-sky-100 dark:hover:border-sky-700 dark:hover:bg-sky-900/40',
              )}
            >
              {c.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}
