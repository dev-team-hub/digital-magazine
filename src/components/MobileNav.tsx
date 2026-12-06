import { Link } from 'react-router-dom'
import { Icon } from './Icon'
import { mainNav, routes, type NavKey } from '../lib/routes'

type MobileNavProps = {
  open: boolean
  active?: NavKey
  onClose: () => void
}

export function MobileNav({ open, active = 'home', onClose }: MobileNavProps) {
  if (!open) return null

  return (
    <div className="fixed inset-0 z-50 md:hidden" role="presentation">
      <button
        type="button"
        className="absolute inset-0 bg-light-on-surface/40"
        aria-label="بستن منو"
        onClick={onClose}
      />

      <aside
        role="dialog"
        aria-modal="true"
        aria-label="منوی اصلی موبایل"
        className="absolute inset-y-0 right-0 z-50 w-[312px] max-w-[85vw] bg-light-surface-container-lowest border-l border-light-outline-variant shadow-[-12px_0_36px_rgba(17,17,17,0.16)] flex flex-col justify-between"
      >
        <div className="flex flex-col">
          <div className="px-gutter-md h-16 border-b border-light-outline-variant flex items-center justify-between">
            <Link to={routes.home} className="flex items-center gap-gutter-sm min-h-[44px]" onClick={onClose}>
              <span className="w-2.5 h-2.5 rounded-full bg-light-primary inline-block" aria-hidden="true" />
              <span className="font-headline text-headline-sm text-light-on-surface">مجله نمونه</span>
            </Link>

            <button
              type="button"
              aria-label="بستن منو"
              onClick={onClose}
              className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-low text-light-on-surface hover:text-light-primary transition-colors duration-state-change"
            >
              <Icon name="close" className="text-[20px]" />
            </button>
          </div>

          <nav aria-label="لینک‌های ناوبری" className="p-gutter-md flex flex-col gap-gutter-xs">
            {mainNav.map((item) => {
              const isActive = active === item.key
              return (
                <Link
                  key={item.key}
                  to={item.to}
                  onClick={onClose}
                  className={
                    isActive
                      ? 'min-h-[48px] px-gutter-md rounded-md bg-light-primary-container text-light-on-primary-container flex items-center justify-between font-label text-label-lg'
                      : 'min-h-[48px] px-gutter-md rounded-md text-light-on-surface hover:bg-light-surface-container-low flex items-center justify-between font-label text-label-lg transition-colors duration-state-change'
                  }
                >
                  <span className="flex items-center gap-gutter-md">
                    <Icon
                      name={item.icon}
                      className={`text-[20px] ${isActive ? '' : 'text-light-on-surface-variant'}`}
                    />
                    <span>{item.label}</span>
                  </span>
                  <Icon
                    name="chevron_left"
                    className={`text-[18px] ${isActive ? '' : 'text-light-on-surface-variant'}`}
                  />
                </Link>
              )
            })}
          </nav>

          <div className="px-gutter-md pt-gutter-sm">
            <hr className="border-light-outline-variant" />
          </div>

          <div className="p-gutter-md flex flex-col gap-gutter-xs">
            <a
              href="#about"
              onClick={onClose}
              className="min-h-[44px] px-gutter-md rounded-md text-light-on-surface-variant hover:text-light-on-surface flex items-center font-body text-body-md"
            >
              درباره مجله و تماس
            </a>
            <a
              href="#newsletter"
              onClick={onClose}
              className="min-h-[44px] px-gutter-md rounded-md text-light-on-surface-variant hover:text-light-on-surface flex items-center font-body text-body-md"
            >
              عضویت در خبرنامه
            </a>
          </div>
        </div>

        <div className="p-gutter-md border-t border-light-outline-variant bg-light-surface-container-low flex flex-col gap-gutter-md">
          <Link
            to={routes.search}
            onClick={onClose}
            className="w-full min-h-[44px] inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-2.5 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface font-label text-label-lg"
          >
            <Icon name="search" className="text-[18px] text-light-primary" />
            <span>جستجو در مقالات</span>
          </Link>
          <p className="text-center font-label text-label-md text-light-on-surface-variant">
            © ۱۴۰۵ مجله نمونه — نشر دیجیتال
          </p>
        </div>
      </aside>
    </div>
  )
}
