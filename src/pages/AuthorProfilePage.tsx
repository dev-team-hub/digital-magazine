import { Link } from 'react-router-dom'
import { asset } from '../lib/assets'

export function AuthorProfilePage() {
  return (
    <main className="flex-1">


      {/* Breadcrumb & Author Profile Header */}
      <section className="max-w-[1200px] mx-auto px-page-margin pt-10 pb-section">
        <nav aria-label="مسیر صفحه" className="flex items-center gap-gutter-xs font-label text-label-md text-light-on-surface-variant mb-gutter-lg">
          <Link to="/" className="hover:text-light-primary transition-colors duration-state-change">خانه</Link>
          <span aria-hidden="true">/</span>
          <Link to="/authors" className="hover:text-light-primary transition-colors duration-state-change">نویسندگان</Link>
          <span aria-hidden="true">/</span>
          <span className="text-light-on-surface">مهسا رضایی</span>
        </nav>

        <div className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] p-gutter-xl md:p-10 flex flex-col md:flex-row items-start md:items-center gap-gutter-xl">
          {/* Large Circular Avatar */}
          <img src={asset('images/authors/mahsa-rezaei.jpg')} alt="مهسا رضایی" className="w-28 h-28 md:w-32 md:h-32 rounded-full object-cover border border-light-outline-variant shrink-0" />

          {/* Name, Role, 3-line Bio, Socials & Stats */}
          <div className="flex flex-col gap-gutter-md flex-1">
            <div className="flex flex-wrap items-start justify-between gap-gutter-md">
              <div className="flex flex-col gap-1">
                <h1 className="font-display text-display-lg-mobile md:text-headline-lg text-light-on-surface">
                  مهسا رضایی
                </h1>
                <span className="font-label text-label-lg text-light-primary">سردبیر فرهنگ و هنر</span>
              </div>

              <div className="inline-flex items-center gap-gutter-xs px-4 py-2 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-lg tabular-nums">
                <span>۱۸ مقاله</span>
              </div>
            </div>

            <p className="font-body text-body-lg text-light-on-surface-variant max-w-2xl line-clamp-3 text-pretty">
              روزنامه‌نگار، مترجم و پژوهشگر حوزه فرهنگ معاصر، معماری و مطالعات فضای شهری. طی یک دهه گذشته گزارش‌های تحلیلی و جستارهای متعددی درباره نسبت شهروندان با معماری بومی، موزه‌های مستقل و آینده نشر در شهرهای ایران منتشر کرده است.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-gutter-sm pt-1">
              <a href="#x" aria-label="صفحه ایکس مهسا رضایی" className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface-variant hover:border-light-primary hover:text-light-primary transition-colors duration-state-change">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 4l16 16M20 4L4 20"></path>
                </svg>
              </a>

              <Link to="#instagram" aria-label="اینستاگرام مهسا رضایی" className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface-variant hover:border-light-primary hover:text-light-primary transition-colors duration-state-change">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="3" y="3" width="18" height="18" rx="5"></rect>
                  <circle cx="12" cy="12" r="4"></circle>
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"></circle>
                </svg>
              </Link>

              <Link to="#linkedin" aria-label="لینکدین مهسا رضایی" className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface-variant hover:border-light-primary hover:text-light-primary transition-colors duration-state-change">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6z"></path>
                  <rect x="2" y="9" width="4" height="12"></rect>
                  <circle cx="4" cy="4" r="2"></circle>
                </svg>
              </Link>

              <a href="#website" aria-label="وب‌سایت شخصی مهسا رضایی" className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface-variant hover:border-light-primary hover:text-light-primary transition-colors duration-state-change">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">language</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Author Articles Grid + Pagination */}
      <section aria-labelledby="author-articles-heading" className="max-w-[1200px] mx-auto px-page-margin pb-section">
        <div className="flex items-center justify-between gap-gutter-md mb-gutter-xl pb-gutter-md border-b border-light-outline-variant">
          <h2 id="author-articles-heading" className="font-headline text-headline-md text-light-on-surface">
            مقالات این نویسنده
          </h2>
          <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">نمایش ۱ تا ۶ از ۱۸ مقاله</span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">

          {/* Article 1 */}
          <Link to="/articles/tehran-urban-space" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change overflow-hidden flex flex-col h-full">
            <div className="aspect-[16/9] w-full overflow-hidden bg-light-surface-container">
              <img src={asset('images/editorial/hero-architecture-travertine.jpg')} alt="نمای معماری مدرن با سنگ تراورتن" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter" />
            </div>
            <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
              <div className="flex flex-col gap-gutter-sm">
                <span className="inline-flex self-start px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">فرهنگ و معماری</span>
                <h3 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change line-clamp-2 text-balance">
                  بازخوانی فضای شهری تهران؛ از معماری آجری تا موزه‌های معاصر
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2 text-pretty">
                  چگونه معماران نسل جدید با الهام از هندسه بومی، فضاهای فرهنگی آرام در کلان‌شهرها خلق می‌کنند.
                </p>
              </div>
              <div className="flex items-center justify-between text-light-on-surface-variant font-label text-label-md pt-gutter-sm border-t border-light-outline-variant tabular-nums">
                <span>۸ دقیقه مطالعه</span>
                <span>۱۵ آذر ۱۴۰۵</span>
              </div>
            </div>
          </Link>

          {/* Article 2 */}
          <Link to="/articles" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change overflow-hidden flex flex-col h-full">
            <div className="aspect-[16/9] w-full overflow-hidden bg-light-surface-container">
              <img src={asset('images/editorial/library-reading-hall.jpg')} alt="سالن مطالعه کتابخانه" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter" />
            </div>
            <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
              <div className="flex flex-col gap-gutter-sm">
                <span className="inline-flex self-start px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">فرهنگ</span>
                <h3 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change line-clamp-2 text-balance">
                  بازگشت به خواندن عمیق در عصر پیام‌های کوتاه و شبکه‌های اجتماعی
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2 text-pretty">
                  چرا کتابخوان‌های الکترونیک و مجلات تحلیلی دوباره در میان مخاطبان جوان محبوب شده‌اند.
                </p>
              </div>
              <div className="flex items-center justify-between text-light-on-surface-variant font-label text-label-md pt-gutter-sm border-t border-light-outline-variant tabular-nums">
                <span>۶ دقیقه مطالعه</span>
                <span>۱۲ آذر ۱۴۰۵</span>
              </div>
            </div>
          </Link>

          {/* Article 3 */}
          <Link to="/articles" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change overflow-hidden flex flex-col h-full">
            <div className="aspect-[16/9] w-full overflow-hidden bg-light-surface-container">
              <img src={asset('images/editorial/coffee-notebook.jpg')} alt="فنجان قهوه و دفترچه یادداشت" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter" />
            </div>
            <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
              <div className="flex flex-col gap-gutter-sm">
                <span className="inline-flex self-start px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">سبک زندگی</span>
                <h3 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change line-clamp-2 text-balance">
                  آیین‌های صبحگاهی و هنر تمرکز در محیط کار دورکار
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2 text-pretty">
                  راهکارهای عملی برای ایجاد مرز میان زندگی شخصی و کار عمیق در روزهای کاری از خانه.
                </p>
              </div>
              <div className="flex items-center justify-between text-light-on-surface-variant font-label text-label-md pt-gutter-sm border-t border-light-outline-variant tabular-nums">
                <span>۵ دقیقه مطالعه</span>
                <span>۲ آذر ۱۴۰۵</span>
              </div>
            </div>
          </Link>

          {/* Article 4 */}
          <Link to="/articles" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change overflow-hidden flex flex-col h-full">
            <div className="aspect-[16/9] w-full overflow-hidden bg-light-surface-container">
              <img src={asset('images/editorial/manuscripts-pottery.jpg')} alt="نسخه‌های خطی و سفال" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter" />
            </div>
            <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
              <div className="flex flex-col gap-gutter-sm">
                <span className="inline-flex self-start px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">فرهنگ</span>
                <h3 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change line-clamp-2 text-balance">
                  دیجیتالی‌سازی نسخه‌های خطی و حفاظت از میراث مکتوب
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2 text-pretty">
                  نگاهی به پروژه‌های تازه تصویربرداری فراطیفی در کتابخانه‌های تاریخی و آرشیوهای ملی.
                </p>
              </div>
              <div className="flex items-center justify-between text-light-on-surface-variant font-label text-label-md pt-gutter-sm border-t border-light-outline-variant tabular-nums">
                <span>۶ دقیقه مطالعه</span>
                <span>۲۵ آبان ۱۴۰۵</span>
              </div>
            </div>
          </Link>

          {/* Article 5 */}
          <Link to="/articles" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change overflow-hidden flex flex-col h-full">
            <div className="aspect-[16/9] w-full overflow-hidden bg-light-surface-container">
              <img src={asset('images/editorial/contemporary-courtyard.jpg')} alt="حیاط مرکزی معاصر" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter" />
            </div>
            <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
              <div className="flex flex-col gap-gutter-sm">
                <span className="inline-flex self-start px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">هنر</span>
                <h3 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change line-clamp-2 text-balance">
                  گالری‌های مستقل تهران؛ از خانه‌های قدیمی تا فضاهای پسا‌صنعتی
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2 text-pretty">
                  چگونه باززنده‌سازی بناهای قدیمی چهره محلات مرکزی شهر را برای هنرمندان تغییر داده است.
                </p>
              </div>
              <div className="flex items-center justify-between text-light-on-surface-variant font-label text-label-md pt-gutter-sm border-t border-light-outline-variant tabular-nums">
                <span>۷ دقیقه مطالعه</span>
                <span>۱۸ آبان ۱۴۰۵</span>
              </div>
            </div>
          </Link>

          {/* Article 6 */}
          <Link to="/articles" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change overflow-hidden flex flex-col h-full">
            <div className="aspect-[16/9] w-full overflow-hidden bg-light-surface-container">
              <img src={asset('images/editorial/concrete-clay-stairs.jpg')} alt="معماری مینیمال با نور طبیعی" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter" />
            </div>
            <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
              <div className="flex flex-col gap-gutter-sm">
                <span className="inline-flex self-start px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">فرهنگ و معماری</span>
                <h3 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change line-clamp-2 text-balance">
                  نسبت نور و سکوت در طراحی کتابخانه‌های عمومی معاصر
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2 text-pretty">
                  مروری بر تجربه‌های موفق طراحی فضاهای مطالعه در شهرهای پرجمعیت آسیا و اروپا.
                </p>
              </div>
              <div className="flex items-center justify-between text-light-on-surface-variant font-label text-label-md pt-gutter-sm border-t border-light-outline-variant tabular-nums">
                <span>۹ دقیقه مطالعه</span>
                <span>۱۰ آبان ۱۴۰۵</span>
              </div>
            </div>
          </Link>

        </div>

        {/* Pagination (RTL mirrored arrows + Persian digits) */}
        <nav aria-label="صفحه‌بندی مقالات نویسنده" className="mt-12 pt-gutter-xl border-t border-light-outline-variant flex items-center justify-center gap-gutter-sm tabular-nums">
          <button type="button" disabled={true} aria-label="صفحه قبلی" className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-light-outline-variant bg-light-surface-container-low text-light-on-surface-variant opacity-50 cursor-not-allowed">
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">chevron_right</span>
          </button>

          <a href="#page-1" aria-current="page" className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg">۱</a>
          <a href="#page-2" className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors duration-state-change font-label text-label-lg">۲</a>
          <a href="#page-3" className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors duration-state-change font-label text-label-lg">۳</a>

          <a href="#page-2" aria-label="صفحه بعدی" className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors duration-state-change">
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">chevron_left</span>
          </a>
        </nav>
      </section>

    
    </main>
  )
}
