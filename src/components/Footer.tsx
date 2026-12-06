import { Link } from 'react-router-dom'
import { routes } from '../lib/routes'

export function Footer() {
  return (
    <footer className="border-t border-light-outline-variant bg-light-surface-container-low">
      <div className="max-w-[1200px] mx-auto px-page-margin py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-xl pb-10 border-b border-light-outline-variant">
          <div className="flex flex-col gap-gutter-sm">
            <div className="flex items-center gap-gutter-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-light-primary inline-block" aria-hidden="true" />
              <span className="font-headline text-headline-sm text-light-on-surface">مجله نمونه</span>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              نشریه مستقل دیجیتال با تمرکز بر روزنامه‌نگاری تحلیلی در حوزه‌های فناوری، فرهنگ معاصر، علم و اقتصاد خلاق.
            </p>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-title-md text-light-on-surface">دسترسی سریع</h3>
            <ul className="flex flex-col gap-gutter-xs font-body text-body-md text-light-on-surface-variant">
              <li>
                <Link to={routes.home} className="hover:text-light-primary transition-colors duration-state-change">
                  صفحه اصلی
                </Link>
              </li>
              <li>
                <Link to={routes.articles} className="hover:text-light-primary transition-colors duration-state-change">
                  آرشیو مقالات
                </Link>
              </li>
              <li>
                <Link to={routes.issues} className="hover:text-light-primary transition-colors duration-state-change">
                  شماره‌های مجله
                </Link>
              </li>
              <li>
                <Link to={routes.authors} className="hover:text-light-primary transition-colors duration-state-change">
                  هیئت تحریریه
                </Link>
              </li>
              <li>
                <a href="#about" className="hover:text-light-primary transition-colors duration-state-change">
                  درباره ما و تماس
                </a>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-title-md text-light-on-surface">دسته‌بندی‌ها</h3>
            <ul className="grid grid-cols-2 gap-x-gutter-md gap-y-gutter-xs font-body text-body-md text-light-on-surface-variant">
              <li>
                <Link to={routes.categoryTechnology} className="hover:text-light-primary transition-colors duration-state-change">
                  فناوری
                </Link>
              </li>
              <li>
                <Link to={routes.categories} className="hover:text-light-primary transition-colors duration-state-change">
                  فرهنگ
                </Link>
              </li>
              <li>
                <Link to={routes.categories} className="hover:text-light-primary transition-colors duration-state-change">
                  اقتصاد
                </Link>
              </li>
              <li>
                <Link to={routes.categories} className="hover:text-light-primary transition-colors duration-state-change">
                  سلامت
                </Link>
              </li>
              <li>
                <Link to={routes.categories} className="hover:text-light-primary transition-colors duration-state-change">
                  هنر
                </Link>
              </li>
              <li>
                <Link to={routes.categories} className="hover:text-light-primary transition-colors duration-state-change">
                  سفر
                </Link>
              </li>
              <li>
                <Link to={routes.categories} className="hover:text-light-primary transition-colors duration-state-change">
                  علم
                </Link>
              </li>
              <li>
                <Link to={routes.categories} className="hover:text-light-primary transition-colors duration-state-change">
                  سبک زندگی
                </Link>
              </li>
            </ul>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <h3 className="font-headline text-title-md text-light-on-surface">شبکه‌های اجتماعی</h3>
            <ul className="flex flex-col gap-gutter-xs font-body text-body-md text-light-on-surface-variant">
              <li>
                <a href="#telegram" className="hover:text-light-primary transition-colors duration-state-change">
                  تلگرام مجله نمونه
                </a>
              </li>
              <li>
                <a href="#instagram" className="hover:text-light-primary transition-colors duration-state-change">
                  اینستاگرام
                </a>
              </li>
              <li>
                <a href="#linkedin" className="hover:text-light-primary transition-colors duration-state-change">
                  لینکدین
                </a>
              </li>
              <li>
                <a href="#rss" className="hover:text-light-primary transition-colors duration-state-change">
                  خوراک RSS
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-gutter-sm text-light-on-surface-variant font-label text-label-md">
          <p>© ۱۴۰۵ مجله نمونه. تمامی حقوق برای این نشریه محفوظ است.</p>
          <p>طراحی و انتشار در تهران</p>
        </div>
      </div>
    </footer>
  )
}
