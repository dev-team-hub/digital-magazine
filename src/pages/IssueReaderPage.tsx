import { asset } from '../lib/assets'

export function IssueReaderPage() {
  return (
    <main className="flex-1 relative flex items-center justify-center p-gutter-xl overflow-auto">


        {/* Previous Page Button (Right side in RTL -> chevron_right) */}
        <button type="button" aria-label="صفحه قبلی" className="hidden sm:inline-flex items-center justify-center w-12 h-12 rounded-full bg-light-surface-container-lowest border border-light-outline-variant shadow-[0_4px_16px_rgba(17,17,17,0.08)] text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors duration-state-change shrink-0 ml-gutter-lg">
          <span className="material-symbols-outlined text-[24px]" aria-hidden="true">chevron_right</span>
        </button>

        {/* Two-Page Magazine Spread (Right Page = 3, Left Page = 4) */}
        <div className="w-full max-w-[920px] grid grid-cols-1 md:grid-cols-2 bg-light-surface-container-lowest rounded-sm border border-light-outline-variant shadow-[0_18px_48px_rgba(17,17,17,0.12)] overflow-hidden">

          {/* Right Page (Page 3 in RTL) */}
          <section aria-label="صفحه ۳ مجله" className="p-gutter-xl md:p-10 flex flex-col justify-between gap-gutter-md border-b md:border-b-0 md:border-l border-light-outline-variant min-h-[620px]">
            <div className="flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between text-light-on-surface-variant font-label text-label-md border-b border-light-outline-variant pb-2">
                <span>پرونده ویژه • فرهنگ و معماری</span>
                <span className="text-light-primary">مجله نمونه</span>
              </div>

              <div className="aspect-[16/10] w-full rounded-sm overflow-hidden bg-light-surface-container">
                <img src={asset('images/editorial/hero-architecture-travertine.jpg')} alt="نمای معماری مدرن با سنگ تراورتن" className="w-full h-full object-cover" />
              </div>

              <h1 className="font-headline text-headline-md text-light-on-surface text-balance pt-1">
                بازخوانی فضای شهری تهران؛ از معماری آجری تا موزه‌های معاصر
              </h1>

              <p className="font-body text-body-md text-light-on-surface text-pretty leading-relaxed">
                در دهه‌های اخیر، سیمای شهر تهران بیش از هر زمان دیگری دستخوش دگرگونی‌های شتابان شده است. میان انبوه برج‌های شیشه‌ای و بزرگراه‌های پرترافیک، جریان تازه‌ای در معماری معاصر ایران شکل گرفته که می‌کوشد با بازگشت به مصالح بومی، نسبت میان انسان، نور طبیعی و سکوت شهری را بازتعریف کند.
              </p>

              <p className="font-body text-body-md text-light-on-surface-variant text-pretty leading-relaxed">
                آجر و سنگ تراورتن برای سده‌ها مصالح اصلی معماری فلات ایران بوده‌اند، اما در معماری معاصر کاربرد آن‌ها از یک لایه تزیینی صرف فراتر رفته و به بخشی از سازه و هویت اقلیمی بنا تبدیل شده است.
              </p>
            </div>

            <div className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between font-label text-label-md text-light-on-surface-variant tabular-nums">
              <span>مهسا رضایی</span>
              <span>۳</span>
            </div>
          </section>

          {/* Left Page (Page 4 in RTL) */}
          <section aria-label="صفحه ۴ مجله" className="p-gutter-xl md:p-10 flex flex-col justify-between gap-gutter-md min-h-[620px]">
            <div className="flex flex-col gap-gutter-md">
              <div className="flex items-center justify-between text-light-on-surface-variant font-label text-label-md border-b border-light-outline-variant pb-2">
                <span>شماره ۱۲ • آذر ۱۴۰۵</span>
                <span>معماری و شهر</span>
              </div>

              <h2 className="font-headline text-headline-sm text-light-on-surface text-balance">
                احیای حیاط مرکزی در موزه‌ها و گالری‌های شهری
              </h2>

              <p className="font-body text-body-md text-light-on-surface text-pretty leading-relaxed">
                یکی از شاخص‌ترین الگوهای طراحی در مراکز فرهنگی تازه تأسیس تهران، بازخوانی حیاط مرکزی به مثابه یک آستانه میان هیاهوی خیابان و آرامش فضای نمایشگاهی است. بازدیدکننده پیش از ورود به سالن‌های اصلی، از دالانی نیمه‌سایه عبور می‌کند و در فضایی باز با حوضی کم‌عمق مکث می‌کند.
              </p>

              <blockquote className="pr-gutter-md border-r-4 border-light-primary bg-light-surface-container-low rounded-l-sm py-gutter-sm pl-gutter-sm">
                <p className="font-headline text-body-lg text-light-on-surface font-semibold text-pretty">
                  «معماری ماندگار زمانی شکل می‌گیرد که مصالح بومی نه برای تقلید از گذشته، بلکه برای پاسخ به نیازهای زیستی انسان امروز به کار گرفته شوند.»
                </p>
              </blockquote>

              <div className="aspect-[16/10] w-full rounded-sm overflow-hidden bg-light-surface-container">
                <img src={asset('images/editorial/contemporary-courtyard.jpg')} alt="حیاط مرکزی معاصر با دیوارهای آجری" className="w-full h-full object-cover" />
              </div>
            </div>

            <div className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between font-label text-label-md text-light-on-surface-variant tabular-nums">
              <span>۴</span>
              <span>مجله نمونه</span>
            </div>
          </section>

        </div>

        {/* Next Page Button (Left side in RTL -> chevron_left) */}
        <button type="button" aria-label="صفحه بعدی" className="hidden sm:inline-flex items-center justify-center w-12 h-12 rounded-full bg-light-surface-container-lowest border border-light-outline-variant shadow-[0_4px_16px_rgba(17,17,17,0.08)] text-light-on-surface hover:border-light-primary hover:text-light-primary transition-colors duration-state-change shrink-0 mr-gutter-lg">
          <span className="material-symbols-outlined text-[24px]" aria-hidden="true">chevron_left</span>
        </button>

      
    </main>
  )
}
