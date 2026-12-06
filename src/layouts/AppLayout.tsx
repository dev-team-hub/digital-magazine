import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { Footer } from '../components/Footer'
import { Header } from '../components/Header'
import { MobileNav } from '../components/MobileNav'
import type { NavKey } from '../lib/routes'

function resolveActive(pathname: string): NavKey | undefined {
  if (pathname === '/') return 'home'
  if (pathname.startsWith('/articles')) return 'articles'
  if (pathname.startsWith('/categories')) return 'categories'
  if (pathname.startsWith('/authors')) return 'authors'
  if (pathname.startsWith('/issues')) return 'issues'
  return undefined
}

export function AppLayout() {
  const [menuOpen, setMenuOpen] = useState(false)
  const location = useLocation()
  const active = resolveActive(location.pathname)
  const hideFooter = location.pathname.includes('/read')

  return (
    <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface font-body antialiased">
      <Header active={active} onOpenMenu={() => setMenuOpen(true)} />
      <MobileNav open={menuOpen} active={active} onClose={() => setMenuOpen(false)} />
      <div className="flex-1 flex flex-col">
        <Outlet />
      </div>
      {!hideFooter && <Footer />}
    </div>
  )
}
