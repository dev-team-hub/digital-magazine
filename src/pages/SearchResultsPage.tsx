import { Link } from 'react-router-dom'
import { asset } from '../lib/assets'

export function SearchResultsPage() {
  return (
    <main className="flex-1">


      {/* Search Input & Filters Header */}
      <section className="max-w-[1200px] mx-auto px-page-margin pt-10 pb-gutter-xl">
        <div className="max-w-3xl mx-auto flex flex-col gap-gutter-md">
          <form onSubmit={(e) => e.preventDefault()} className="relative flex items-center">
            <label htmlFor="search-query-input" className="sr-only font-label text-label-md">عبارت جستجو</label>
            <span className="material-symbols-outlined text-[22px] text-light-primary absolute right-4 pointer-events-none" aria-hidden="true">search</span>
            <input id="search-query-input" type="search" value="هوش مصنوعی" placeholder="جستجو در مقالات، نویسندگان و شماره‌ها..." className="w-full rounded-md border border-light-outline-variant bg-light-surface-container-lowest pr-12 pl-28 py-4 font-headline text-title-md text-light-on-surface shadow-[0_2px_12px_rgba(17,17,17,0.04)] focus:border-light-primary focus:ring-1 focus:ring-light-primary" />
            <button type="submit" className="absolute left-2 px-gutter-md py-2 rounded-sm bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-90 transition-opacity duration-state-change">
              <span>جستجو</span>
            </button>
          </form>

          {/* Result Count & Dropdown Filter Chips */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-md pt-gutter-sm pb-gutter-lg border-b border-light-outline-variant">
            <h1 className="font-headline text-title-md text-light-on-surface tabular-nums">
              ۱۲ نتیجه برای «<span className="text-light-primary">هوش مصنوعی</span>»
            </h1>

            <div className="flex flex-wrap items-center gap-gutter-sm">
              <select aria-label="فیلتر دسته‌بندی" className="rounded-full border border-light-outline-variant bg-light-surface-container-lowest pr-4 pl-8 py-1.5 font-label text-label-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary">
                <option value="">دسته‌بندی: همه</option>
                <option value="tech">فناوری</option>
                <option value="science">علم</option>
                <option value="economy">اقتصاد</option>
                <option value="culture">فرهنگ</option>
              </select>

              <select aria-label="فیلتر نویسنده" className="rounded-full border border-light-outline-variant bg-light-surface-container-lowest pr-4 pl-8 py-1.5 font-label text-label-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary">
                <option value="">نویسنده: همه</option>
                <option value="naderi">امیرحسین نادری</option>
                <option value="asadi">نیلوفر اسدی</option>
                <option value="farhadi">دکتر بهرام فرهادی</option>
              </select>

              <select aria-label="فیلتر تاریخ" className="rounded-full border border-light-outline-variant bg-light-surface-container-lowest pr-4 pl-8 py-1.5 font-label text-label-md text-light-on-surface focus:border-light-primary focus:ring-1 focus:ring-light-primary">
                <option value="">تاریخ: همه زمان‌ها</option>
                <option value="month">ماه گذشته</option>
                <option value="year">امسال (۱۴۰۵)</option>
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Horizontal Result Cards */}
      <section aria-label="فهرست نتایج جستجو" className="max-w-[1200px] mx-auto px-page-margin pb-section">
        <div className="max-w-3xl mx-auto flex flex-col gap-gutter-md">

          {/* Result 1 */}
          <Link to="/articles/tehran-urban-space" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change p-gutter-md flex flex-col sm:flex-row gap-gutter-lg items-stretch">
            <div className="w-full sm:w-56 aspect-[16/10] sm:aspect-[4/3] rounded-sm overflow-hidden bg-light-surface-container shrink-0">
              <img src={asset('images/editorial/chip-optical-prism.jpg')} alt="تراشه پردازنده نوری" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter" />
            </div>
            <div className="flex flex-col justify-between gap-gutter-sm flex-1">
              <div className="flex flex-col gap-gutter-xs">
                <span className="inline-flex self-start px-2.5 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">فناوری</span>
                <h2 className="font-headline text-headline-sm text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change text-balance">
                  انقلاب پردازنده‌های نوری در محاسبات <span className="text-light-primary">هوش مصنوعی</span> نسل آینده
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2 text-pretty">
                  جایگزینی فوتون‌ها به جای الکترون‌ها چگونه گلوگاه آموزش مدل‌های <span className="text-light-primary font-semibold">هوش مصنوعی</span> را برطرف می‌کند.
                </p>
              </div>
              <div className="flex items-center gap-gutter-md text-light-on-surface-variant font-label text-label-md tabular-nums pt-1">
                <span>امیرحسین نادری</span>
                <span aria-hidden="true">•</span>
                <span>۱۴ آذر ۱۴۰۵</span>
              </div>
            </div>
          </Link>

          {/* Result 2 */}
          <Link to="/articles" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change p-gutter-md flex flex-col sm:flex-row gap-gutter-lg items-stretch">
            <div className="w-full sm:w-56 aspect-[16/10] sm:aspect-[4/3] rounded-sm overflow-hidden bg-light-surface-container shrink-0">
              <img src={asset('images/editorial/science-lab.jpg')} alt="آزمایشگاه علمی مدرن" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter" />
            </div>
            <div className="flex flex-col justify-between gap-gutter-sm flex-1">
              <div className="flex flex-col gap-gutter-xs">
                <span className="inline-flex self-start px-2.5 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">علم</span>
                <h2 className="font-headline text-headline-sm text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change text-balance">
                  مدل‌های <span className="text-light-primary">هوش مصنوعی</span> مولد در پژوهش‌های دارویی و پزشکی
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2 text-pretty">
                  چگونه سیستم‌های <span className="text-light-primary font-semibold">هوش مصنوعی</span> سرعت کشف مولکول‌های جدید را از چند سال به چند ماه کاهش داده‌اند.
                </p>
              </div>
              <div className="flex items-center gap-gutter-md text-light-on-surface-variant font-label text-label-md tabular-nums pt-1">
                <span>دکتر بهرام فرهادی</span>
                <span aria-hidden="true">•</span>
                <span>۱ آذر ۱۴۰۵</span>
              </div>
            </div>
          </Link>

          {/* Result 3 */}
          <Link to="/articles" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change p-gutter-md flex flex-col sm:flex-row gap-gutter-lg items-stretch">
            <div className="w-full sm:w-56 aspect-[16/10] sm:aspect-[4/3] rounded-sm overflow-hidden bg-light-surface-container shrink-0">
              <img src={asset('images/covers/cover-issue-12.jpg')} alt="جلد شماره ۱۲ مجله نمونه" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter" />
            </div>
            <div className="flex flex-col justify-between gap-gutter-sm flex-1">
              <div className="flex flex-col gap-gutter-xs">
                <span className="inline-flex self-start px-2.5 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">شماره ۱۲</span>
                <h2 className="font-headline text-headline-sm text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change text-balance">
                  پرونده ویژه: انسان معاصر، <span className="text-light-primary">هوش مصنوعی</span> و معماری پایدار
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2 text-pretty">
                  در دوازدهمین شماره مجله نمونه به نسبت فرهنگ دیجیتال و ابزارهای <span className="text-light-primary font-semibold">هوش مصنوعی</span> پرداخته‌ایم.
                </p>
              </div>
              <div className="flex items-center gap-gutter-md text-light-on-surface-variant font-label text-label-md tabular-nums pt-1">
                <span>تحریریه مجله نمونه</span>
                <span aria-hidden="true">•</span>
                <span>آذر ۱۴۰۵</span>
              </div>
            </div>
          </Link>

          {/* Result 4 */}
          <Link to="/articles" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change p-gutter-md flex flex-col sm:flex-row gap-gutter-lg items-stretch">
            <div className="w-full sm:w-56 aspect-[16/10] sm:aspect-[4/3] rounded-sm overflow-hidden bg-light-surface-container shrink-0">
              <img src={asset('images/editorial/solar-panels-field.jpg')} alt="صفحات خورشیدی" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter" />
            </div>
            <div className="flex flex-col justify-between gap-gutter-sm flex-1">
              <div className="flex flex-col gap-gutter-xs">
                <span className="inline-flex self-start px-2.5 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">اقتصاد</span>
                <h2 className="font-headline text-headline-sm text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change text-balance">
                  شبکه‌های هوشمند برق و پیش‌بینی مصرف با <span className="text-light-primary">هوش مصنوعی</span>
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2 text-pretty">
                  چگونه الگوریتم‌های یادگیری ماشین پایداری نیروگاه‌های خورشیدی و بادی را در ساعات اوج تضمین می‌کنند.
                </p>
              </div>
              <div className="flex items-center gap-gutter-md text-light-on-surface-variant font-label text-label-md tabular-nums pt-1">
                <span>کیوان مقصودی</span>
                <span aria-hidden="true">•</span>
                <span>۹ آذر ۱۴۰۵</span>
              </div>
            </div>
          </Link>

          {/* Result 5 */}
          <Link to="/articles" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change p-gutter-md flex flex-col sm:flex-row gap-gutter-lg items-stretch">
            <div className="w-full sm:w-56 aspect-[16/10] sm:aspect-[4/3] rounded-sm overflow-hidden bg-light-surface-container shrink-0">
              <img src={asset('images/editorial/library-reading-hall.jpg')} alt="سالن مطالعه کتابخانه" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter" />
            </div>
            <div className="flex flex-col justify-between gap-gutter-sm flex-1">
              <div className="flex flex-col gap-gutter-xs">
                <span className="inline-flex self-start px-2.5 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">فرهنگ</span>
                <h2 className="font-headline text-headline-sm text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change text-balance">
                  آینده ترجمه ادبی در مواجهه با ابزارهای <span className="text-light-primary">هوش مصنوعی</span>
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2 text-pretty">
                  گفت‌وگو با مترجمان پیشکسوت درباره ظرافت‌های زبان فارسی و مرزهای خلاقیت انسانی.
                </p>
              </div>
              <div className="flex items-center gap-gutter-md text-light-on-surface-variant font-label text-label-md tabular-nums pt-1">
                <span>پروین بهرامی</span>
                <span aria-hidden="true">•</span>
                <span>۲۲ آبان ۱۴۰۵</span>
              </div>
            </div>
          </Link>

          {/* Result 6 */}
          <Link to="/articles" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change p-gutter-md flex flex-col sm:flex-row gap-gutter-lg items-stretch">
            <div className="w-full sm:w-56 aspect-[16/10] sm:aspect-[4/3] rounded-sm overflow-hidden bg-light-surface-container shrink-0">
              <img src={asset('images/editorial/modern-tram.jpg')} alt="تراموای شهری مدرن" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter" />
            </div>
            <div className="flex flex-col justify-between gap-gutter-sm flex-1">
              <div className="flex flex-col gap-gutter-xs">
                <span className="inline-flex self-start px-2.5 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">فناوری</span>
                <h2 className="font-headline text-headline-sm text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change text-balance">
                  مدیریت ترافیک شهری و نقش داده‌های <span className="text-light-primary">هوش مصنوعی</span> در تردد پاک
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2 text-pretty">
                  چگونه چراغ‌های راهنمایی تطبیقی زمان توقف در تقاطع‌های شلوغ را تا سی درصد کاهش می‌دهند.
                </p>
              </div>
              <div className="flex items-center gap-gutter-md text-light-on-surface-variant font-label text-label-md tabular-nums pt-1">
                <span>پویا رستگار</span>
                <span aria-hidden="true">•</span>
                <span>۱۵ آبان ۱۴۰۵</span>
              </div>
            </div>
          </Link>

        </div>

        {/* Pagination */}
        <nav aria-label="صفحه‌بندی نتایج جستجو" className="max-w-3xl mx-auto mt-12 pt-gutter-xl border-t border-light-outline-variant flex items-center justify-center gap-gutter-sm tabular-nums">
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
