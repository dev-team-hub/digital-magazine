import { Link } from 'react-router-dom'
import { Icon } from './Icon'
import { routes } from '../lib/routes'

type EmptyStateProps = {
  onReset?: () => void
}

export function EmptyState({ onReset }: EmptyStateProps) {
  return (
    <div className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] px-gutter-xl py-12 flex flex-col items-center text-center gap-gutter-md">
      <div className="w-16 h-16 rounded-full bg-light-primary-container text-light-primary flex items-center justify-center">
        <Icon name="article" className="text-[32px]" />
      </div>

      <div className="flex flex-col gap-gutter-xs max-w-md">
        <h2 className="font-headline text-headline-md text-light-on-surface">مقاله‌ای پیدا نشد</h2>
        <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
          با فیلترهای انتخاب‌شده مقاله‌ای یافت نشد. می‌توانید فیلترها را بازنشانی کنید تا همه مقالات نمایش داده شوند.
        </p>
      </div>

      {onReset ? (
        <button
          type="button"
          onClick={onReset}
          className="mt-gutter-xs inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-opacity duration-state-change ease-state-change"
        >
          <Icon name="refresh" className="text-[18px]" />
          <span>بازنشانی فیلترها</span>
        </button>
      ) : (
        <Link
          to={routes.articles}
          className="mt-gutter-xs inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-opacity duration-state-change ease-state-change"
        >
          <Icon name="refresh" className="text-[18px]" />
          <span>بازنشانی فیلترها</span>
        </Link>
      )}
    </div>
  )
}
