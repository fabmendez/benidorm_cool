import type { ReactNode } from 'react'
import TopNav from '@/components/TopNav'

type Props = {
  children: ReactNode
}

export default function AppShell({ children }: Props) {
  return (
    <div className="min-h-dvh bg-[radial-gradient(1200px_circle_at_top,rgba(2,132,199,0.18),transparent_55%),radial-gradient(1000px_circle_at_80%_20%,rgba(56,189,248,0.10),transparent_45%)] bg-fixed text-sky-950 dark:bg-[radial-gradient(1200px_circle_at_top,rgba(56,189,248,0.14),transparent_55%),radial-gradient(1000px_circle_at_80%_20%,rgba(2,132,199,0.10),transparent_45%)] dark:text-sky-50">
      <TopNav />
      <main className="mx-auto w-full max-w-6xl px-4 pb-16 pt-8">{children}</main>
      <footer className="border-t border-sky-200 bg-sky-50/60 py-10 text-sm text-sky-800 backdrop-blur dark:border-sky-900 dark:bg-sky-950/30 dark:text-sky-200">
        <div className="mx-auto max-w-6xl px-4">
          <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
            <div className="font-medium text-sky-950 dark:text-sky-50">Verified local intelligence for Benidorm.</div>
            <div className="text-sky-800 dark:text-sky-200">V1 foundation - Curated-first - No submissions</div>
          </div>
        </div>
      </footer>
    </div>
  )
}
