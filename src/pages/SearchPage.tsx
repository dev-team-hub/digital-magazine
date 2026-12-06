import { useState } from 'react'
import type { FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Icon } from '../components/Icon'
import { asset } from '../lib/assets'

const RECENT = ['هوش مصنوعی', 'معماری معاصر', 'شماره ۱۲', 'انرژی خورشیدی'] as const

const SUGGESTIONS = [
  {
    to: '/search/results?q=%D9%87%D9%88%D8%B4+%D9%85%D8%B5%D9%86%D9%88%D8%B9%DB%8C',
    title: (
      <>
        انقلاب پردازنده‌های نوری در محاسبات <span className="text-light-primary">هوش مصنوعی</span> نسل آینده
      </>
    ),
    meta: 'فناوری • امیرحسین نادری',
    img: asset('images/editorial/chip-optical-prism.jpg'),
    alt: 'تراشه پردازنده نوری',
  },
  {
    to: '/articles',
    title: 'دیجیتالی‌سازی نسخه‌های خطی و میراث مکتوب',
    meta: 'فرهنگ • مهسا رضایی',
    img: asset('images/editorial/manuscripts-pottery.jpg'),
    alt: 'نسخه‌های خطی',
  },
  {
    to: '/categories/technology',
    title: 'آینده انرژی‌های تجدیدپذیر در شهرهای ایران',
    meta: 'علم • دسته‌بندی فناوری',
    img: asset('images/editorial/observatory-dome.jpg'),
    alt: 'رصدخانه',
  },
  {
    to: '/issues/12',
    title: 'شماره ۱۲: انسان معاصر، هوش مصنوعی و معماری پایدار',
    meta: 'شماره‌های مجله',
    img: asset('images/covers/cover-issue-12.jpg'),
    alt: 'جلد شماره ۱۲',
  },
] as const

export function SearchPage() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('هوش مصنوعی')

  const goToResults = (q: string) => {
    const trimmed = q.trim() || 'هوش مصنوعی'
    navigate(`/search/results?q=${encodeURIComponent(trimmed)}`)
  }

  const onSubmit = (e: FormEvent) => {
    e.preventDefault()
    goToResults(query)
  }

  return (
    <main className="flex-1 relative">
      <div
        aria-hidden="true"
        className="w-full max-w-[1200px] mx-auto px-page-margin py-12 grid grid-cols-12 gap-gutter-lg opacity-30 pointer-events-none select-none"
      >
        <div className="col-span-8 bg-light-surface-container-lowest rounded-md border border-light-outline-variant h-96" />
        <div className="col-span-4 flex flex-col gap-gutter-md">
          <div className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant h-28" />
          <div className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant h-28" />
          <div className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant h-28" />
        </div>
      </div>

      <div
        role="dialog"
        aria-modal="true"
        aria-label="جستجوی سریع در مجله"
        className="fixed inset-0 bg-light-on-surface/40 z-40 flex items-start justify-center pt-16 px-page-margin"
      >
        <div className="w-full max-w-[720px] bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_24px_60px_rgba(17,17,17,0.18)] overflow-hidden flex flex-col">
          <form
            onSubmit={onSubmit}
            className="p-gutter-lg border-b border-light-outline-variant flex items-center gap-gutter-md"
          >
            <Icon name="search" className="text-[22px] text-light-primary shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="جستجو در عنوان مقالات، نویسندگان یا موضوعات..."
              aria-label="عبارت جستجو"
              className="w-full border-0 bg-transparent p-0 font-headline text-title-md text-light-on-surface placeholder:text-light-on-surface-variant focus:ring-0 focus:outline-none"
            />
            <Link
              to="/"
              aria-label="بستن پنجره جستجو"
              className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-low text-light-on-surface-variant hover:text-light-on-surface hover:bg-light-surface-container transition-colors duration-state-change shrink-0"
            >
              <Icon name="close" className="text-[18px]" />
            </Link>
          </form>

          <div className="px-gutter-lg py-gutter-md border-b border-light-outline-variant bg-light-surface-container-low flex flex-wrap items-center gap-gutter-sm">
            <span className="font-label text-label-md text-light-on-surface-variant ml-1">جستجوهای اخیر:</span>
            {RECENT.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => goToResults(item)}
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors duration-state-change font-label text-label-md"
              >
                <Icon name="history" className="text-[14px] text-light-on-surface-variant" />
                <span>{item}</span>
              </button>
            ))}
          </div>

          <div className="p-gutter-md flex flex-col gap-gutter-xs">
            <div className="px-gutter-sm py-1 flex items-center justify-between">
              <span className="font-label text-label-md text-light-on-surface-variant">پیشنهادهای زنده</span>
              <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">۴ مورد از ۱۲</span>
            </div>

            {SUGGESTIONS.map((item) => (
              <Link
                key={item.alt}
                to={item.to}
                className="group flex items-center justify-between gap-gutter-md p-gutter-sm rounded-sm hover:bg-light-surface-container-low transition-colors duration-state-change"
              >
                <div className="flex items-center gap-gutter-md min-w-0">
                  <img
                    src={item.img}
                    alt={item.alt}
                    className="w-14 h-11 rounded-sm object-cover shrink-0 bg-light-surface-container"
                  />
                  <div className="flex flex-col gap-0.5 min-w-0">
                    <h3 className="font-headline text-label-lg text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change truncate">
                      {item.title}
                    </h3>
                    <span className="font-label text-label-md text-light-on-surface-variant">{item.meta}</span>
                  </div>
                </div>
                <Icon
                  name="arrow_back"
                  className="text-[18px] text-light-on-surface-variant group-hover:text-light-primary shrink-0"
                />
              </Link>
            ))}
          </div>

          <div className="px-gutter-lg py-gutter-md border-t border-light-outline-variant bg-light-surface flex items-center justify-between">
            <span className="font-body text-body-md text-light-on-surface-variant">Enter برای مشاهده همه نتایج</span>
            <button
              type="button"
              onClick={() => goToResults(query)}
              className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary hover:opacity-80 transition-opacity duration-state-change"
            >
              <span>مشاهده همه نتایج</span>
              <Icon name="arrow_back" className="text-[18px]" />
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}
