import { Link } from 'react-router-dom'
import { asset } from '../lib/assets'

export function NotFoundPage() {
  return (
    <main className="flex-1">


      {/* 404 Hero Section */}
      <section className="max-w-[760px] mx-auto px-page-margin py-16 text-center flex flex-col items-center gap-gutter-lg">
        {/* Large Decorative Vector "۴۰۴" */}
        <svg className="w-48 h-24 text-light-primary" viewBox="0 0 240 100" fill="none" aria-hidden="true">
          <text x="120" y="78" text-anchor="middle" fill="currentColor" font-family="Vazirmatn, sans-serif" font-size="84" fontWeight="800" letter-spacing="4">۴۰۴</text>
        </svg>

        <div className="flex flex-col gap-gutter-sm">
          <h1 className="font-headline text-headline-lg text-light-on-surface text-balance">
            صفحه‌ای که دنبالش بودید پیدا نشد
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-lg mx-auto text-pretty">
            ممکن است نشانی صفحه تغییر کرده باشد یا این مقاله به بخش دیگری از آرشیو منتقل شده باشد. می‌توانید عبارت مورد نظرتان را جستجو کنید.
          </p>
        </div>

        {/* Search Input + Back to Home Button */}
        <div className="w-full max-w-md flex flex-col items-center gap-gutter-md pt-gutter-sm">
          <form onSubmit={(e) => e.preventDefault()} className="w-full relative flex items-center">
            <label htmlFor="search-404" className="sr-only font-label text-label-md">جستجو در مجله</label>
            <span className="material-symbols-outlined text-[20px] text-light-on-surface-variant absolute right-3.5 pointer-events-none" aria-hidden="true">search</span>
            <input id="search-404" type="search" placeholder="جستجو در مقالات و شماره‌ها..." className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest pr-10 pl-gutter-md py-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary" />
          </form>

          <Link to="/" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change">
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">home</span>
            <span>بازگشت به صفحه اصلی</span>
          </Link>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-[1200px] mx-auto px-page-margin">
        <hr className="border-light-outline-variant" />
      </div>

      {/* 3 Suggested Articles */}
      <section aria-labelledby="suggested-articles-heading" className="max-w-[1200px] mx-auto px-page-margin py-section">
        <div className="flex items-center justify-between gap-gutter-md mb-gutter-xl">
          <h2 id="suggested-articles-heading" className="font-headline text-headline-md text-light-on-surface">
            مقالات پیشنهادی
          </h2>
          <Link to="/articles" className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary hover:opacity-80 transition-opacity duration-state-change">
            <span>مشاهده همه مقالات</span>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_back</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter-lg items-stretch">
          {/* Suggested 1 */}
          <Link to="/search/results?q=%D9%87%D9%88%D8%B4+%D9%85%D8%B5%D9%86%D9%88%D8%B9%DB%8C" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change overflow-hidden flex flex-col h-full">
            <div className="aspect-[16/9] w-full overflow-hidden bg-light-surface-container">
              <img src={asset('images/editorial/hero-architecture-travertine.jpg')} alt="نمای معماری مدرن با سنگ تراورتن" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter" />
            </div>
            <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
              <div className="flex flex-col gap-gutter-sm">
                <span className="inline-flex self-start px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">فرهنگ و معماری</span>
                <h3 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change text-balance">
                  بازخوانی فضای شهری تهران؛ از معماری آجری تا موزه‌های معاصر
                </h3>
              </div>
              <div className="flex items-center justify-between text-light-on-surface-variant font-label text-label-md pt-gutter-sm border-t border-light-outline-variant tabular-nums">
                <span>مهسا رضایی</span>
                <span>۱۵ آذر ۱۴۰۵</span>
              </div>
            </div>
          </Link>

          {/* Suggested 2 */}
          <Link to="/articles" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change overflow-hidden flex flex-col h-full">
            <div className="aspect-[16/9] w-full overflow-hidden bg-light-surface-container">
              <img src={asset('images/editorial/chip-optical-prism.jpg')} alt="تراشه پردازنده نوری" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter" />
            </div>
            <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
              <div className="flex flex-col gap-gutter-sm">
                <span className="inline-flex self-start px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">فناوری</span>
                <h3 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change text-balance">
                  انقلاب پردازنده‌های نوری در محاسبات هوش مصنوعی نسل آینده
                </h3>
              </div>
              <div className="flex items-center justify-between text-light-on-surface-variant font-label text-label-md pt-gutter-sm border-t border-light-outline-variant tabular-nums">
                <span>امیرحسین نادری</span>
                <span>۱۴ آذر ۱۴۰۵</span>
              </div>
            </div>
          </Link>

          {/* Suggested 3 */}
          <Link to="/categories/technology" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change overflow-hidden flex flex-col h-full">
            <div className="aspect-[16/9] w-full overflow-hidden bg-light-surface-container">
              <img src={asset('images/editorial/yazd-badgirs-sunset.jpg')} alt="بادگیرهای یزد در غروب" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter" />
            </div>
            <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
              <div className="flex flex-col gap-gutter-sm">
                <span className="inline-flex self-start px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">سفر</span>
                <h3 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change text-balance">
                  سفرنامه یزد؛ درس‌هایی از معماری کویر برای گرمایش جهانی
                </h3>
              </div>
              <div className="flex items-center justify-between text-light-on-surface-variant font-label text-label-md pt-gutter-sm border-t border-light-outline-variant tabular-nums">
                <span>نگار شریفی</span>
                <span>۶ آذر ۱۴۰۵</span>
              </div>
            </div>
          </Link>
        </div>
      </section>

    
    </main>
  )
}
