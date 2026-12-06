import { Link } from 'react-router-dom'
import { asset } from '../lib/assets'

export function ArticleDetailPage() {
  return (
    <main className="flex-1">

      <article>

        {/* 2. Article Header (Centered, max-width 760px) */}
        <header className="max-w-[760px] mx-auto px-page-margin pt-12 pb-gutter-xl text-center flex flex-col items-center gap-gutter-md">
          <span className="inline-flex px-3.5 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">فرهنگ و معماری</span>

          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance">
            بازخوانی فضای شهری تهران؛<br />از معماری آجری تا موزه‌های معاصر
          </h1>

          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-2xl">
            چگونه معماران نسل جدید با الهام از هندسه بومی و مصالح طبیعی، فضاهای فرهنگی آرام و ماندگاری در دل کلان‌شهرهای پرشتاب امروز خلق می‌کنند.
          </p>

          {/* Meta Row */}
          <div className="flex flex-wrap items-center justify-center gap-gutter-md pt-gutter-sm text-light-on-surface-variant font-label text-label-md tabular-nums">
            <div className="flex items-center gap-gutter-sm">
              <img src={asset('images/authors/mahsa-rezaei.jpg')} alt="مهسا رضایی" className="w-9 h-9 rounded-full object-cover border border-light-outline-variant" />
              <span className="font-label text-label-lg text-light-on-surface">مهسا رضایی</span>
            </div>
            <span aria-hidden="true">•</span>
            <span>۱۵ آذر ۱۴۰۵</span>
            <span aria-hidden="true">•</span>
            <span className="inline-flex items-center gap-1.5">
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">schedule</span>
              ۸ دقیقه مطالعه
            </span>
          </div>
        </header>

        {/* 3. Wide Cover Image with Caption */}
        <figure className="max-w-[1040px] mx-auto px-page-margin pb-section">
          <div className="aspect-[16/9] w-full rounded-md overflow-hidden bg-light-surface-container border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)]">
            <img src={asset('images/editorial/hero-architecture-travertine.jpg')} alt="نمای معماری مدرن با طاق‌های سنگ تراورتن و نور طبیعی خورشید" className="w-full h-full object-cover" />
          </div>
          <figcaption className="mt-gutter-sm text-center font-label text-label-md text-light-on-surface-variant">
            طاق‌های سنگی و بازی نور طبیعی در یکی از مراکز فرهنگی نوساز در مرکز تهران — عکس از آرشیو مجله نمونه
          </figcaption>
        </figure>

        {/* 4. Body Area with 3 Zones: Sticky Share (Right) | 720px Article Body (Center) | Sticky TOC (Left) */}
        <div className="max-w-[1200px] mx-auto px-page-margin pb-section">
          <div className="grid grid-cols-1 lg:grid-cols-[72px_minmax(0,720px)_1fr] gap-gutter-xl items-start">

            {/* Zone 1 (Right in RTL): Sticky Share Column */}
            <aside aria-label="اشتراک‌گذاری مقاله" className="hidden lg:flex flex-col items-center gap-gutter-sm sticky top-24 pt-2">
              <span className="font-label text-label-md text-light-on-surface-variant mb-1">اشتراک</span>

              <button type="button" aria-label="کپی پیوند مقاله" className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:border-light-primary hover:text-light-primary transition-colors duration-state-change">
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">link</span>
              </button>

              <button type="button" aria-label="اشتراک‌گذاری در تلگرام" className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:border-light-primary hover:text-light-primary transition-colors duration-state-change">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M21 5L2 12.5l7 1.5M21 5l-2.5 15L9 14M21 5L9 14m0 0v5l3.5-3.5"></path>
                </svg>
              </button>

              <button type="button" aria-label="اشتراک‌گذاری در واتساپ" className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:border-light-primary hover:text-light-primary transition-colors duration-state-change">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21"></path>
                  <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1"></path>
                </svg>
              </button>

              <button type="button" aria-label="اشتراک‌گذاری در ایکس" className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface-variant hover:border-light-primary hover:text-light-primary transition-colors duration-state-change">
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M4 4l16 16M20 4L4 20"></path>
                </svg>
              </button>
            </aside>

            {/* Zone 2 (Center): 720px Article Body */}
            <div className="w-full max-w-[720px] mx-auto flex flex-col gap-gutter-lg">

              <p className="font-body text-article-body text-light-on-surface text-pretty">
                در دهه‌های اخیر، سیمای شهر تهران بیش از هر زمان دیگری دستخوش دگرگونی‌های شتابان شده است. میان انبوه برج‌های شیشه‌ای و بزرگراه‌های پرترافیک، جریان تازه‌ای در معماری معاصر ایران شکل گرفته که می‌کوشد با بازگشت به مصالح بومی، نسبت میان انسان، نور طبیعی و سکوت شهری را بازتعریف کند. این جریان نه از سر نوستالژی، بلکه در پاسخ به نیاز روزافزون شهروندان به فضاهای فرهنگی آرام و معنادار پدید آمده است.
              </p>

              <h2 id="sec-brick-heritage" className="font-headline text-headline-md text-light-on-surface pt-gutter-md text-balance">
                بازگشت به آجر و سنگ؛ از تزیین تا ساختار
              </h2>

              <p className="font-body text-article-body text-light-on-surface text-pretty">
                آجر و سنگ تراورتن برای سده‌ها مصالح اصلی معماری فلات ایران بوده‌اند، اما در معماری معاصر کاربرد آن‌ها از یک لایه تزیینی صرف فراتر رفته است. معماران امروز از چیدمان‌های هندسی آجر برای کنترل تابش تند آفتاب، ایجاد تهویه طبیعی و ساخت پوسته‌هایی استفاده می‌کنند که در طول روز با حرکت خورشید، سایه‌روشن‌های متفاوتی را بر دیوارهای داخلی می‌تابانند.
              </p>

              {/* Styled Pull-Quote */}
              <blockquote className="my-gutter-sm pr-gutter-lg border-r-4 border-light-primary bg-light-surface-container-low rounded-l-md py-gutter-md pl-gutter-md">
                <p className="font-headline text-headline-sm text-light-on-surface text-pretty">
                  «معماری ماندگار زمانی شکل می‌گیرد که مصالح بومی نه برای تقلید از گذشته، بلکه برای پاسخ به نیازهای زیستی و فرهنگی انسان امروز به کار گرفته شوند.»
                </p>
                <footer className="mt-gutter-sm font-label text-label-md text-light-on-surface-variant">
                  — دکتر بهرام فرهادی، پژوهشگر تاریخ معماری معاصر
                </footer>
              </blockquote>

              <h2 id="sec-courtyard-revival" className="font-headline text-headline-md text-light-on-surface pt-gutter-md text-balance">
                احیای حیاط مرکزی در موزه‌ها و گالری‌های شهری
              </h2>

              <p className="font-body text-article-body text-light-on-surface text-pretty">
                یکی از شاخص‌ترین الگوهای طراحی در مراکز فرهنگی تازه تأسیس تهران، بازخوانی حیاط مرکزی به مثابه یک آستانه میان هیاهوی خیابان و آرامش فضای نمایشگاهی است. بازدیدکننده پیش از ورود به سالن‌های اصلی، از دالانی نیمه‌سایه عبور می‌کند و در فضایی باز با حوضی کم‌عمق و درختان بومی مکث می‌کند؛ مکثی که تجربه تماشای اثر هنری را عمیق‌تر می‌سازد.
              </p>

              {/* Inline Image with Caption */}
              <figure className="my-gutter-sm">
                <div className="aspect-[16/9] w-full rounded-md overflow-hidden bg-light-surface-container border border-light-outline-variant">
                  <img src={asset('images/editorial/contemporary-courtyard.jpg')} alt="حیاط مرکزی معاصر با دیوارهای آجری و حوض آب کم‌عمق" className="w-full h-full object-cover" />
                </div>
                <figcaption className="mt-gutter-sm font-label text-label-md text-light-on-surface-variant">
                  ترکیب آجر، سنگ و آب در حیاط مرکزی یکی از گالری‌های مستقل محله کریم‌خان
                </figcaption>
              </figure>

              <h3 id="sec-design-principles" className="font-headline text-headline-sm text-light-on-surface pt-gutter-sm text-balance">
                چهار اصل کلیدی در طراحی فضاهای فرهنگی جدید
              </h3>

              <p className="font-body text-article-body text-light-on-surface text-pretty">
                بررسی پروژه‌های شاخص دهه اخیر نشان می‌دهد که طراحان موفق در ایجاد پیوند میان معماری و زندگی روزمره شهروندان، بر چند اصل مشترک تکیه کرده‌اند:
              </p>

              <ul className="list-disc pr-6 flex flex-col gap-gutter-sm font-body text-article-body text-light-on-surface">
                <li>بهره‌گیری حداکثری از نور طبیعی غیرمستقیم برای حفظ آثار هنری و کاهش مصرف انرژی</li>
                <li>گشودن همکف بنا به روی پیاده‌رو و ایجاد فضاهای عمومی رایگان مانند کتاب‌فروشی و کافه</li>
                <li>استفاده از مصالح مقاوم در برابر اقلیم خشک و آلودگی هوا بدون نیاز به نگهداری پرهزینه</li>
                <li>طراحی انعطاف‌پذیر سالن‌ها برای میزبانی هم‌زمان نمایشگاه‌ها، نشست‌های نقد و کارگاه‌های آموزشی</li>
              </ul>

              <h2 id="sec-future-city" className="font-headline text-headline-md text-light-on-surface pt-gutter-md text-balance">
                آینده فضای عمومی؛ از بناهای تک‌افتاده تا شبکه فرهنگی
              </h2>

              <p className="font-body text-article-body text-light-on-surface text-pretty">
                تغییر واقعی زمانی رخ می‌دهد که این فضاهای فرهنگی به جای جزیره‌هایی جداافتاده، به شبکه‌ای پیوسته در بافت محلات تبدیل شوند. پیوند میان موزه‌های کوچک، کتابخانه‌های محلی و مسیرهای پیاده‌روی امن می‌تواند کیفیت زیست شهری را در کلان‌شهری مانند تهران به‌طور ملموسی ارتقا دهد و معماری را دوباره به گفت‌وگویی زنده با شهروندان بازگرداند.
              </p>

              {/* Tags Row */}
              <div className="pt-gutter-lg mt-gutter-md border-t border-light-outline-variant flex flex-wrap items-center gap-gutter-sm">
                <span className="font-label text-label-md text-light-on-surface-variant ml-2">برچسب‌ها:</span>
                <a href="#tag-architecture" className="inline-flex px-3 py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors duration-state-change font-label text-label-md">معماری معاصر</a>
                <a href="#tag-tehran" className="inline-flex px-3 py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors duration-state-change font-label text-label-md">تهران</a>
                <a href="#tag-urban" className="inline-flex px-3 py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors duration-state-change font-label text-label-md">فضای شهری</a>
                <a href="#tag-heritage" className="inline-flex px-3 py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors duration-state-change font-label text-label-md">میراث فرهنگی</a>
                <a href="#tag-sustainable" className="inline-flex px-3 py-1 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors duration-state-change font-label text-label-md">طراحی پایدار</a>
              </div>

              {/* Author Box */}
              <section aria-label="درباره نویسنده" className="mt-gutter-md bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] p-gutter-lg flex flex-col sm:flex-row items-start sm:items-center gap-gutter-lg">
                <img src={asset('images/authors/mahsa-rezaei.jpg')} alt="مهسا رضایی" className="w-20 h-20 rounded-full object-cover border border-light-outline-variant shrink-0" />
                <div className="flex flex-col gap-gutter-xs flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                    <div>
                      <h3 className="font-headline text-title-md text-light-on-surface">مهسا رضایی</h3>
                      <p className="font-label text-label-md text-light-on-surface-variant">سردبیر فرهنگ و هنر</p>
                    </div>
                    <a href="#author-articles" className="inline-flex items-center gap-1 font-label text-label-lg text-light-primary hover:opacity-80 transition-opacity duration-state-change">
                      <span>مشاهده مقالات نویسنده</span>
                      <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_back</span>
                    </a>
                  </div>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty pt-1">
                    روزنامه‌نگار و پژوهشگر حوزه فرهنگ، معماری معاصر و مطالعات شهری. طی ده سال گذشته یادداشت‌ها و گزارش‌های تحلیلی متعددی درباره تحولات فضای عمومی شهرهای ایران منتشر کرده است.
                  </p>
                </div>
              </section>

            </div>

            {/* Zone 3 (Left in RTL): Sticky Table of Contents */}
            <aside aria-label="فهرست مطالب" className="hidden lg:block sticky top-24 pt-2">
              <div className="bg-light-surface-container-low rounded-md border border-light-outline-variant p-gutter-md flex flex-col gap-gutter-sm">
                <h2 className="font-headline text-label-lg text-light-on-surface pb-2 border-b border-light-outline-variant">
                  فهرست مطالب
                </h2>
                <nav className="flex flex-col gap-gutter-xs">
                  <a href="#sec-brick-heritage" className="font-label text-label-lg text-light-primary border-r-2 border-light-primary pr-3 py-1">
                    بازگشت به آجر و سنگ؛ از تزیین تا ساختار
                  </a>
                  <a href="#sec-courtyard-revival" className="font-body text-body-md text-light-on-surface-variant hover:text-light-on-surface border-r-2 border-transparent pr-3 py-1 transition-colors duration-state-change">
                    احیای حیاط مرکزی در موزه‌ها و گالری‌های شهری
                  </a>
                  <a href="#sec-design-principles" className="font-body text-body-md text-light-on-surface-variant hover:text-light-on-surface border-r-2 border-transparent pr-5 py-1 transition-colors duration-state-change">
                    چهار اصل کلیدی در طراحی فضاهای فرهنگی
                  </a>
                  <a href="#sec-future-city" className="font-body text-body-md text-light-on-surface-variant hover:text-light-on-surface border-r-2 border-transparent pr-3 py-1 transition-colors duration-state-change">
                    آینده فضای عمومی و شبکه فرهنگی
                  </a>
                </nav>
              </div>
            </aside>

          </div>
        </div>

      </article>

      {/* Divider */}
      <div className="max-w-[1200px] mx-auto px-page-margin">
        <hr className="border-light-outline-variant" />
      </div>

      {/* 5. Related Articles Section (4 cards) */}
      <section aria-labelledby="related-articles-heading" className="max-w-[1200px] mx-auto px-page-margin py-section">
        <div className="flex items-center justify-between gap-gutter-md mb-gutter-xl">
          <h2 id="related-articles-heading" className="font-headline text-headline-md text-light-on-surface">
            مقالات مرتبط
          </h2>
          <Link to="/articles" className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary hover:opacity-80 transition-opacity duration-state-change">
            <span>مشاهده همه مقالات</span>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_back</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">
          {/* Related 1 */}
          <a href="#related-1" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change overflow-hidden flex flex-col h-full">
            <div className="aspect-[16/9] w-full overflow-hidden bg-light-surface-container">
              <img src={asset('images/editorial/concrete-clay-stairs.jpg')} alt="پله‌های بتنی و دیوار سفالی در نور آفتاب" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter" />
            </div>
            <div className="p-gutter-md flex flex-col justify-between gap-gutter-md flex-1">
              <div className="flex flex-col gap-gutter-sm">
                <span className="inline-flex self-start px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">هنر</span>
                <h3 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change text-balance">
                  مینیمالیسم در معماری معاصر؛ گفت‌وگو با طراحان جوان
                </h3>
              </div>
              <div className="flex items-center justify-between text-light-on-surface-variant font-label text-label-md pt-gutter-sm border-t border-light-outline-variant tabular-nums">
                <span>نگار شریفی</span>
                <span>۸ آذر ۱۴۰۵</span>
              </div>
            </div>
          </a>

          {/* Related 2 */}
          <a href="#related-2" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change overflow-hidden flex flex-col h-full">
            <div className="aspect-[16/9] w-full overflow-hidden bg-light-surface-container">
              <img src={asset('images/editorial/yazd-badgirs-sunset.jpg')} alt="بادگیرهای یزد در ساعت طلایی غروب" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter" />
            </div>
            <div className="p-gutter-md flex flex-col justify-between gap-gutter-md flex-1">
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
          </a>

          {/* Related 3 */}
          <a href="#related-3" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change overflow-hidden flex flex-col h-full">
            <div className="aspect-[16/9] w-full overflow-hidden bg-light-surface-container">
              <img src={asset('images/editorial/library-reading-hall.jpg')} alt="سالن مطالعه کتابخانه با نور خورشید" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter" />
            </div>
            <div className="p-gutter-md flex flex-col justify-between gap-gutter-md flex-1">
              <div className="flex flex-col gap-gutter-sm">
                <span className="inline-flex self-start px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">فرهنگ</span>
                <h3 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change text-balance">
                  بازگشت به خواندن عمیق در عصر پیام‌های کوتاه
                </h3>
              </div>
              <div className="flex items-center justify-between text-light-on-surface-variant font-label text-label-md pt-gutter-sm border-t border-light-outline-variant tabular-nums">
                <span>مهسا رضایی</span>
                <span>۱۲ آذر ۱۴۰۵</span>
              </div>
            </div>
          </a>

          {/* Related 4 */}
          <a href="#related-4" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change overflow-hidden flex flex-col h-full">
            <div className="aspect-[16/9] w-full overflow-hidden bg-light-surface-container">
              <img src={asset('images/editorial/pottery-atelier.jpg')} alt="کارگاه مجسمه‌سازی و سفال" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter" />
            </div>
            <div className="p-gutter-md flex flex-col justify-between gap-gutter-md flex-1">
              <div className="flex flex-col gap-gutter-sm">
                <span className="inline-flex self-start px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">هنر</span>
                <h3 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change text-balance">
                  جایگاه صنایع دستی و سفالگری معاصر در اقتصاد خلاق
                </h3>
              </div>
              <div className="flex items-center justify-between text-light-on-surface-variant font-label text-label-md pt-gutter-sm border-t border-light-outline-variant tabular-nums">
                <span>کیوان مقصودی</span>
                <span>۴ آذر ۱۴۰۵</span>
              </div>
            </div>
          </a>
        </div>
      </section>

    
    </main>
  )
}
