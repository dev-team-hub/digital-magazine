import { EmptyState } from '../components/EmptyState'

export function ArticlesEmptyPage() {
  return (
    <main className="flex-1 max-w-[1200px] mx-auto px-page-margin py-section w-full">
      <EmptyState />
    </main>
  )
}
