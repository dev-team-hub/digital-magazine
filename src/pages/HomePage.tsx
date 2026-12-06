import { Link } from 'react-router-dom'
import { asset } from '../lib/assets'

export function HomePage() {
  return (
    <main className="flex-1">


      {/* 2. Featured Area */}
      <section aria-label="مقالات برگزیده" className="max-w-[1200px] mx-auto px-page-margin pt-gutter-xl pb-section">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg items-stretch">

          {/* Large Featured Article Card (Right 2/3 in RTL) */}
          <div className="lg:col-span-8">
            {/* COMPONENT: card-featured-hero */}
            <Link to="/articles/tehran-urban-space" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change ease-state-change overflow-hidden flex flex-col h-full">
              <div className="aspect-[16/9] w-full overflow-hidden bg-light-surface-container">
                <img src={asset('images/editorial/hero-architecture-travertine.jpg')} alt="نمای معماری مدرن با سنگ تراورتن و نور طبیعی خورشید" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter" />
              </div>
              <div className="p-gutter-xl flex flex-col justify-between gap-gutter-lg flex-1">
                <div className="flex flex-col gap-gutter-md">
                  <span className="inline-flex self-start px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">فرهنگ و معماری</span>
                  <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change text-balance">
                    بازخوانی فضای شهری تهران؛ از معماری آجری تا موزه‌های معاصر
                  </h1>
                  <p className="font-body text-body-lg text-light-on-surface-variant text-pretty max-w-prose">
                    چگونه معماران نسل جدید با الهام از هندسه بومی و مصالح طبیعی، فضاهای فرهنگی آرام و ماندگاری در دل کلان‌شهرهای پرشتاب امروز خلق می‌کنند.
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-gutter-md pt-gutter-md border-t border-light-outline-variant">
                  <div className="flex items-center gap-gutter-sm">
                    <img src={asset('images/authors/mahsa-rezaei.jpg')} alt="مهسا رضایی" className="w-10 h-10 rounded-full object-cover border border-light-outline-variant" />
                    <div className="flex flex-col">
                      <span className="font-label text-label-lg text-light-on-surface">مهسا رضایی</span>
                      <span className="font-label text-label-md text-light-on-surface-variant">سردبیر فرهنگ و هنر</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-gutter-md text-light-on-surface-variant font-label text-label-md tabular-nums">
                    <span>۱۵ آذر ۱۴۰۵</span>
                    <span aria-hidden="true">•</span>
                    <span className="inline-flex items-center gap-1.5">
                      <span className="material-symbols-outlined text-[16px]" aria-hidden="true">schedule</span>
                      ۸ دقیقه مطالعه
                    </span>
                  </div>
                </div>
              </div>
            </Link>
          </div>

          {/* Column of 3 Smaller Featured Items (Left 1/3 in RTL) */}
          <div className="lg:col-span-4 flex flex-col justify-between gap-gutter-md">
            {/* Small Featured 1 */}
            <Link to="/articles" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change p-gutter-md flex gap-gutter-md items-start flex-1">
              <img src={asset('images/editorial/chip-optical-prism.jpg')} alt="تراشه پردازنده مدرن و منشور شیشه‌ای" className="w-24 h-24 rounded-sm object-cover shrink-0 bg-light-surface-container" />
              <div className="flex flex-col justify-between gap-gutter-xs flex-1 h-full">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="inline-flex self-start px-2.5 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">فناوری</span>
                  <h2 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change text-balance">
                    انقلاب پردازنده‌های نوری در محاسبات هوش مصنوعی
                  </h2>
                </div>
                <div className="flex items-center gap-gutter-sm text-light-on-surface-variant font-label text-label-md tabular-nums pt-1">
                  <span>۱۴ آذر ۱۴۰۵</span>
                  <span aria-hidden="true">•</span>
                  <span>۵ دقیقه</span>
                </div>
              </div>
            </Link>

            {/* Small Featured 2 */}
            <Link to="/articles" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change p-gutter-md flex gap-gutter-md items-start flex-1">
              <img src={asset('images/editorial/manuscripts-pottery.jpg')} alt="سفال‌های سنتی ایرانی و نسخه‌های خطی" className="w-24 h-24 rounded-sm object-cover shrink-0 bg-light-surface-container" />
              <div className="flex flex-col justify-between gap-gutter-xs flex-1 h-full">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="inline-flex self-start px-2.5 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">فرهنگ</span>
                  <h2 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change text-balance">
                    دیجیتالی‌سازی نسخه‌های خطی و میراث مکتوب
                  </h2>
                </div>
                <div className="flex items-center gap-gutter-sm text-light-on-surface-variant font-label text-label-md tabular-nums pt-1">
                  <span>۱۳ آذر ۱۴۰۵</span>
                  <span aria-hidden="true">•</span>
                  <span>۶ دقیقه</span>
                </div>
              </div>
            </Link>

            {/* Small Featured 3 */}
            <Link to="/articles" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change p-gutter-md flex gap-gutter-md items-start flex-1">
              <img src={asset('images/editorial/observatory-dome.jpg')} alt="گنبد رصدخانه در آسمان گرگ‌ومیش" className="w-24 h-24 rounded-sm object-cover shrink-0 bg-light-surface-container" />
              <div className="flex flex-col justify-between gap-gutter-xs flex-1 h-full">
                <div className="flex flex-col gap-gutter-xs">
                  <span className="inline-flex self-start px-2.5 py-0.5 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">علم</span>
                  <h2 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change text-balance">
                    پژوهش‌های تازه رصدخانه ملی در شناخت سیارات فراخورشیدی
                  </h2>
                </div>
                <div className="flex items-center gap-gutter-sm text-light-on-surface-variant font-label text-label-md tabular-nums pt-1">
                  <span>۱۱ آذر ۱۴۰۵</span>
                  <span aria-hidden="true">•</span>
                  <span>۷ دقیقه</span>
                </div>
              </div>
            </Link>
          </div>

        </div>
      </section>

      {/* Divider */}
      <div className="max-w-[1200px] mx-auto px-page-margin">
        <hr className="border-light-outline-variant" />
      </div>

      {/* 3. Latest Issue Section */}
      <section id="issues" aria-labelledby="latest-issue-heading" className="max-w-[1200px] mx-auto px-page-margin py-section">
        <div className="bg-light-surface-container-low rounded-md border border-light-outline-variant p-gutter-xl md:p-12 grid grid-cols-1 md:grid-cols-12 gap-gutter-xl items-center">
          {/* Magazine Cover with slight 3D shadow */}
          <div className="md:col-span-4 flex justify-center">
            <div className="relative w-60 aspect-[3/4] rounded-md overflow-hidden bg-light-surface-container-lowest border border-light-outline-variant shadow-[14px_18px_36px_rgba(17,17,17,0.16),-3px_0_8px_rgba(17,17,17,0.06)]">
              <img src={asset('images/covers/cover-issue-12.jpg')} alt="جلد شماره ۱۲ مجله نمونه" className="w-full h-full object-cover" />
            </div>
          </div>

          {/* Issue Details & CTAs */}
          <div className="md:col-span-8 flex flex-col items-start gap-gutter-md">
            <div className="flex items-center gap-gutter-sm">
              <span className="inline-flex px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">شماره ۱۲</span>
              <span className="font-label text-label-md text-light-on-surface-variant">ویژه‌نامه پاییز ۱۴۰۵</span>
            </div>

            <h2 id="latest-issue-heading" className="font-headline text-headline-lg text-light-on-surface text-balance">
              آخرین شماره مجله
            </h2>

            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              در شماره دوازدهم مجله نمونه، پرونده‌ای ویژه درباره نسبت انسان معاصر با هوش مصنوعی، آینده نشر دیجیتال و تحولات معماری پایدار در شهرهای ایران گشوده‌ایم. این شماره شامل ۱۲ مقاله تحلیلی و گفت‌وگوهای اختصاصی است.
            </p>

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

      {/* 4. Latest Articles (3-column grid of 9 cards) */}
      <section id="articles" aria-labelledby="latest-articles-heading" className="max-w-[1200px] mx-auto px-page-margin py-section">
        <div className="flex items-baseline justify-between gap-gutter-md mb-gutter-xl">
          <h2 id="latest-articles-heading" className="font-headline text-headline-lg text-light-on-surface">
            تازه‌ترین مقالات
          </h2>
          <Link to="/articles" className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary hover:opacity-80 transition-opacity duration-state-change">
            <span>مشاهده همه مقالات</span>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_back</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-gutter-lg items-stretch">
          {/* Article 1 */}
          <Link to="/articles/tehran-urban-space" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change overflow-hidden flex flex-col h-full">
            <div className="aspect-[16/9] w-full overflow-hidden bg-light-surface-container">
              <img src={asset('images/editorial/modern-tram.jpg')} alt="تراموای شهری مدرن" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter" />
            </div>
            <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
              <div className="flex flex-col gap-gutter-sm">
                <span className="inline-flex self-start px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">فناوری</span>
                <h3 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change text-balance">
                  حمل‌ونقل هوشمند و آینده تردد پاک در کلان‌شهرها
                </h3>
              </div>
              <div className="flex items-center justify-between text-light-on-surface-variant font-label text-label-md pt-gutter-sm border-t border-light-outline-variant tabular-nums">
                <span>امیرحسین نادری</span>
                <span>۱۳ آذر ۱۴۰۵</span>
              </div>
            </div>
          </Link>

          {/* Article 2 */}
          <Link to="/articles" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change overflow-hidden flex flex-col h-full">
            <div className="aspect-[16/9] w-full overflow-hidden bg-light-surface-container">
              <img src={asset('images/editorial/library-reading-hall.jpg')} alt="سالن مطالعه کتابخانه با نور خورشید" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter" />
            </div>
            <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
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
          </Link>

          {/* Article 3 */}
          <Link to="/articles" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change overflow-hidden flex flex-col h-full">
            <div className="aspect-[16/9] w-full overflow-hidden bg-light-surface-container">
              <img src={asset('images/editorial/science-lab.jpg')} alt="آزمایشگاه علمی مدرن" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter" />
            </div>
            <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
              <div className="flex flex-col gap-gutter-sm">
                <span className="inline-flex self-start px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">علم</span>
                <h3 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change text-balance">
                  دستاوردهای تازه زیست‌فناوری در درمان بیماری‌های ژنتیکی
                </h3>
              </div>
              <div className="flex items-center justify-between text-light-on-surface-variant font-label text-label-md pt-gutter-sm border-t border-light-outline-variant tabular-nums">
                <span>دکتر بهرام فرهادی</span>
                <span>۱۰ آذر ۱۴۰۵</span>
              </div>
            </div>
          </Link>

          {/* Article 4 */}
          <Link to="/articles" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change overflow-hidden flex flex-col h-full">
            <div className="aspect-[16/9] w-full overflow-hidden bg-light-surface-container">
              <img src={asset('images/editorial/concrete-clay-stairs.jpg')} alt="پله‌های بتنی و دیوار سفالی در نور آفتاب" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter" />
            </div>
            <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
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
          </Link>

          {/* Article 5 */}
          <Link to="/articles" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change overflow-hidden flex flex-col h-full">
            <div className="aspect-[16/9] w-full overflow-hidden bg-light-surface-container">
              <img src={asset('images/editorial/yazd-badgirs-sunset.jpg')} alt="بادگیرهای یزد در ساعت طلایی غروب" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter" />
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

          {/* Article 6 */}
          <Link to="/articles" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change overflow-hidden flex flex-col h-full">
            <div className="aspect-[16/9] w-full overflow-hidden bg-light-surface-container">
              <img src={asset('images/editorial/pottery-atelier.jpg')} alt="کارگاه مجسمه‌سازی و سفال" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter" />
            </div>
            <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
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
          </Link>

          {/* Article 7 */}
          <Link to="/articles" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change overflow-hidden flex flex-col h-full">
            <div className="aspect-[16/9] w-full overflow-hidden bg-light-surface-container">
              <img src={asset('images/editorial/coffee-notebook.jpg')} alt="فنجان قهوه و دفترچه یادداشت" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter" />
            </div>
            <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
              <div className="flex flex-col gap-gutter-sm">
                <span className="inline-flex self-start px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">سبک زندگی</span>
                <h3 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change text-balance">
                  آیین‌های صبحگاهی و هنر تمرکز در محیط کار دورکار
                </h3>
              </div>
              <div className="flex items-center justify-between text-light-on-surface-variant font-label text-label-md pt-gutter-sm border-t border-light-outline-variant tabular-nums">
                <span>مهسا رضایی</span>
                <span>۲ آذر ۱۴۰۵</span>
              </div>
            </div>
          </Link>

          {/* Article 8 */}
          <Link to="/articles" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change overflow-hidden flex flex-col h-full">
            <div className="aspect-[16/9] w-full overflow-hidden bg-light-surface-container">
              <img src={asset('images/editorial/solar-panels-field.jpg')} alt="صفحات خورشیدی در دشت آفتابی" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter" />
            </div>
            <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
              <div className="flex flex-col gap-gutter-sm">
                <span className="inline-flex self-start px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">اقتصاد</span>
                <h3 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change text-balance">
                  سرمایه‌گذاری در انرژی‌های تجدیدپذیر و آینده صنعت برق
                </h3>
              </div>
              <div className="flex items-center justify-between text-light-on-surface-variant font-label text-label-md pt-gutter-sm border-t border-light-outline-variant tabular-nums">
                <span>کیوان مقصودی</span>
                <span>۳۰ آبان ۱۴۰۵</span>
              </div>
            </div>
          </Link>

          {/* Article 9 */}
          <Link to="/articles" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change overflow-hidden flex flex-col h-full">
            <div className="aspect-[16/9] w-full overflow-hidden bg-light-surface-container">
              <img src={asset('images/editorial/wooden-concert-hall.jpg')} alt="تالار کنسرت با طراحی آکوستیک چوبی" className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-surface-enter" />
            </div>
            <div className="p-gutter-lg flex flex-col justify-between gap-gutter-md flex-1">
              <div className="flex flex-col gap-gutter-sm">
                <span className="inline-flex self-start px-3 py-1 rounded-full bg-light-primary-container text-light-on-primary-container font-label text-label-md">سلامت</span>
                <h3 className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change text-balance">
                  تأثیر معماری آکوستیک و سکوت شهری بر سلامت روان
                </h3>
              </div>
              <div className="flex items-center justify-between text-light-on-surface-variant font-label text-label-md pt-gutter-sm border-t border-light-outline-variant tabular-nums">
                <span>دکتر بهرام فرهادی</span>
                <span>۲۷ آبان ۱۴۰۵</span>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-[1200px] mx-auto px-page-margin">
        <hr className="border-light-outline-variant" />
      </div>

      {/* 5. Categories Strip (8 category chips/cards with article counts) */}
      <section id="categories" aria-labelledby="categories-heading" className="max-w-[1200px] mx-auto px-page-margin py-section">
        <div className="flex items-baseline justify-between mb-gutter-lg">
          <h2 id="categories-heading" className="font-headline text-headline-md text-light-on-surface">
            دسته‌بندی‌های موضوعی
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-gutter-md">
          {/* Category 1 */}
          <Link to="/categories/technology" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-md flex flex-col items-center justify-center gap-gutter-xs hover:border-light-primary transition-colors duration-state-change text-center">
            <span className="material-symbols-outlined text-[22px] text-light-primary" aria-hidden="true">memory</span>
            <span className="font-label text-label-lg text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change">فناوری</span>
            <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">۴۸ مقاله</span>
          </Link>

          {/* Category 2 */}
          <Link to="/categories" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-md flex flex-col items-center justify-center gap-gutter-xs hover:border-light-primary transition-colors duration-state-change text-center">
            <span className="material-symbols-outlined text-[22px] text-light-primary" aria-hidden="true">auto_stories</span>
            <span className="font-label text-label-lg text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change">فرهنگ</span>
            <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">۶۲ مقاله</span>
          </Link>

          {/* Category 3 */}
          <Link to="/categories" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-md flex flex-col items-center justify-center gap-gutter-xs hover:border-light-primary transition-colors duration-state-change text-center">
            <span className="material-symbols-outlined text-[22px] text-light-primary" aria-hidden="true">monitoring</span>
            <span className="font-label text-label-lg text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change">اقتصاد</span>
            <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">۳۵ مقاله</span>
          </Link>

          {/* Category 4 */}
          <Link to="/categories" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-md flex flex-col items-center justify-center gap-gutter-xs hover:border-light-primary transition-colors duration-state-change text-center">
            <span className="material-symbols-outlined text-[22px] text-light-primary" aria-hidden="true">favorite</span>
            <span className="font-label text-label-lg text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change">سلامت</span>
            <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">۲۹ مقاله</span>
          </Link>

          {/* Category 5 */}
          <Link to="/categories" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-md flex flex-col items-center justify-center gap-gutter-xs hover:border-light-primary transition-colors duration-state-change text-center">
            <span className="material-symbols-outlined text-[22px] text-light-primary" aria-hidden="true">palette</span>
            <span className="font-label text-label-lg text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change">هنر</span>
            <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">۴۱ مقاله</span>
          </Link>

          {/* Category 6 */}
          <Link to="/categories" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-md flex flex-col items-center justify-center gap-gutter-xs hover:border-light-primary transition-colors duration-state-change text-center">
            <span className="material-symbols-outlined text-[22px] text-light-primary" aria-hidden="true">explore</span>
            <span className="font-label text-label-lg text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change">سفر</span>
            <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">۲۴ مقاله</span>
          </Link>

          {/* Category 7 */}
          <Link to="/categories" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-md flex flex-col items-center justify-center gap-gutter-xs hover:border-light-primary transition-colors duration-state-change text-center">
            <span className="material-symbols-outlined text-[22px] text-light-primary" aria-hidden="true">science</span>
            <span className="font-label text-label-lg text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change">علم</span>
            <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">۵۳ مقاله</span>
          </Link>

          {/* Category 8 */}
          <Link to="/categories" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant p-gutter-md flex flex-col items-center justify-center gap-gutter-xs hover:border-light-primary transition-colors duration-state-change text-center">
            <span className="material-symbols-outlined text-[22px] text-light-primary" aria-hidden="true">coffee</span>
            <span className="font-label text-label-lg text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change">سبک زندگی</span>
            <span className="font-label text-label-md text-light-on-surface-variant tabular-nums">۳۷ مقاله</span>
          </Link>
        </div>
      </section>

      {/* Divider */}
      <div className="max-w-[1200px] mx-auto px-page-margin">
        <hr className="border-light-outline-variant" />
      </div>

      {/* 6. Authors Row (5 circular author avatars with name and role) */}
      <section id="authors" aria-labelledby="authors-heading" className="max-w-[1200px] mx-auto px-page-margin py-section">
        <div className="flex items-baseline justify-between mb-gutter-xl">
          <h2 id="authors-heading" className="font-headline text-headline-md text-light-on-surface">
            نویسندگان و همکاران تحریریه
          </h2>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-gutter-lg">
          {/* Author 1 */}
          <Link to="/authors/mahsa-rezaei" className="group flex flex-col items-center text-center gap-gutter-sm p-gutter-md rounded-md hover:bg-light-surface-container-low transition-colors duration-state-change">
            <img src={asset('images/authors/mahsa-rezaei.jpg')} alt="مهسا رضایی" className="w-24 h-24 rounded-full object-cover border border-light-outline-variant group-hover:border-light-primary transition-colors duration-state-change" />
            <div className="flex flex-col gap-0.5">
              <span className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change">مهسا رضایی</span>
              <span className="font-body text-body-md text-light-on-surface-variant">سردبیر فرهنگ و هنر</span>
            </div>
          </Link>

          {/* Author 2 */}
          <Link to="/authors" className="group flex flex-col items-center text-center gap-gutter-sm p-gutter-md rounded-md hover:bg-light-surface-container-low transition-colors duration-state-change">
            <img src={asset('images/authors/amirhossein-naderi.jpg')} alt="امیرحسین نادری" className="w-24 h-24 rounded-full object-cover border border-light-outline-variant group-hover:border-light-primary transition-colors duration-state-change" />
            <div className="flex flex-col gap-0.5">
              <span className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change">امیرحسین نادری</span>
              <span className="font-body text-body-md text-light-on-surface-variant">دبیر بخش فناوری</span>
            </div>
          </Link>

          {/* Author 3 */}
          <Link to="/authors" className="group flex flex-col items-center text-center gap-gutter-sm p-gutter-md rounded-md hover:bg-light-surface-container-low transition-colors duration-state-change">
            <img src={asset('images/authors/bahram-farhadi.jpg')} alt="دکتر بهرام فرهادی" className="w-24 h-24 rounded-full object-cover border border-light-outline-variant group-hover:border-light-primary transition-colors duration-state-change" />
            <div className="flex flex-col gap-0.5">
              <span className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change">دکتر بهرام فرهادی</span>
              <span className="font-body text-body-md text-light-on-surface-variant">پژوهشگر و نویسنده علمی</span>
            </div>
          </Link>

          {/* Author 4 */}
          <Link to="/authors" className="group flex flex-col items-center text-center gap-gutter-sm p-gutter-md rounded-md hover:bg-light-surface-container-low transition-colors duration-state-change">
            <img src={asset('images/authors/negar-sharifi.jpg')} alt="نگار شریفی" className="w-24 h-24 rounded-full object-cover border border-light-outline-variant group-hover:border-light-primary transition-colors duration-state-change" />
            <div className="flex flex-col gap-0.5">
              <span className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change">نگار شریفی</span>
              <span className="font-body text-body-md text-light-on-surface-variant">منتقد معماری و سفر</span>
            </div>
          </Link>

          {/* Author 5 */}
          <Link to="/authors" className="group flex flex-col items-center text-center gap-gutter-sm p-gutter-md rounded-md hover:bg-light-surface-container-low transition-colors duration-state-change">
            <img src={asset('images/authors/keyvan-maghsoudi.jpg')} alt="کیوان مقصودی" className="w-24 h-24 rounded-full object-cover border border-light-outline-variant group-hover:border-light-primary transition-colors duration-state-change" />
            <div className="flex flex-col gap-0.5">
              <span className="font-headline text-title-md text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change">کیوان مقصودی</span>
              <span className="font-body text-body-md text-light-on-surface-variant">تحلیل‌گر اقتصاد و صنعت</span>
            </div>
          </Link>
        </div>
      </section>

      {/* 7. Newsletter Box */}
      <section aria-labelledby="newsletter-heading" className="max-w-[1200px] mx-auto px-page-margin pb-section">
        <div className="bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] p-gutter-xl md:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-gutter-xl">
          <div className="flex flex-col gap-gutter-sm max-w-xl">
            <h2 id="newsletter-heading" className="font-headline text-headline-md text-light-on-surface">
              عضویت در خبرنامه
            </h2>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              هر پنج‌شنبه، گزیده‌ای از مهم‌ترین مقالات تحلیلی، گزارش‌های ویژه و معرفی شماره‌های تازه مجله نمونه را در صندوق ایمیل خود دریافت کنید.
            </p>
          </div>

          <form className="w-full lg:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-gutter-sm" onSubmit={(e) => e.preventDefault()}>
            {/* COMPONENT: input-field-icon */}
            <label className="relative flex items-center sm:w-80">
              <span className="sr-only font-label text-label-md">نشانی ایمیل</span>
              <span aria-hidden="true" className="material-symbols-outlined text-[18px] text-light-on-surface-variant absolute right-3.5 pointer-events-none">mail</span>
              <input type="email" required placeholder="ایمیل خود را وارد کنید..." inputMode="email" className="w-full rounded-md border border-light-outline-variant bg-light-surface pr-10 pl-gutter-md py-3 font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:border-light-primary focus:ring-1 focus:ring-light-primary" />
            </label>

            {/* COMPONENT: button-primary */}
            <button type="submit" className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded-md bg-light-primary text-light-on-primary font-label text-label-lg hover:opacity-90 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary transition-opacity duration-state-change ease-state-change shrink-0">
              <span>عضویت</span>
            </button>
          </form>
        </div>
      </section>

    
    </main>
  )
}
