import { Link, useLocation } from 'react-router-dom'
import { Icon } from './Icon'
import { mainNav, routes, type NavKey } from '../lib/routes'

type HeaderProps = {
  active?: NavKey
  onOpenMenu?: () => void
}

function resolveActive(pathname: string): NavKey | undefined {
  if (pathname === '/') return 'home'
  if (pathname.startsWith('/articles')) return 'articles'
  if (pathname.startsWith('/categories')) return 'categories'
  if (pathname.startsWith('/authors')) return 'authors'
  if (pathname.startsWith('/issues')) return 'issues'
  return undefined
}

export function Header({ active, onOpenMenu }: HeaderProps) {
  const location = useLocation()
  const current = active ?? resolveActive(location.pathname)

  return (
    <header className="border-b border-light-outline-variant bg-light-surface sticky top-0 z-30">
      <div className="max-w-[1200px] mx-auto px-page-margin h-16 md:h-20 flex items-center justify-between gap-gutter-sm md:gap-gutter-lg">
        <Link to={routes.home} className="flex items-center gap-gutter-sm shrink-0 group">
          <span className="w-2.5 h-2.5 rounded-full bg-light-primary inline-block" aria-hidden="true" />
          <span className="font-headline text-headline-sm md:text-headline-md text-light-on-surface tracking-tight">
            مجله نمونه
          </span>
        </Link>

        <nav aria-label="منوی اصلی" className="hidden md:flex items-center gap-gutter-xl">
          {mainNav.map((item) => {
            const isActive = current === item.key
            return (
              <Link
                key={item.key}
                to={item.to}
                className={
                  isActive
                    ? 'font-label text-label-lg text-light-primary border-b-2 border-light-primary py-1'
                    : 'font-label text-label-lg text-light-on-surface-variant hover:text-light-on-surface transition-colors duration-state-change py-1'
                }
              >
                {item.label}
              </Link>
            )
          })}
        </nav>

        <div className="flex items-center gap-gutter-sm shrink-0">
          <Link
            to={routes.search}
            aria-label="جستجو در مقالات"
            className="inline-flex items-center justify-center w-10 h-10 md:w-10 md:h-10 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:border-light-primary hover:text-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change"
          >
            <Icon name="search" className="text-[20px]" />
          </Link>
          <button
            type="button"
            aria-label="باز کردن منو"
            onClick={onOpenMenu}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors duration-state-change"
          >
            <Icon name="menu" className="text-[22px]" />
          </button>
        </div>
      </div>
    </header>
  )
}
