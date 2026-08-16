import { cn } from '@/lib/utils'

type Props = {
  label: string
  tone?: 'neutral' | 'good' | 'warn'
  className?: string
}

export default function Badge({ label, tone = 'neutral', className }: Props) {
  const toneClass =
    tone === 'good'
      ? 'border-emerald-200 bg-emerald-50 text-emerald-900 dark:border-emerald-900/50 dark:bg-emerald-950/40 dark:text-emerald-100'
      : tone === 'warn'
        ? 'border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-900/50 dark:bg-amber-950/40 dark:text-amber-100'
        : 'border-sky-200 bg-sky-50/70 text-sky-900 dark:border-sky-900 dark:bg-sky-950/60 dark:text-sky-100'

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium leading-none backdrop-blur',
        toneClass,
        className,
      )}
    >
      {label}
    </span>
  )
}
