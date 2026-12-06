import { Link } from 'react-router-dom'
import { asset } from '../lib/assets'

export function ArticlesPage() {
  return (
    <main className="flex-1">


      {/* Page Header & Breadcrumb */}
      <section className="max-w-[1200px] mx-auto px-page-margin pt-10 pb-gutter-xl">
        <nav aria-label="مسیر صفحه" className="flex items-center gap-gutter-xs font-label text-label-md text-light-on-surface-variant mb-gutter-md">
          <Link to="/" className="hover:text-light-primary transition-colors duration-state-change">خانه</Link>
          <span aria-hidden="true">/</span>
          <span className="text-light-on-surface">مقالات</span>
        </nav>

        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface">
            مقالات
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            آرشیو کامل یادداشت‌ها، گزارش‌های تحلیلی و جستارهای منتشرشده در حوزه‌های فناوری، فرهنگ، علم، هنر و اقتصاد.
          </p>
        </div>
      </section>

      {/* Horizontal Filter Bar + Sort Dropdown */}
      <section aria-label="فیلتر و مرتب‌سازی مقالات" className="max-w-[1200px] mx-auto px-page-margin pb-gutter-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-gutter-md pb-gutter-lg border-b border-light-outline-variant">

          {/* Category Chips ("همه" active + 7 categories) */}
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <button aria-pressed="true" type="button" className="inline-flex items-center px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-md transition-opacity duration-state-change">
              <span>همه</span>
            </button>

            <button aria-pressed="false" type="button" className="inline-flex items-center px-4 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors duration-state-change font-label text-label-md">
              <span>فناوری</span>
            </button>

            <button aria-pressed="false" type="button" className="inline-flex items-center px-4 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors duration-state-change font-label text-label-md">
              <span>فرهنگ</span>
            </button>

            <button aria-pressed="false" type="button" className="inline-flex items-center px-4 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors duration-state-change font-label text-label-md">
              <span>اقتصاد</span>
            </button>

            <button aria-pressed="false" type="button" className="inline-flex items-center px-4 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors duration-state-change font-label text-label-md">
              <span>سلامت</span>
            </button>

            <button aria-pressed="false" type="button" className="inline-flex items-center px-4 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors duration-state-change font-label text-label-md">
              <span>هنر</span>
            </button>

            <button aria-pressed="false" type="button" className="inline-flex items-center px-4 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors duration-state-change font-label text-label-md">
              <span>سفر</span>
            </button>

            <button aria-pressed="false" type="button" className="inline-flex items-center px-4 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors duration-state-change font-label text-label-md">
              <span>علم</span>
            </button>
          </div>

          {/* Sort Dropdown (Left in RTL) */}
          <div className="flex items-center gap-gutter-sm shrink-0">
            <label htmlFor="sort-articles" className="font-label text-label-md text-light-on-surface-variant">مرتب‌سازی:</label>
            <select defaultValue="newest" id="sort-articles" aria-label="مرتب‌سازی مقالات" className="rounded-md border border-light-outline-variant bg-light-surface-container-lowest pr-3 pl-8 py-2 font-label text-label-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary">
              <option value="newest">جدیدترین</option>
              <option value="popular">پربازدیدترین</option>
              <option value="featured">برگزیده‌ها</option>
              <option value="oldest">قدیمی‌ترین</option>
            </select>
          </div>

        </div>
      </section>

      {/* 12 Article Cards Grid (3 columns x 4 rows) */}
      <section aria-label="فهرست مقالات" className="max-w-[1200px] mx-auto px-page-margin pb-section">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">

          {/* Card 1 */}
          <Link to="/articles/tehran-urban-space" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change overflow-hidden flex flex-col h-full">
            <div className="aspect-[16/9] w-full overflow-hidden bg-light-surface-container">
              <img src={asset('images/editorial/hero-architecture-travertine.jpg')} alt="نمای معماری مدرن با سنگ تراورتن" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter" />
            </div>
            <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
              <div className="flex flex-col gap-gutter-sm">
                <span className="inline-flex self-start px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">فرهنگ</span>
                <h2 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change line-clamp-2 text-balance">
                  بازخوانی فضای شهری تهران؛ از معماری آجری تا موزه‌های معاصر
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2 text-pretty">
                  چگونه معماران نسل جدید با الهام از هندسه بومی، فضاهای فرهنگی آرام در کلان‌شهرها خلق می‌کنند.
                </p>
              </div>
              <div className="flex items-center justify-between text-light-on-surface-variant font-label text-label-md pt-gutter-sm border-t border-light-outline-variant tabular-nums">
                <span>مهسا رضایی</span>
                <span>۱۵ آذر ۱۴۰۵</span>
              </div>
            </div>
          </Link>

          {/* Card 2 */}
          <Link to="/articles" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change overflow-hidden flex flex-col h-full">
            <div className="aspect-[16/9] w-full overflow-hidden bg-light-surface-container">
              <img src={asset('images/editorial/chip-optical-prism.jpg')} alt="تراشه پردازنده نوری" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter" />
            </div>
            <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
              <div className="flex flex-col gap-gutter-sm">
                <span className="inline-flex self-start px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">فناوری</span>
                <h2 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change line-clamp-2 text-balance">
                  انقلاب پردازنده‌های نوری در محاسبات هوش مصنوعی نسل آینده
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2 text-pretty">
                  جایگزینی فوتون‌ها به جای الکترون‌ها چگونه مصرف انرژی مراکز داده را به یک‌دهم کاهش می‌دهد.
                </p>
              </div>
              <div className="flex items-center justify-between text-light-on-surface-variant font-label text-label-md pt-gutter-sm border-t border-light-outline-variant tabular-nums">
                <span>امیرحسین نادری</span>
                <span>۱۴ آذر ۱۴۰۵</span>
              </div>
            </div>
          </Link>

          {/* Card 3 */}
          <Link to="/articles" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change overflow-hidden flex flex-col h-full">
            <div className="aspect-[16/9] w-full overflow-hidden bg-light-surface-container">
              <img src={asset('images/editorial/modern-tram.jpg')} alt="تراموای شهری مدرن" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter" />
            </div>
            <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
              <div className="flex flex-col gap-gutter-sm">
                <span className="inline-flex self-start px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">فناوری</span>
                <h2 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change line-clamp-2 text-balance">
                  حمل‌ونقل هوشمند و آینده تردد پاک در کلان‌شهرهای جهان
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2 text-pretty">
                  مروری بر سامانه‌های یکپارچه ریلی و نقش داده‌های مکانی در کاهش ترافیک ساعات اوج.
                </p>
              </div>
              <div className="flex items-center justify-between text-light-on-surface-variant font-label text-label-md pt-gutter-sm border-t border-light-outline-variant tabular-nums">
                <span>امیرحسین نادری</span>
                <span>۱۳ آذر ۱۴۰۵</span>
              </div>
            </div>
          </Link>

          {/* Card 4 */}
          <Link to="/articles" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change overflow-hidden flex flex-col h-full">
            <div className="aspect-[16/9] w-full overflow-hidden bg-light-surface-container">
              <img src={asset('images/editorial/library-reading-hall.jpg')} alt="سالن مطالعه کتابخانه" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter" />
            </div>
            <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
              <div className="flex flex-col gap-gutter-sm">
                <span className="inline-flex self-start px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">فرهنگ</span>
                <h2 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change line-clamp-2 text-balance">
                  بازگشت به خواندن عمیق در عصر پیام‌های کوتاه و شبکه‌های اجتماعی
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2 text-pretty">
                  چرا کتابخوان‌های الکترونیک و مجلات تحلیلی دوباره در میان مخاطبان جوان محبوب شده‌اند.
                </p>
              </div>
              <div className="flex items-center justify-between text-light-on-surface-variant font-label text-label-md pt-gutter-sm border-t border-light-outline-variant tabular-nums">
                <span>مهسا رضایی</span>
                <span>۱۲ آذر ۱۴۰۵</span>
              </div>
            </div>
          </Link>

          {/* Card 5 */}
          <Link to="/articles" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change overflow-hidden flex flex-col h-full">
            <div className="aspect-[16/9] w-full overflow-hidden bg-light-surface-container">
              <img src={asset('images/editorial/observatory-dome.jpg')} alt="گنبد رصدخانه" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter" />
            </div>
            <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
              <div className="flex flex-col gap-gutter-sm">
                <span className="inline-flex self-start px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">علم</span>
                <h2 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change line-clamp-2 text-balance">
                  پژوهش‌های تازه رصدخانه ملی در شناخت سیارات فراخورشیدی
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2 text-pretty">
                  داده‌های طیف‌سنجی جدید چه سرنخ‌هایی از وجود آب مایع در منظومه‌های دوردست به دست داده‌اند.
                </p>
              </div>
              <div className="flex items-center justify-between text-light-on-surface-variant font-label text-label-md pt-gutter-sm border-t border-light-outline-variant tabular-nums">
                <span>دکتر بهرام فرهادی</span>
                <span>۱۱ آذر ۱۴۰۵</span>
              </div>
            </div>
          </Link>

          {/* Card 6 */}
          <Link to="/articles" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change overflow-hidden flex flex-col h-full">
            <div className="aspect-[16/9] w-full overflow-hidden bg-light-surface-container">
              <img src={asset('images/editorial/science-lab.jpg')} alt="آزمایشگاه علمی" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter" />
            </div>
            <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
              <div className="flex flex-col gap-gutter-sm">
                <span className="inline-flex self-start px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">علم</span>
                <h2 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change line-clamp-2 text-balance">
                  دستاوردهای تازه زیست‌فناوری در درمان بیماری‌های ژنتیکی
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2 text-pretty">
                  نسل جدید ویرایشگرهای ژنوم چگونه دقت درمان‌های هدفمند را بدون آسیب به بافت سالم افزایش داده‌اند.
                </p>
              </div>
              <div className="flex items-center justify-between text-light-on-surface-variant font-label text-label-md pt-gutter-sm border-t border-light-outline-variant tabular-nums">
                <span>دکتر بهرام فرهادی</span>
                <span>۱۰ آذر ۱۴۰۵</span>
              </div>
            </div>
          </Link>

          {/* Card 7 */}
          <Link to="/articles" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change overflow-hidden flex flex-col h-full">
            <div className="aspect-[16/9] w-full overflow-hidden bg-light-surface-container">
              <img src={asset('images/editorial/concrete-clay-stairs.jpg')} alt="پله‌های بتنی و دیوار سفالی" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter" />
            </div>
            <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
              <div className="flex flex-col gap-gutter-sm">
                <span className="inline-flex self-start px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">هنر</span>
                <h2 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change line-clamp-2 text-balance">
                  مینیمالیسم در معماری معاصر؛ گفت‌وگو با طراحان جوان
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2 text-pretty">
                  تأثیر حذف تزیینات زائد بر کیفیت نورپردازی، آکوستیک و آرامش روانی ساکنان بناهای مسکونی.
                </p>
              </div>
              <div className="flex items-center justify-between text-light-on-surface-variant font-label text-label-md pt-gutter-sm border-t border-light-outline-variant tabular-nums">
                <span>نگار شریفی</span>
                <span>۸ آذر ۱۴۰۵</span>
              </div>
            </div>
          </Link>

          {/* Card 8 */}
          <Link to="/articles" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change overflow-hidden flex flex-col h-full">
            <div className="aspect-[16/9] w-full overflow-hidden bg-light-surface-container">
              <img src={asset('images/editorial/yazd-badgirs-sunset.jpg')} alt="بادگیرهای یزد در غروب" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter" />
            </div>
            <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
              <div className="flex flex-col gap-gutter-sm">
                <span className="inline-flex self-start px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">سفر</span>
                <h2 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change line-clamp-2 text-balance">
                  سفرنامه یزد؛ درس‌هایی از معماری کویر برای گرمایش جهانی
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2 text-pretty">
                  چگونه بادگیرها و قنات‌های تاریخی می‌توانند الهام‌بخش سیستم‌های سرمایش غیرفعال مدرن باشند.
                </p>
              </div>
              <div className="flex items-center justify-between text-light-on-surface-variant font-label text-label-md pt-gutter-sm border-t border-light-outline-variant tabular-nums">
                <span>نگار شریفی</span>
                <span>۶ آذر ۱۴۰۵</span>
              </div>
            </div>
          </Link>

          {/* Card 9 */}
          <Link to="/articles" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change overflow-hidden flex flex-col h-full">
            <div className="aspect-[16/9] w-full overflow-hidden bg-light-surface-container">
              <img src={asset('images/editorial/pottery-atelier.jpg')} alt="کارگاه سفالگری" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter" />
            </div>
            <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
              <div className="flex flex-col gap-gutter-sm">
                <span className="inline-flex self-start px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">هنر</span>
                <h2 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change line-clamp-2 text-balance">
                  جایگاه صنایع دستی و سفالگری معاصر در اقتصاد خلاق
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2 text-pretty">
                  نگاهی به کارگاه‌های مستقل سرامیک و نقش طراحی معاصر در فتح بازارهای صادراتی.
                </p>
              </div>
              <div className="flex items-center justify-between text-light-on-surface-variant font-label text-label-md pt-gutter-sm border-t border-light-outline-variant tabular-nums">
                <span>کیوان مقصودی</span>
                <span>۴ آذر ۱۴۰۵</span>
              </div>
            </div>
          </Link>

          {/* Card 10 */}
          <Link to="/articles" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change overflow-hidden flex flex-col h-full">
            <div className="aspect-[16/9] w-full overflow-hidden bg-light-surface-container">
              <img src={asset('images/editorial/coffee-notebook.jpg')} alt="فنجان قهوه و دفترچه یادداشت" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter" />
            </div>
            <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
              <div className="flex flex-col gap-gutter-sm">
                <span className="inline-flex self-start px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">فرهنگ</span>
                <h2 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change line-clamp-2 text-balance">
                  آیین‌های صبحگاهی و هنر تمرکز در محیط کار دورکار
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2 text-pretty">
                  راهکارهای عملی برای ایجاد مرز میان زندگی شخصی و کار عمیق در روزهای کاری از خانه.
                </p>
              </div>
              <div className="flex items-center justify-between text-light-on-surface-variant font-label text-label-md pt-gutter-sm border-t border-light-outline-variant tabular-nums">
                <span>مهسا رضایی</span>
                <span>۲ آذر ۱۴۰۵</span>
              </div>
            </div>
          </Link>

          {/* Card 11 */}
          <Link to="/articles" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change overflow-hidden flex flex-col h-full">
            <div className="aspect-[16/9] w-full overflow-hidden bg-light-surface-container">
              <img src={asset('images/editorial/solar-panels-field.jpg')} alt="صفحات خورشیدی" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter" />
            </div>
            <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
              <div className="flex flex-col gap-gutter-sm">
                <span className="inline-flex self-start px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">اقتصاد</span>
                <h2 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change line-clamp-2 text-balance">
                  سرمایه‌گذاری در انرژی‌های تجدیدپذیر و آینده صنعت برق
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2 text-pretty">
                  بررسی اقتصادی احداث نیروگاه‌های خورشیدی مقیاس‌کوچک در مناطق مرکزی کشور.
                </p>
              </div>
              <div className="flex items-center justify-between text-light-on-surface-variant font-label text-label-md pt-gutter-sm border-t border-light-outline-variant tabular-nums">
                <span>کیوان مقصودی</span>
                <span>۳۰ آبان ۱۴۰۵</span>
              </div>
            </div>
          </Link>

          {/* Card 12 */}
          <Link to="/articles" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change overflow-hidden flex flex-col h-full">
            <div className="aspect-[16/9] w-full overflow-hidden bg-light-surface-container">
              <img src={asset('images/editorial/wooden-concert-hall.jpg')} alt="تالار کنسرت با طراحی آکوستیک چوبی" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter" />
            </div>
            <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
              <div className="flex flex-col gap-gutter-sm">
                <span className="inline-flex self-start px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">سلامت</span>
                <h2 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change line-clamp-2 text-balance">
                  تأثیر معماری آکوستیک و سکوت شهری بر سلامت روان
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2 text-pretty">
                  یافته‌های تازه علوم اعصاب درباره نقش آلودگی صوتی در افزایش استرس مزمن و راه‌های مهار آن.
                </p>
              </div>
              <div className="flex items-center justify-between text-light-on-surface-variant font-label text-label-md pt-gutter-sm border-t border-light-outline-variant tabular-nums">
                <span>دکتر بهرام فرهادی</span>
                <span>۲۷ آبان ۱۴۰۵</span>
              </div>
            </div>
          </Link>

        </div>

        {/* Pagination (RTL mirrored arrows + Persian digits) */}
        <nav aria-label="صفحه‌بندی مقالات" className="mt-12 pt-gutter-xl border-t border-light-outline-variant flex items-center justify-center gap-gutter-sm tabular-nums">
          {/* Previous (Right in RTL -> chevron_right) */}
          <button type="button" disabled={true} aria-label="صفحه قبلی" className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-light-outline-variant bg-light-surface-container-low text-light-on-surface-variant opacity-50 cursor-not-allowed">
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">chevron_right</span>
          </button>

          <a href="#page-1" aria-current="page" className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg">۱</a>
          <a href="#page-2" className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors duration-state-change font-label text-label-lg">۲</a>
          <a href="#page-3" className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors duration-state-change font-label text-label-lg">۳</a>
          <a href="#page-4" className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors duration-state-change font-label text-label-lg">۴</a>
          <span className="inline-flex items-center justify-center w-8 h-10 text-light-on-surface-variant font-label text-label-lg">…</span>
          <a href="#page-12" className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors duration-state-change font-label text-label-lg">۱۲</a>

          {/* Next (Left in RTL -> chevron_left) */}
          <a href="#page-2" aria-label="صفحه بعدی" className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors duration-state-change">
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">chevron_left</span>
          </a>
        </nav>
      </section>

    
    </main>
  )
}
