import { Link } from 'react-router-dom'
import SectionHeader from '@/components/SectionHeader'

export default function NotFound() {
  return (
    <div className="space-y-6">
      <SectionHeader title="Not found" subtitle="That page does not exist in this V1 foundation." />
      <Link
        to="/"
        className="inline-flex rounded-full bg-sky-700 px-5 py-2.5 text-sm font-medium text-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:bg-sky-300 dark:text-sky-950"
      >
        Back to Home
      </Link>
    </div>
  )
}
