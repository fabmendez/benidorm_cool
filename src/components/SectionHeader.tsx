import { Link } from 'react-router-dom'
import { cn } from '@/lib/utils'

type Props = {
  title: string
  subtitle?: string
  actionLabel?: string
  actionHref?: string
  className?: string
}

export default function SectionHeader({ title, subtitle, actionLabel, actionHref, className }: Props) {
  return (
    <div className={cn('flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between sm:gap-4', className)}>
      <div className="min-w-0">
        <h2 className="font-display text-2xl text-sky-950 dark:text-sky-50 md:text-3xl">{title}</h2>
        {subtitle ? (
          <p className="mt-1 max-w-prose text-sm leading-relaxed text-sky-800 dark:text-sky-200">{subtitle}</p>
        ) : null}
      </div>
      {actionLabel && actionHref ? (
        <Link
          to={actionHref}
          className="inline-flex min-h-10 w-fit shrink-0 items-center rounded-full border border-sky-200 bg-white px-4 py-2 text-sm text-sky-900 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md hover:bg-sky-50 dark:border-sky-900 dark:bg-sky-950 dark:text-sky-100 dark:hover:bg-sky-900/40"
        >
          {actionLabel}
        </Link>
      ) : null}
    </div>
  )
}
