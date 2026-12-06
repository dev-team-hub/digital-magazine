import { Link } from 'react-router-dom'
import { asset } from '../lib/assets'

export function CategoryTechnologyPage() {
  return (
    <main className="flex-1">


      {/* Breadcrumb & Category Header Section (8% accent tint) */}
      <section className="max-w-[1200px] mx-auto px-page-margin pt-10 pb-gutter-xl">
        <nav aria-label="مسیر صفحه" className="flex items-center gap-gutter-xs font-label text-label-md text-light-on-surface-variant mb-gutter-md">
          <Link to="/" className="hover:text-light-primary transition-colors duration-state-change">خانه</Link>
          <span aria-hidden="true">/</span>
          <Link to="/categories" className="hover:text-light-primary transition-colors duration-state-change">دسته‌بندی‌ها</Link>
          <span aria-hidden="true">/</span>
          <span className="text-light-on-surface">فناوری</span>
        </nav>

        <div className="bg-light-primary/[0.08] rounded-md border border-light-outline-variant px-gutter-xl py-10 flex flex-col md:flex-row md:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm max-w-2xl">
            <div className="inline-flex items-center gap-gutter-sm">
              <span className="material-symbols-outlined text-[24px] text-light-primary" aria-hidden="true">memory</span>
              <span className="font-label text-label-lg text-light-on-primary-container">دسته‌بندی موضوعی</span>
            </div>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface">
              فناوری
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              تحلیل‌های عمیق درباره هوش مصنوعی، سخت‌افزارهای نوین، زیرساخت‌های دیجیتال و تأثیر فناوری بر زندگی روزمره.
            </p>
          </div>

          <div className="inline-flex items-center gap-gutter-xs px-4 py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant shrink-0 self-start md:self-auto">
            <span className="font-label text-label-lg text-light-primary tabular-nums">۲۴ مقاله</span>
          </div>
        </div>
      </section>

      {/* First Row: Wide Featured Article Card (Image Right, Text Left in RTL) */}
      <section aria-label="مقاله برگزیده فناوری" className="max-w-[1200px] mx-auto px-page-margin pb-gutter-xl">
        <a href="#featured-tech" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch">
          {/* Image (Right in RTL) */}
          <div className="lg:col-span-6 aspect-[16/10] lg:aspect-auto w-full overflow-hidden bg-light-surface-container">
            <img src={asset('images/editorial/chip-optical-prism.jpg')} alt="تراشه پردازنده نوری و منشور شیشه‌ای روی میز" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter" />
          </div>

          {/* Text (Left in RTL) */}
          <div className="lg:col-span-6 p-gutter-xl flex flex-col justify-between gap-gutter-lg">
            <div className="flex flex-col gap-gutter-md">
              <div className="flex items-center gap-gutter-sm">
                <span className="inline-flex px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">فناوری</span>
                <span className="font-label text-label-md text-light-on-surface-variant">مقاله برگزیده</span>
              </div>
              <h2 className="font-headline text-headline-lg text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change text-balance">
                انقلاب پردازنده‌های نوری در محاسبات هوش مصنوعی نسل آینده
              </h2>
              <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
                جایگزینی فوتون‌ها به جای الکترون‌ها در تراشه‌های محاسباتی چگونه گلوگاه انتقال داده را برطرف می‌کند و مصرف انرژی مراکز داده را به یک‌دهم کاهش می‌دهد.
              </p>
            </div>

            <div className="flex items-center justify-between gap-gutter-md pt-gutter-md border-t border-light-outline-variant">
              <div className="flex items-center gap-gutter-sm">
                <img src={asset('images/authors/amirhossein-naderi.jpg')} alt="امیرحسین نادری" className="w-9 h-9 rounded-full object-cover border border-light-outline-variant" />
                <span className="font-label text-label-lg text-light-on-surface">امیرحسین نادری</span>
              </div>
              <div className="flex items-center gap-gutter-sm text-light-on-surface-variant font-label text-label-md tabular-nums">
                <span>۱۴ آذر ۱۴۰۵</span>
                <span aria-hidden="true">•</span>
                <span>۷ دقیقه مطالعه</span>
              </div>
            </div>
          </div>
        </a>
      </section>

      {/* 3-Column Grid of Technology Articles */}
      <section aria-label="مقالات دسته‌بندی فناوری" className="max-w-[1200px] mx-auto px-page-margin pb-section">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">

          {/* Tech Card 1 */}
          <a href="#tech-1" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change overflow-hidden flex flex-col h-full">
            <div className="aspect-[16/9] w-full overflow-hidden bg-light-surface-container">
              <img src={asset('images/editorial/modern-tram.jpg')} alt="تراموای شهری مدرن" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter" />
            </div>
            <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
              <div className="flex flex-col gap-gutter-sm">
                <span className="inline-flex self-start px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">فناوری</span>
                <h3 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change line-clamp-2 text-balance">
                  حمل‌ونقل هوشمند و آینده تردد پاک در کلان‌شهرهای جهان
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2 text-pretty">
                  مروری بر سامانه‌های یکپارچه ریلی و نقش داده‌های مکانی در کاهش ترافیک ساعات اوج.
                </p>
              </div>
              <div className="flex items-center justify-between text-light-on-surface-variant font-label text-label-md pt-gutter-sm border-t border-light-outline-variant tabular-nums">
                <span>امیرحسین نادری</span>
                <span>۱۳ آذر ۱۴۰۵</span>
              </div>
            </div>
          </a>

          {/* Tech Card 2 */}
          <a href="#tech-2" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change overflow-hidden flex flex-col h-full">
            <div className="aspect-[16/9] w-full overflow-hidden bg-light-surface-container">
              <img src={asset('images/editorial/solar-panels-field.jpg')} alt="صفحات خورشیدی در دشت آفتابی" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter" />
            </div>
            <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
              <div className="flex flex-col gap-gutter-sm">
                <span className="inline-flex self-start px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">فناوری</span>
                <h3 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change line-clamp-2 text-balance">
                  شبکه‌های هوشمند برق و مدیریت مصرف با یادگیری ماشین
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2 text-pretty">
                  چگونه الگوریتم‌های پیش‌بینی بار مصرف، پایداری نیروگاه‌های خورشیدی و بادی را تضمین می‌کنند.
                </p>
              </div>
              <div className="flex items-center justify-between text-light-on-surface-variant font-label text-label-md pt-gutter-sm border-t border-light-outline-variant tabular-nums">
                <span>کیوان مقصودی</span>
                <span>۹ آذر ۱۴۰۵</span>
              </div>
            </div>
          </a>

          {/* Tech Card 3 */}
          <a href="#tech-3" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change overflow-hidden flex flex-col h-full">
            <div className="aspect-[16/9] w-full overflow-hidden bg-light-surface-container">
              <img src={asset('images/editorial/observatory-dome.jpg')} alt="گنبد رصدخانه و تجهیزات نجومی" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter" />
            </div>
            <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
              <div className="flex flex-col gap-gutter-sm">
                <span className="inline-flex self-start px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">فناوری</span>
                <h3 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change line-clamp-2 text-balance">
                  حسگرهای اپتیکی دقیق در تلسکوپ‌های رصدی نسل جدید
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2 text-pretty">
                  پیشرفت‌های مهندسی اپتیک و نرم‌افزارهای حذف نویز جوی در تصویربرداری نجومی.
                </p>
              </div>
              <div className="flex items-center justify-between text-light-on-surface-variant font-label text-label-md pt-gutter-sm border-t border-light-outline-variant tabular-nums">
                <span>دکتر بهرام فرهادی</span>
                <span>۷ آذر ۱۴۰۵</span>
              </div>
            </div>
          </a>

          {/* Tech Card 4 */}
          <a href="#tech-4" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change overflow-hidden flex flex-col h-full">
            <div className="aspect-[16/9] w-full overflow-hidden bg-light-surface-container">
              <img src={asset('images/editorial/library-reading-hall.jpg')} alt="فضای مطالعه و کتاب‌های دیجیتال" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter" />
            </div>
            <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
              <div className="flex flex-col gap-gutter-sm">
                <span className="inline-flex self-start px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">فناوری</span>
                <h3 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change line-clamp-2 text-balance">
                  نمایشگرهای جوهر الکترونیک رنگی و آینده نشر دیجیتال
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2 text-pretty">
                  چرا فناوری کاغذ الکترونیک بدون نور پس‌زمینه دوباره توجه طراحان کتابخوان‌ها را جلب کرده است.
                </p>
              </div>
              <div className="flex items-center justify-between text-light-on-surface-variant font-label text-label-md pt-gutter-sm border-t border-light-outline-variant tabular-nums">
                <span>امیرحسین نادری</span>
                <span>۵ آذر ۱۴۰۵</span>
              </div>
            </div>
          </a>

          {/* Tech Card 5 */}
          <a href="#tech-5" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change overflow-hidden flex flex-col h-full">
            <div className="aspect-[16/9] w-full overflow-hidden bg-light-surface-container">
              <img src={asset('images/editorial/science-lab.jpg')} alt="تجهیزات آزمایشگاهی مدرن" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter" />
            </div>
            <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
              <div className="flex flex-col gap-gutter-sm">
                <span className="inline-flex self-start px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">فناوری</span>
                <h3 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change line-clamp-2 text-balance">
                  مدل‌های زبانی تخصصی در پژوهش‌های دارویی و پزشکی
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2 text-pretty">
                  چگونه هوش مصنوعی مولد سرعت کشف مولکول‌های جدید را از چند سال به چند ماه کاهش داده است.
                </p>
              </div>
              <div className="flex items-center justify-between text-light-on-surface-variant font-label text-label-md pt-gutter-sm border-t border-light-outline-variant tabular-nums">
                <span>دکتر بهرام فرهادی</span>
                <span>۱ آذر ۱۴۰۵</span>
              </div>
            </div>
          </a>

          {/* Tech Card 6 */}
          <a href="#tech-6" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change overflow-hidden flex flex-col h-full">
            <div className="aspect-[16/9] w-full overflow-hidden bg-light-surface-container">
              <img src={asset('images/editorial/coffee-notebook.jpg')} alt="میز کار مینیمال با دفترچه یادداشت" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter" />
            </div>
            <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
              <div className="flex flex-col gap-gutter-sm">
                <span className="inline-flex self-start px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">فناوری</span>
                <h3 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change line-clamp-2 text-balance">
                  نرم‌افزارهای متن‌باز و حفظ حریم خصوصی در ابزارهای روزمره
                </h3>
                <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2 text-pretty">
                  معرفی جایگزین‌های محلی و رمزنگاری‌شده برای یادداشت‌برداری، مدیریت وظایف و همگام‌سازی فایل‌ها.
                </p>
              </div>
              <div className="flex items-center justify-between text-light-on-surface-variant font-label text-label-md pt-gutter-sm border-t border-light-outline-variant tabular-nums">
                <span>امیرحسین نادری</span>
                <span>۲۸ آبان ۱۴۰۵</span>
              </div>
            </div>
          </a>

        </div>

        {/* Pagination (RTL mirrored arrows + Persian digits) */}
        <nav aria-label="صفحه‌بندی مقالات فناوری" className="mt-12 pt-gutter-xl border-t border-light-outline-variant flex items-center justify-center gap-gutter-sm tabular-nums">
          <button type="button" disabled={true} aria-label="صفحه قبلی" className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-light-outline-variant bg-light-surface-container-low text-light-on-surface-variant opacity-50 cursor-not-allowed">
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">chevron_right</span>
          </button>

          <a href="#page-1" aria-current="page" className="inline-flex items-center justify-center w-10 h-10 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg">۱</a>
          <a href="#page-2" className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors duration-state-change font-label text-label-lg">۲</a>
          <a href="#page-3" className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors duration-state-change font-label text-label-lg">۳</a>
          <a href="#page-4" className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors duration-state-change font-label text-label-lg">۴</a>

          <a href="#page-2" aria-label="صفحه بعدی" className="inline-flex items-center justify-center w-10 h-10 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors duration-state-change">
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">chevron_left</span>
          </a>
        </nav>
      </section>

    
    </main>
  )
}
