import { Link } from 'react-router-dom'
import { asset } from '../lib/assets'

export function AuthorsPage() {
  return (
    <main className="flex-1">


      {/* Page Header & Breadcrumb */}
      <section className="max-w-[1200px] mx-auto px-page-margin pt-10 pb-gutter-xl">
        <nav aria-label="مسیر صفحه" className="flex items-center gap-gutter-xs font-label text-label-md text-light-on-surface-variant mb-gutter-md">
          <Link to="/" className="hover:text-light-primary transition-colors duration-state-change">خانه</Link>
          <span aria-hidden="true">/</span>
          <span className="text-light-on-surface">نویسندگان</span>
        </nav>

        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface">
            نویسندگان
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            آشنایی با اعضای هیئت تحریریه، پژوهشگران و نویسندگان مهمان مجله نمونه که روایت‌های دقیق و تحلیلی را برای شما می‌نویسند.
          </p>
        </div>
      </section>

      {/* 12 Author Cards (4 columns) */}
      <section aria-label="فهرست نویسندگان" className="max-w-[1200px] mx-auto px-page-margin pb-section">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">

          {/* Author 1 */}
          <Link to="/authors/mahsa-rezaei" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(17,17,17,0.08)] hover:border-light-primary transition-[transform,box-shadow,border-color] duration-state-change p-gutter-lg flex flex-col items-center text-center justify-between gap-gutter-md h-full">
            <div className="flex flex-col items-center gap-gutter-sm">
              <img src={asset('images/authors/mahsa-rezaei.jpg')} alt="مهسا رضایی" className="w-20 h-20 rounded-full object-cover border border-light-outline-variant" />
              <div className="flex flex-col gap-0.5">
                <h2 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change">مهسا رضایی</h2>
                <span className="font-label text-label-md text-light-primary">سردبیر</span>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2 text-pretty">
                پژوهشگر حوزه فرهنگ، معماری معاصر و مطالعات فضای شهری در شهرهای ایران.
              </p>
            </div>
            <div className="w-full pt-gutter-sm border-t border-light-outline-variant flex items-center justify-center text-light-on-surface-variant font-label text-label-md tabular-nums">
              <span>۱۸ مقاله</span>
            </div>
          </Link>

          {/* Author 2 */}
          <Link to="/authors" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(17,17,17,0.08)] hover:border-light-primary transition-[transform,box-shadow,border-color] duration-state-change p-gutter-lg flex flex-col items-center text-center justify-between gap-gutter-md h-full">
            <div className="flex flex-col items-center gap-gutter-sm">
              <img src={asset('images/authors/amirhossein-naderi.jpg')} alt="امیرحسین نادری" className="w-20 h-20 rounded-full object-cover border border-light-outline-variant" />
              <div className="flex flex-col gap-0.5">
                <h2 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change">امیرحسین نادری</h2>
                <span className="font-label text-label-md text-light-primary">دبیر بخش فناوری</span>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2 text-pretty">
                تحلیل‌گر سخت‌افزارهای نوین، هوش مصنوعی و آینده زیرساخت‌های دیجیتال.
              </p>
            </div>
            <div className="w-full pt-gutter-sm border-t border-light-outline-variant flex items-center justify-center text-light-on-surface-variant font-label text-label-md tabular-nums">
              <span>۲۴ مقاله</span>
            </div>
          </Link>

          {/* Author 3 */}
          <Link to="/authors" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(17,17,17,0.08)] hover:border-light-primary transition-[transform,box-shadow,border-color] duration-state-change p-gutter-lg flex flex-col items-center text-center justify-between gap-gutter-md h-full">
            <div className="flex flex-col items-center gap-gutter-sm">
              <img src={asset('images/authors/bahram-farhadi.jpg')} alt="دکتر بهرام فرهادی" className="w-20 h-20 rounded-full object-cover border border-light-outline-variant" />
              <div className="flex flex-col gap-0.5">
                <h2 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change">دکتر بهرام فرهادی</h2>
                <span className="font-label text-label-md text-light-primary">دبیر بخش علم</span>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2 text-pretty">
                استاد فیزیک و نویسنده جستارهای علمی در حوزه اخترشناسی و زیست‌فناوری.
              </p>
            </div>
            <div className="w-full pt-gutter-sm border-t border-light-outline-variant flex items-center justify-center text-light-on-surface-variant font-label text-label-md tabular-nums">
              <span>۱۵ مقاله</span>
            </div>
          </Link>

          {/* Author 4 */}
          <Link to="/authors" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(17,17,17,0.08)] hover:border-light-primary transition-[transform,box-shadow,border-color] duration-state-change p-gutter-lg flex flex-col items-center text-center justify-between gap-gutter-md h-full">
            <div className="flex flex-col items-center gap-gutter-sm">
              <img src={asset('images/authors/negar-sharifi.jpg')} alt="نگار شریفی" className="w-20 h-20 rounded-full object-cover border border-light-outline-variant" />
              <div className="flex flex-col gap-0.5">
                <h2 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change">نگار شریفی</h2>
                <span className="font-label text-label-md text-light-primary">منتقد هنر و معماری</span>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2 text-pretty">
                معمار و سفرنامه‌نویس با تمرکز بر بوم‌گردی، اقلیم کویری و طراحی مینیمال.
              </p>
            </div>
            <div className="w-full pt-gutter-sm border-t border-light-outline-variant flex items-center justify-center text-light-on-surface-variant font-label text-label-md tabular-nums">
              <span>۲۱ مقاله</span>
            </div>
          </Link>

          {/* Author 5 */}
          <Link to="/authors" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(17,17,17,0.08)] hover:border-light-primary transition-[transform,box-shadow,border-color] duration-state-change p-gutter-lg flex flex-col items-center text-center justify-between gap-gutter-md h-full">
            <div className="flex flex-col items-center gap-gutter-sm">
              <img src={asset('images/authors/keyvan-maghsoudi.jpg')} alt="کیوان مقصودی" className="w-20 h-20 rounded-full object-cover border border-light-outline-variant" />
              <div className="flex flex-col gap-0.5">
                <h2 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change">کیوان مقصودی</h2>
                <span className="font-label text-label-md text-light-primary">تحلیل‌گر اقتصاد</span>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2 text-pretty">
                پژوهشگر اقتصاد انرژی، صنایع خلاق و توسعه پایدار در بازارهای منطقه‌ای.
              </p>
            </div>
            <div className="w-full pt-gutter-sm border-t border-light-outline-variant flex items-center justify-center text-light-on-surface-variant font-label text-label-md tabular-nums">
              <span>۱۶ مقاله</span>
            </div>
          </Link>

          {/* Author 6 */}
          <a href="#author-6" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(17,17,17,0.08)] hover:border-light-primary transition-[transform,box-shadow,border-color] duration-state-change p-gutter-lg flex flex-col items-center text-center justify-between gap-gutter-md h-full">
            <div className="flex flex-col items-center gap-gutter-sm">
              <img src={asset('images/authors/shirin-tehrani.jpg')} alt="دکتر شیرین تهرانی" className="w-20 h-20 rounded-full object-cover border border-light-outline-variant" />
              <div className="flex flex-col gap-0.5">
                <h2 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change">دکتر شیرین تهرانی</h2>
                <span className="font-label text-label-md text-light-primary">دبیر بخش سلامت</span>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2 text-pretty">
                پزشک و نویسنده علمی در زمینه بهداشت روان، خواب و علوم اعصاب رفتاری.
              </p>
            </div>
            <div className="w-full pt-gutter-sm border-t border-light-outline-variant flex items-center justify-center text-light-on-surface-variant font-label text-label-md tabular-nums">
              <span>۱۲ مقاله</span>
            </div>
          </a>

          {/* Author 7 */}
          <a href="#author-7" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(17,17,17,0.08)] hover:border-light-primary transition-[transform,box-shadow,border-color] duration-state-change p-gutter-lg flex flex-col items-center text-center justify-between gap-gutter-md h-full">
            <div className="flex flex-col items-center gap-gutter-sm">
              <img src={asset('images/authors/pouya-rastgar.jpg')} alt="پویا رستگار" className="w-20 h-20 rounded-full object-cover border border-light-outline-variant" />
              <div className="flex flex-col gap-0.5">
                <h2 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change">پویا رستگار</h2>
                <span className="font-label text-label-md text-light-primary">نویسنده مهمان</span>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2 text-pretty">
                شهرساز و پژوهشگر حمل‌ونقل پایدار و فضاهای عمومی پیاده‌محور.
              </p>
            </div>
            <div className="w-full pt-gutter-sm border-t border-light-outline-variant flex items-center justify-center text-light-on-surface-variant font-label text-label-md tabular-nums">
              <span>۹ مقاله</span>
            </div>
          </a>

          {/* Author 8 */}
          <a href="#author-8" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(17,17,17,0.08)] hover:border-light-primary transition-[transform,box-shadow,border-color] duration-state-change p-gutter-lg flex flex-col items-center text-center justify-between gap-gutter-md h-full">
            <div className="flex flex-col items-center gap-gutter-sm">
              <img src={asset('images/authors/parvin-bahrami.jpg')} alt="پروین بهرامی" className="w-20 h-20 rounded-full object-cover border border-light-outline-variant" />
              <div className="flex flex-col gap-0.5">
                <h2 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change">پروین بهرامی</h2>
                <span className="font-label text-label-md text-light-primary">منتقد ادبی</span>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2 text-pretty">
                مترجم و منتقد ادبیات معاصر فارسی و جهان با تمرکز بر رمان و جستارنویسی.
              </p>
            </div>
            <div className="w-full pt-gutter-sm border-t border-light-outline-variant flex items-center justify-center text-light-on-surface-variant font-label text-label-md tabular-nums">
              <span>۲۷ مقاله</span>
            </div>
          </a>

          {/* Author 9 */}
          <a href="#author-9" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(17,17,17,0.08)] hover:border-light-primary transition-[transform,box-shadow,border-color] duration-state-change p-gutter-lg flex flex-col items-center text-center justify-between gap-gutter-md h-full">
            <div className="flex flex-col items-center gap-gutter-sm">
              <img src={asset('images/authors/sina-momeni.jpg')} alt="سینا مومنی" className="w-20 h-20 rounded-full object-cover border border-light-outline-variant" />
              <div className="flex flex-col gap-0.5">
                <h2 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change">سینا مومنی</h2>
                <span className="font-label text-label-md text-light-primary">عکاس و سفرنامه‌نویس</span>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2 text-pretty">
                عکاس مستند و گزارشگر مسیرهای کمتر دیده‌شده طبیعت و روستاهای ایران.
              </p>
            </div>
            <div className="w-full pt-gutter-sm border-t border-light-outline-variant flex items-center justify-center text-light-on-surface-variant font-label text-label-md tabular-nums">
              <span>۱۱ مقاله</span>
            </div>
          </a>

          {/* Author 10 */}
          <a href="#author-10" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(17,17,17,0.08)] hover:border-light-primary transition-[transform,box-shadow,border-color] duration-state-change p-gutter-lg flex flex-col items-center text-center justify-between gap-gutter-md h-full">
            <div className="flex flex-col items-center gap-gutter-sm">
              <img src={asset('images/authors/niloufar-asadi.jpg')} alt="نیلوفر اسدی" className="w-20 h-20 rounded-full object-cover border border-light-outline-variant" />
              <div className="flex flex-col gap-0.5">
                <h2 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change">نیلوفر اسدی</h2>
                <span className="font-label text-label-md text-light-primary">پژوهشگر هوش مصنوعی</span>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2 text-pretty">
                متخصص اخلاق فناوری، مدل‌های زبانی فارسی و حریم خصوصی داده‌ها.
              </p>
            </div>
            <div className="w-full pt-gutter-sm border-t border-light-outline-variant flex items-center justify-center text-light-on-surface-variant font-label text-label-md tabular-nums">
              <span>۱۴ مقاله</span>
            </div>
          </a>

          {/* Author 11 */}
          <a href="#author-11" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(17,17,17,0.08)] hover:border-light-primary transition-[transform,box-shadow,border-color] duration-state-change p-gutter-lg flex flex-col items-center text-center justify-between gap-gutter-md h-full">
            <div className="flex flex-col items-center gap-gutter-sm">
              <img src={asset('images/authors/farhad-kiani.jpg')} alt="فرهاد کیانی" className="w-20 h-20 rounded-full object-cover border border-light-outline-variant" />
              <div className="flex flex-col gap-0.5">
                <h2 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change">فرهاد کیانی</h2>
                <span className="font-label text-label-md text-light-primary">نویسنده مهمان</span>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2 text-pretty">
                تاریخ‌پژوه و روزنامه‌نگار فرهنگی در زمینه تاریخ معاصر مطبوعات و نشر.
              </p>
            </div>
            <div className="w-full pt-gutter-sm border-t border-light-outline-variant flex items-center justify-center text-light-on-surface-variant font-label text-label-md tabular-nums">
              <span>۸ مقاله</span>
            </div>
          </a>

          {/* Author 12 */}
          <a href="#author-12" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(17,17,17,0.08)] hover:border-light-primary transition-[transform,box-shadow,border-color] duration-state-change p-gutter-lg flex flex-col items-center text-center justify-between gap-gutter-md h-full">
            <div className="flex flex-col items-center gap-gutter-sm">
              <img src={asset('images/authors/sara-kazemi.jpg')} alt="سارا کاظمی" className="w-20 h-20 rounded-full object-cover border border-light-outline-variant" />
              <div className="flex flex-col gap-0.5">
                <h2 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change">سارا کاظمی</h2>
                <span className="font-label text-label-md text-light-primary">دبیر سبک زندگی</span>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant line-clamp-2 text-pretty">
                طراح داخلی و نویسنده یادداشت‌هایی درباره زندگی آرام، کار عمیق و مینیمالیسم.
              </p>
            </div>
            <div className="w-full pt-gutter-sm border-t border-light-outline-variant flex items-center justify-center text-light-on-surface-variant font-label text-label-md tabular-nums">
              <span>۱۳ مقاله</span>
            </div>
          </a>

        </div>
      </section>

    
    </main>
  )
}
