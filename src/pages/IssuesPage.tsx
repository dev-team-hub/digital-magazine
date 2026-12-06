import { Link } from 'react-router-dom'
import { asset } from '../lib/assets'

export function IssuesPage() {
  return (
    <main className="flex-1">


      {/* Page Header, Breadcrumb & Year Filter Chips */}
      <section className="max-w-[1200px] mx-auto px-page-margin pt-10 pb-gutter-xl">
        <nav aria-label="مسیر صفحه" className="flex items-center gap-gutter-xs font-label text-label-md text-light-on-surface-variant mb-gutter-md">
          <Link to="/" className="hover:text-light-primary transition-colors duration-state-change">خانه</Link>
          <span aria-hidden="true">/</span>
          <span className="text-light-on-surface">شماره‌های مجله</span>
        </nav>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg pb-gutter-lg border-b border-light-outline-variant">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface">
              شماره‌های مجله
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              آرشیو فصلنامه‌ها و ویژه‌نامه‌های منتشرشده مجله نمونه؛ قابل مطالعه به‌صورت آنلاین یا دریافت نسخه کامل PDF.
            </p>
          </div>

          {/* Filter by Year Chips */}
          <div className="flex flex-wrap items-center gap-gutter-sm shrink-0" role="group" aria-label="فیلتر بر اساس سال">
            <button aria-pressed="true" type="button" className="inline-flex items-center px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md transition-opacity duration-state-change">
              <span>همه</span>
            </button>

            <button aria-pressed="false" type="button" className="inline-flex items-center px-4 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors duration-state-change font-label text-label-md tabular-nums">
              <span>۱۴۰۵</span>
            </button>

            <button aria-pressed="false" type="button" className="inline-flex items-center px-4 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors duration-state-change font-label text-label-md tabular-nums">
              <span>۱۴۰۴</span>
            </button>

            <button aria-pressed="false" type="button" className="inline-flex items-center px-4 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors duration-state-change font-label text-label-md tabular-nums">
              <span>۱۴۰۳</span>
            </button>
          </div>
        </div>
      </section>

      {/* 4-Column Grid of Issue Cards */}
      <section aria-label="فهرست شماره‌های مجله" className="max-w-[1200px] mx-auto px-page-margin pb-section">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-gutter-lg gap-y-12 items-stretch">

          {/* Issue 12 */}
          <article className="group flex flex-col justify-between gap-gutter-md">
            <Link to="/issues/12" className="block">
              <div className="aspect-[3/4] w-full rounded-md overflow-hidden bg-light-surface-container-lowest border border-light-outline-variant shadow-[10px_14px_28px_rgba(17,17,17,0.14),-2px_0_6px_rgba(17,17,17,0.06)] group-hover:-translate-y-1.5 transition-transform duration-surface-enter">
                <img src={asset('images/covers/cover-issue-12.jpg')} alt="جلد شماره ۱۲ مجله نمونه" className="w-full h-full object-cover" />
              </div>
              <div className="mt-gutter-md flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="inline-flex px-2.5 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md tabular-nums">شماره ۱۲</span>
                  <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">آذر ۱۴۰۵</span>
                </div>
                <h2 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change text-balance">
                  انسان معاصر، هوش مصنوعی و معماری پایدار
                </h2>
              </div>
            </Link>
            <div className="pt-gutter-xs border-t border-light-outline-variant flex items-center justify-between">
              <Link to="/issues/12" className="inline-flex items-center gap-1.5 font-label text-label-md text-light-primary hover:opacity-80 transition-opacity duration-state-change">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">download</span>
                <span>دانلود PDF</span>
              </Link>
            </div>
          </article>

          {/* Issue 11 */}
          <article className="group flex flex-col justify-between gap-gutter-md">
            <Link to="/issues" className="block">
              <div className="aspect-[3/4] w-full rounded-md overflow-hidden bg-light-surface-container-lowest border border-light-outline-variant shadow-[10px_14px_28px_rgba(17,17,17,0.14),-2px_0_6px_rgba(17,17,17,0.06)] group-hover:-translate-y-1.5 transition-transform duration-surface-enter">
                <img src={asset('images/covers/cover-issue-11.jpg')} alt="جلد شماره ۱۱ مجله نمونه" className="w-full h-full object-cover" />
              </div>
              <div className="mt-gutter-md flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="inline-flex px-2.5 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md tabular-nums">شماره ۱۱</span>
                  <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">مهر ۱۴۰۵</span>
                </div>
                <h2 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change text-balance">
                  آینده نشر دیجیتال و بازگشت به خواندن عمیق
                </h2>
              </div>
            </Link>
            <div className="pt-gutter-xs border-t border-light-outline-variant flex items-center justify-between">
              <Link to="/issues" className="inline-flex items-center gap-1.5 font-label text-label-md text-light-primary hover:opacity-80 transition-opacity duration-state-change">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">download</span>
                <span>دانلود PDF</span>
              </Link>
            </div>
          </article>

          {/* Issue 10 */}
          <article className="group flex flex-col justify-between gap-gutter-md">
            <Link to="/issues" className="block">
              <div className="aspect-[3/4] w-full rounded-md overflow-hidden bg-light-surface-container-lowest border border-light-outline-variant shadow-[10px_14px_28px_rgba(17,17,17,0.14),-2px_0_6px_rgba(17,17,17,0.06)] group-hover:-translate-y-1.5 transition-transform duration-surface-enter">
                <img src={asset('images/covers/cover-issue-10.jpg')} alt="جلد شماره ۱۰ مجله نمونه" className="w-full h-full object-cover" />
              </div>
              <div className="mt-gutter-md flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="inline-flex px-2.5 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md tabular-nums">شماره ۱۰</span>
                  <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">تیر ۱۴۰۵</span>
                </div>
                <h2 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change text-balance">
                  شهرهای پیاده‌محور و بازآفرینی فضاهای عمومی
                </h2>
              </div>
            </Link>
            <div className="pt-gutter-xs border-t border-light-outline-variant flex items-center justify-between">
              <Link to="/issues" className="inline-flex items-center gap-1.5 font-label text-label-md text-light-primary hover:opacity-80 transition-opacity duration-state-change">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">download</span>
                <span>دانلود PDF</span>
              </Link>
            </div>
          </article>

          {/* Issue 9 */}
          <article className="group flex flex-col justify-between gap-gutter-md">
            <Link to="/issues" className="block">
              <div className="aspect-[3/4] w-full rounded-md overflow-hidden bg-light-surface-container-lowest border border-light-outline-variant shadow-[10px_14px_28px_rgba(17,17,17,0.14),-2px_0_6px_rgba(17,17,17,0.06)] group-hover:-translate-y-1.5 transition-transform duration-surface-enter">
                <img src={asset('images/covers/cover-issue-09.jpg')} alt="جلد شماره ۹ مجله نمونه" className="w-full h-full object-cover" />
              </div>
              <div className="mt-gutter-md flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="inline-flex px-2.5 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md tabular-nums">شماره ۹</span>
                  <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">فروردین ۱۴۰۵</span>
                </div>
                <h2 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change text-balance">
                  زیست‌فناوری، اقلیم و انرژی‌های پاک در قرن جدید
                </h2>
              </div>
            </Link>
            <div className="pt-gutter-xs border-t border-light-outline-variant flex items-center justify-between">
              <Link to="/issues" className="inline-flex items-center gap-1.5 font-label text-label-md text-light-primary hover:opacity-80 transition-opacity duration-state-change">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">download</span>
                <span>دانلود PDF</span>
              </Link>
            </div>
          </article>

          {/* Issue 8 */}
          <article className="group flex flex-col justify-between gap-gutter-md">
            <Link to="/issues" className="block">
              <div className="aspect-[3/4] w-full rounded-md overflow-hidden bg-light-surface-container-lowest border border-light-outline-variant shadow-[10px_14px_28px_rgba(17,17,17,0.14),-2px_0_6px_rgba(17,17,17,0.06)] group-hover:-translate-y-1.5 transition-transform duration-surface-enter">
                <img src={asset('images/covers/cover-issue-08.jpg')} alt="جلد شماره ۸ مجله نمونه" className="w-full h-full object-cover" />
              </div>
              <div className="mt-gutter-md flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="inline-flex px-2.5 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md tabular-nums">شماره ۸</span>
                  <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">دی ۱۴۰۴</span>
                </div>
                <h2 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change text-balance">
                  نظم الگوریتمی و اخلاق داده‌ها در عصر هوش مصنوعی
                </h2>
              </div>
            </Link>
            <div className="pt-gutter-xs border-t border-light-outline-variant flex items-center justify-between">
              <Link to="/issues" className="inline-flex items-center gap-1.5 font-label text-label-md text-light-primary hover:opacity-80 transition-opacity duration-state-change">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">download</span>
                <span>دانلود PDF</span>
              </Link>
            </div>
          </article>

          {/* Issue 7 */}
          <article className="group flex flex-col justify-between gap-gutter-md">
            <Link to="/issues" className="block">
              <div className="aspect-[3/4] w-full rounded-md overflow-hidden bg-light-surface-container-lowest border border-light-outline-variant shadow-[10px_14px_28px_rgba(17,17,17,0.14),-2px_0_6px_rgba(17,17,17,0.06)] group-hover:-translate-y-1.5 transition-transform duration-surface-enter">
                <img src={asset('images/covers/cover-issue-07.jpg')} alt="جلد شماره ۷ مجله نمونه" className="w-full h-full object-cover" />
              </div>
              <div className="mt-gutter-md flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="inline-flex px-2.5 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md tabular-nums">شماره ۷</span>
                  <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">مهر ۱۴۰۴</span>
                </div>
                <h2 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change text-balance">
                  سفر به کویر؛ بوم‌گردی و معماری هم‌ساز با اقلیم
                </h2>
              </div>
            </Link>
            <div className="pt-gutter-xs border-t border-light-outline-variant flex items-center justify-between">
              <Link to="/issues" className="inline-flex items-center gap-1.5 font-label text-label-md text-light-primary hover:opacity-80 transition-opacity duration-state-change">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">download</span>
                <span>دانلود PDF</span>
              </Link>
            </div>
          </article>

          {/* Issue 6 */}
          <article className="group flex flex-col justify-between gap-gutter-md">
            <Link to="/issues" className="block">
              <div className="aspect-[3/4] w-full rounded-md overflow-hidden bg-light-surface-container-lowest border border-light-outline-variant shadow-[10px_14px_28px_rgba(17,17,17,0.14),-2px_0_6px_rgba(17,17,17,0.06)] group-hover:-translate-y-1.5 transition-transform duration-surface-enter">
                <img src={asset('images/covers/cover-issue-06.jpg')} alt="جلد شماره ۶ مجله نمونه" className="w-full h-full object-cover" />
              </div>
              <div className="mt-gutter-md flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="inline-flex px-2.5 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md tabular-nums">شماره ۶</span>
                  <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">تیر ۱۴۰۴</span>
                </div>
                <h2 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change text-balance">
                  آکوستیک شهری، سکوت و سلامت روان در کلان‌شهرها
                </h2>
              </div>
            </Link>
            <div className="pt-gutter-xs border-t border-light-outline-variant flex items-center justify-between">
              <Link to="/issues" className="inline-flex items-center gap-1.5 font-label text-label-md text-light-primary hover:opacity-80 transition-opacity duration-state-change">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">download</span>
                <span>دانلود PDF</span>
              </Link>
            </div>
          </article>

          {/* Issue 5 */}
          <article className="group flex flex-col justify-between gap-gutter-md">
            <Link to="/issues" className="block">
              <div className="aspect-[3/4] w-full rounded-md overflow-hidden bg-light-surface-container-lowest border border-light-outline-variant shadow-[10px_14px_28px_rgba(17,17,17,0.14),-2px_0_6px_rgba(17,17,17,0.06)] group-hover:-translate-y-1.5 transition-transform duration-surface-enter">
                <img src={asset('images/covers/cover-issue-05.jpg')} alt="جلد شماره ۵ مجله نمونه" className="w-full h-full object-cover" />
              </div>
              <div className="mt-gutter-md flex flex-col gap-gutter-xs">
                <div className="flex items-center justify-between gap-gutter-sm">
                  <span className="inline-flex px-2.5 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md tabular-nums">شماره ۵</span>
                  <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">اسفند ۱۴۰۳</span>
                </div>
                <h2 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change text-balance">
                  صنایع دستی، طراحی معاصر و اقتصاد خلاق
                </h2>
              </div>
            </Link>
            <div className="pt-gutter-xs border-t border-light-outline-variant flex items-center justify-between">
              <Link to="/issues" className="inline-flex items-center gap-1.5 font-label text-label-md text-light-primary hover:opacity-80 transition-opacity duration-state-change">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">download</span>
                <span>دانلود PDF</span>
              </Link>
            </div>
          </article>

        </div>

        {/* Pagination (RTL mirrored arrows + Persian digits) */}
        <nav aria-label="صفحه‌بندی شماره‌های مجله" className="mt-12 pt-gutter-xl border-t border-light-outline-variant flex items-center justify-center gap-gutter-sm tabular-nums">
          <button type="button" disabled={true} aria-label="صفحه قبلی" className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-light-outline-variant bg-light-surface-container-low text-light-on-surface-variant opacity-50 cursor-not-allowed">
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">chevron_right</span>
          </button>

          <a href="#page-1" aria-current="page" className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg">۱</a>
          <a href="#page-2" className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors duration-state-change font-label text-label-lg">۲</a>

          <a href="#page-2" aria-label="صفحه بعدی" className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors duration-state-change">
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">chevron_left</span>
          </a>
        </nav>
      </section>

    
    </main>
  )
}
