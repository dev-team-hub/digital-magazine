import { Link } from 'react-router-dom'
import { asset } from '../lib/assets'

export function IssueDetailPage() {
  return (
    <main className="flex-1">


      {/* Breadcrumb & Top Issue Showcase */}
      <section className="max-w-[1200px] mx-auto px-page-margin pt-10 pb-section">
        <nav aria-label="مسیر صفحه" className="flex items-center gap-gutter-xs font-label text-label-md text-light-on-surface-variant mb-gutter-xl">
          <Link to="/" className="hover:text-light-primary transition-colors duration-state-change">خانه</Link>
          <span aria-hidden="true">/</span>
          <Link to="/issues" className="hover:text-light-primary transition-colors duration-state-change">شماره‌های مجله</Link>
          <span aria-hidden="true">/</span>
          <span className="text-light-on-surface">شماره ۱۲</span>
        </nav>

        <div className="bg-light-surface-container-low rounded-md border border-light-outline-variant p-gutter-xl md:p-12 grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-center">
          {/* Right in RTL: Large Magazine Cover (3:4) with realistic shadow */}
          <div className="md:col-span-5 flex justify-center">
            <div className="w-72 sm:w-80 aspect-[3/4] rounded-md overflow-hidden bg-light-surface-container-lowest border border-light-outline-variant shadow-[16px_22px_40px_rgba(17,17,17,0.18),-4px_0_10px_rgba(17,17,17,0.06)]">
              <img src={asset('images/covers/cover-issue-12.jpg')} alt="جلد شماره ۱۲ مجله نمونه" className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Left in RTL: Issue Details, File Info & Actions */}
          <div className="md:col-span-7 flex flex-col items-start gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <span className="inline-flex px-3.5 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md tabular-nums">شماره ۱۲</span>
              <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">آذر ۱۴۰۵</span>
            </div>

            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
              انسان معاصر، هوش مصنوعی و معماری پایدار
            </h1>

            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              در دوازدهمین شماره مجله نمونه، پرونده‌ای جامع درباره نسبت انسان امروز با فناوری‌های نوظهور، بازگشت به مصالح بومی در معماری شهری تهران، و آینده پژوهش‌های علمی و نشر دیجیتال گشوده‌ایم. این ویژه‌نامه شامل ۸ مقاله تحلیلی و گفت‌وگوی اختصاصی با پژوهشگران و معماران است.
            </p>

            {/* File Info */}
            <div className="inline-flex items-center gap-gutter-sm px-4 py-2 rounded-md bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant font-label text-label-md tabular-nums">
              <span className="material-symbols-outlined text-[18px] text-light-primary" aria-hidden="true">description</span>
              <span>فایل PDF • ۱۸ مگابایت • ۸۴ صفحه</span>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-gutter-md pt-gutter-sm">
              {/* COMPONENT: button-with-icon */}
              <Link to="/issues/12/read" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-opacity duration-state-change ease-state-change">
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">menu_book</span>
            <span>مطالعه آنلاین</span>
          </Link>

              {/* COMPONENT: button-secondary */}
              <button type="button" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant font-label text-label-lg hover:border-light-primary hover:text-light-primary focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-colors duration-state-change ease-state-change">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">download</span>
                <span>دانلود PDF</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-[1200px] mx-auto px-page-margin">
        <hr className="border-light-outline-variant" />
      </div>

      {/* Articles in This Issue (Clean Numbered List / Table) */}
      <section aria-labelledby="issue-articles-heading" className="max-w-[1200px] mx-auto px-page-margin py-section">
        <div className="flex items-center justify-between gap-gutter-md mb-gutter-xl">
          <h2 id="issue-articles-heading" className="font-headline text-headline-lg text-light-on-surface">
            مقالات این شماره
          </h2>
          <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">۸ مقاله • ۸۴ صفحه</span>
        </div>

        <div className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] divide-y divide-light-outline-variant overflow-hidden">

          {/* Row 1 */}
          <Link to="/articles/tehran-urban-space" className="group flex items-center justify-between gap-gutter-md px-gutter-lg py-gutter-md hover:bg-light-surface-container-low transition-colors duration-state-change">
            <div className="flex items-center gap-gutter-md min-w-0 flex-1">
              <span className="font-headline text-headline-sm text-light-primary w-8 shrink-0 tabular-nums">۰۱</span>
              <img src={asset('images/editorial/hero-architecture-travertine.jpg')} alt="نمای معماری مدرن با سنگ تراورتن" className="w-16 h-12 rounded-sm object-cover shrink-0 bg-light-surface-container" />
              <div className="flex flex-col gap-0.5 min-w-0">
                <h3 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change truncate">
                  بازخوانی فضای شهری تهران؛ از معماری آجری تا موزه‌های معاصر
                </h3>
                <span className="font-body text-body-md text-light-on-surface-variant">مهسا رضایی</span>
              </div>
            </div>
            <div className="flex items-center gap-gutter-lg shrink-0">
              <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">صفحه ۶</span>
              <span className="material-symbols-outlined text-[18px] text-light-on-surface-variant group-hover:text-light-primary transition-colors duration-state-change" aria-hidden="true">arrow_back</span>
            </div>
          </Link>

          {/* Row 2 */}
          <Link to="/articles" className="group flex items-center justify-between gap-gutter-md px-gutter-lg py-gutter-md hover:bg-light-surface-container-low transition-colors duration-state-change">
            <div className="flex items-center gap-gutter-md min-w-0 flex-1">
              <span className="font-headline text-headline-sm text-light-primary w-8 shrink-0 tabular-nums">۰۲</span>
              <img src={asset('images/editorial/chip-optical-prism.jpg')} alt="تراشه پردازنده نوری" className="w-16 h-12 rounded-sm object-cover shrink-0 bg-light-surface-container" />
              <div className="flex flex-col gap-0.5 min-w-0">
                <h3 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change truncate">
                  انقلاب پردازنده‌های نوری در محاسبات هوش مصنوعی نسل آینده
                </h3>
                <span className="font-body text-body-md text-light-on-surface-variant">امیرحسین نادری</span>
              </div>
            </div>
            <div className="flex items-center gap-gutter-lg shrink-0">
              <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">صفحه ۱۸</span>
              <span className="material-symbols-outlined text-[18px] text-light-on-surface-variant group-hover:text-light-primary transition-colors duration-state-change" aria-hidden="true">arrow_back</span>
            </div>
          </Link>

          {/* Row 3 */}
          <Link to="/articles" className="group flex items-center justify-between gap-gutter-md px-gutter-lg py-gutter-md hover:bg-light-surface-container-low transition-colors duration-state-change">
            <div className="flex items-center gap-gutter-md min-w-0 flex-1">
              <span className="font-headline text-headline-sm text-light-primary w-8 shrink-0 tabular-nums">۰۳</span>
              <img src={asset('images/editorial/manuscripts-pottery.jpg')} alt="نسخه‌های خطی و سفال" className="w-16 h-12 rounded-sm object-cover shrink-0 bg-light-surface-container" />
              <div className="flex flex-col gap-0.5 min-w-0">
                <h3 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change truncate">
                  دیجیتالی‌سازی نسخه‌های خطی و حفاظت از میراث مکتوب
                </h3>
                <span className="font-body text-body-md text-light-on-surface-variant">پروین بهرامی</span>
              </div>
            </div>
            <div className="flex items-center gap-gutter-lg shrink-0">
              <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">صفحه ۲۸</span>
              <span className="material-symbols-outlined text-[18px] text-light-on-surface-variant group-hover:text-light-primary transition-colors duration-state-change" aria-hidden="true">arrow_back</span>
            </div>
          </Link>

          {/* Row 4 */}
          <Link to="/articles" className="group flex items-center justify-between gap-gutter-md px-gutter-lg py-gutter-md hover:bg-light-surface-container-low transition-colors duration-state-change">
            <div className="flex items-center gap-gutter-md min-w-0 flex-1">
              <span className="font-headline text-headline-sm text-light-primary w-8 shrink-0 tabular-nums">۰۴</span>
              <img src={asset('images/editorial/observatory-dome.jpg')} alt="گنبد رصدخانه" className="w-16 h-12 rounded-sm object-cover shrink-0 bg-light-surface-container" />
              <div className="flex flex-col gap-0.5 min-w-0">
                <h3 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change truncate">
                  پژوهش‌های تازه رصدخانه ملی در شناخت سیارات فراخورشیدی
                </h3>
                <span className="font-body text-body-md text-light-on-surface-variant">دکتر بهرام فرهادی</span>
              </div>
            </div>
            <div className="flex items-center gap-gutter-lg shrink-0">
              <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">صفحه ۳۸</span>
              <span className="material-symbols-outlined text-[18px] text-light-on-surface-variant group-hover:text-light-primary transition-colors duration-state-change" aria-hidden="true">arrow_back</span>
            </div>
          </Link>

          {/* Row 5 */}
          <Link to="/articles" className="group flex items-center justify-between gap-gutter-md px-gutter-lg py-gutter-md hover:bg-light-surface-container-low transition-colors duration-state-change">
            <div className="flex items-center gap-gutter-md min-w-0 flex-1">
              <span className="font-headline text-headline-sm text-light-primary w-8 shrink-0 tabular-nums">۰۵</span>
              <img src={asset('images/editorial/modern-tram.jpg')} alt="تراموای شهری مدرن" className="w-16 h-12 rounded-sm object-cover shrink-0 bg-light-surface-container" />
              <div className="flex flex-col gap-0.5 min-w-0">
                <h3 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change truncate">
                  حمل‌ونقل هوشمند و آینده تردد پاک در کلان‌شهرها
                </h3>
                <span className="font-body text-body-md text-light-on-surface-variant">پویا رستگار</span>
              </div>
            </div>
            <div className="flex items-center gap-gutter-lg shrink-0">
              <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">صفحه ۴۹</span>
              <span className="material-symbols-outlined text-[18px] text-light-on-surface-variant group-hover:text-light-primary transition-colors duration-state-change" aria-hidden="true">arrow_back</span>
            </div>
          </Link>

          {/* Row 6 */}
          <Link to="/articles" className="group flex items-center justify-between gap-gutter-md px-gutter-lg py-gutter-md hover:bg-light-surface-container-low transition-colors duration-state-change">
            <div className="flex items-center gap-gutter-md min-w-0 flex-1">
              <span className="font-headline text-headline-sm text-light-primary w-8 shrink-0 tabular-nums">۰۶</span>
              <img src={asset('images/editorial/yazd-badgirs-sunset.jpg')} alt="بادگیرهای یزد در غروب" className="w-16 h-12 rounded-sm object-cover shrink-0 bg-light-surface-container" />
              <div className="flex flex-col gap-0.5 min-w-0">
                <h3 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change truncate">
                  سفرنامه یزد؛ درس‌هایی از معماری کویر برای گرمایش جهانی
                </h3>
                <span className="font-body text-body-md text-light-on-surface-variant">نگار شریفی</span>
              </div>
            </div>
            <div className="flex items-center gap-gutter-lg shrink-0">
              <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">صفحه ۵۸</span>
              <span className="material-symbols-outlined text-[18px] text-light-on-surface-variant group-hover:text-light-primary transition-colors duration-state-change" aria-hidden="true">arrow_back</span>
            </div>
          </Link>

          {/* Row 7 */}
          <Link to="/articles" className="group flex items-center justify-between gap-gutter-md px-gutter-lg py-gutter-md hover:bg-light-surface-container-low transition-colors duration-state-change">
            <div className="flex items-center gap-gutter-md min-w-0 flex-1">
              <span className="font-headline text-headline-sm text-light-primary w-8 shrink-0 tabular-nums">۰۷</span>
              <img src={asset('images/editorial/solar-panels-field.jpg')} alt="صفحات خورشیدی" className="w-16 h-12 rounded-sm object-cover shrink-0 bg-light-surface-container" />
              <div className="flex flex-col gap-0.5 min-w-0">
                <h3 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change truncate">
                  سرمایه‌گذاری در انرژی‌های تجدیدپذیر و آینده صنعت برق
                </h3>
                <span className="font-body text-body-md text-light-on-surface-variant">کیوان مقصودی</span>
              </div>
            </div>
            <div className="flex items-center gap-gutter-lg shrink-0">
              <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">صفحه ۶۷</span>
              <span className="material-symbols-outlined text-[18px] text-light-on-surface-variant group-hover:text-light-primary transition-colors duration-state-change" aria-hidden="true">arrow_back</span>
            </div>
          </Link>

          {/* Row 8 */}
          <Link to="/articles" className="group flex items-center justify-between gap-gutter-md px-gutter-lg py-gutter-md hover:bg-light-surface-container-low transition-colors duration-state-change">
            <div className="flex items-center gap-gutter-md min-w-0 flex-1">
              <span className="font-headline text-headline-sm text-light-primary w-8 shrink-0 tabular-nums">۰۸</span>
              <img src={asset('images/editorial/wooden-concert-hall.jpg')} alt="تالار کنسرت با طراحی آکوستیک" className="w-16 h-12 rounded-sm object-cover shrink-0 bg-light-surface-container" />
              <div className="flex flex-col gap-0.5 min-w-0">
                <h3 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change truncate">
                  تأثیر معماری آکوستیک و سکوت شهری بر سلامت روان
                </h3>
                <span className="font-body text-body-md text-light-on-surface-variant">دکتر شیرین تهرانی</span>
              </div>
            </div>
            <div className="flex items-center gap-gutter-lg shrink-0">
              <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">صفحه ۷۶</span>
              <span className="material-symbols-outlined text-[18px] text-light-on-surface-variant group-hover:text-light-primary transition-colors duration-state-change" aria-hidden="true">arrow_back</span>
            </div>
          </Link>

        </div>
      </section>

      {/* Divider */}
      <div className="max-w-[1200px] mx-auto px-page-margin">
        <hr className="border-light-outline-variant" />
      </div>

      {/* Other Issues Row (4 smaller covers) */}
      <section aria-labelledby="other-issues-heading" className="max-w-[1200px] mx-auto px-page-margin py-section">
        <div className="flex items-center justify-between gap-gutter-md mb-gutter-xl">
          <h2 id="other-issues-heading" className="font-headline text-headline-md text-light-on-surface">
            شماره‌های دیگر
          </h2>
          <Link to="/issues" className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary hover:opacity-80 transition-opacity duration-state-change">
            <span>مشاهده همه شماره‌ها</span>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_back</span>
          </Link>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {/* Issue 11 */}
          <Link to="/issues" className="group flex flex-col gap-gutter-sm">
            <div className="aspect-[3/4] w-full rounded-md overflow-hidden bg-light-surface-container-lowest border border-light-outline-variant shadow-[8px_12px_24px_rgba(17,17,17,0.12),-2px_0_6px_rgba(17,17,17,0.05)] group-hover:-translate-y-1 transition-transform duration-surface-enter">
              <img src={asset('images/covers/cover-issue-11.jpg')} alt="جلد شماره ۱۱ مجله نمونه" className="w-full h-full object-cover" />
            </div>
            <div className="flex items-center justify-between gap-gutter-xs pt-1">
              <span className="font-label text-label-md text-light-primary tabular-nums">شماره ۱۱</span>
              <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">مهر ۱۴۰۵</span>
            </div>
            <h3 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change line-clamp-1">
              آینده نشر دیجیتال
            </h3>
          </Link>

          {/* Issue 10 */}
          <Link to="/issues" className="group flex flex-col gap-gutter-sm">
            <div className="aspect-[3/4] w-full rounded-md overflow-hidden bg-light-surface-container-lowest border border-light-outline-variant shadow-[8px_12px_24px_rgba(17,17,17,0.12),-2px_0_6px_rgba(17,17,17,0.05)] group-hover:-translate-y-1 transition-transform duration-surface-enter">
              <img src={asset('images/covers/cover-issue-10.jpg')} alt="جلد شماره ۱۰ مجله نمونه" className="w-full h-full object-cover" />
            </div>
            <div className="flex items-center justify-between gap-gutter-xs pt-1">
              <span className="font-label text-label-md text-light-primary tabular-nums">شماره ۱۰</span>
              <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">تیر ۱۴۰۵</span>
            </div>
            <h3 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change line-clamp-1">
              شهرهای پیاده‌محور
            </h3>
          </Link>

          {/* Issue 9 */}
          <Link to="/issues" className="group flex flex-col gap-gutter-sm">
            <div className="aspect-[3/4] w-full rounded-md overflow-hidden bg-light-surface-container-lowest border border-light-outline-variant shadow-[8px_12px_24px_rgba(17,17,17,0.12),-2px_0_6px_rgba(17,17,17,0.05)] group-hover:-translate-y-1 transition-transform duration-surface-enter">
              <img src={asset('images/covers/cover-issue-09.jpg')} alt="جلد شماره ۹ مجله نمونه" className="w-full h-full object-cover" />
            </div>
            <div className="flex items-center justify-between gap-gutter-xs pt-1">
              <span className="font-label text-label-md text-light-primary tabular-nums">شماره ۹</span>
              <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">فروردین ۱۴۰۵</span>
            </div>
            <h3 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change line-clamp-1">
              زیست‌فناوری و اقلیم
            </h3>
          </Link>

          {/* Issue 8 */}
          <Link to="/issues" className="group flex flex-col gap-gutter-sm">
            <div className="aspect-[3/4] w-full rounded-md overflow-hidden bg-light-surface-container-lowest border border-light-outline-variant shadow-[8px_12px_24px_rgba(17,17,17,0.12),-2px_0_6px_rgba(17,17,17,0.05)] group-hover:-translate-y-1 transition-transform duration-surface-enter">
              <img src={asset('images/covers/cover-issue-08.jpg')} alt="جلد شماره ۸ مجله نمونه" className="w-full h-full object-cover" />
            </div>
            <div className="flex items-center justify-between gap-gutter-xs pt-1">
              <span className="font-label text-label-md text-light-primary tabular-nums">شماره ۸</span>
              <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">دی ۱۴۰۴</span>
            </div>
            <h3 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change line-clamp-1">
              نظم الگوریتمی و اخلاق
            </h3>
          </Link>
        </div>
      </section>

    
    </main>
  )
}
