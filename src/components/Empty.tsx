import { SearchX } from 'lucide-react'
import { cn } from '@/lib/utils'

type Props = {
  title?: string
  description?: string
  className?: string
}

export default function Empty({
  title = 'Nothing to show yet',
  description = 'Try adjusting your search or check back when more curated entries are available.',
  className,
}: Props) {
  return (
    <div
      className={cn(
        'flex min-h-56 flex-col items-center justify-center rounded-2xl border border-dashed border-sky-200 bg-sky-50/70 px-5 py-10 text-center dark:border-sky-900 dark:bg-sky-950/50',
        className,
      )}
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-sky-700 shadow-sm dark:bg-sky-900 dark:text-sky-200">
        <SearchX className="h-5 w-5" />
      </div>
      <h2 className="mt-4 font-display text-xl text-sky-950 dark:text-sky-50">{title}</h2>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-sky-800 dark:text-sky-200">{description}</p>
    </div>
  )
}
