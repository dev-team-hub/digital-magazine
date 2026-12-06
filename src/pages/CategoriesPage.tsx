import { Link } from 'react-router-dom'

export function CategoriesPage() {
  return (
    <main className="flex-1">


      {/* Page Header & Breadcrumb */}
      <section className="max-w-[1200px] mx-auto px-page-margin pt-10 pb-gutter-xl">
        <nav aria-label="مسیر صفحه" className="flex items-center gap-gutter-xs font-label text-label-md text-light-on-surface-variant mb-gutter-md">
          <Link to="/" className="hover:text-light-primary transition-colors duration-state-change">خانه</Link>
          <span aria-hidden="true">/</span>
          <span className="text-light-on-surface">دسته‌بندی‌ها</span>
        </nav>

        <div className="flex flex-col gap-gutter-sm max-w-2xl">
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-light-on-surface">
            دسته‌بندی‌ها
          </h1>
          <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
            موضوع مورد علاقه خود را انتخاب کنید و در میان آرشیو تخصصی مقالات تحلیلی و گزارش‌های مجله نمونه جستجو کنید.
          </p>
        </div>
      </section>

      {/* Grid of 8 Large Category Cards */}
      <section aria-label="فهرست همه دسته‌بندی‌ها" className="max-w-[1200px] mx-auto px-page-margin pb-section">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch">

          {/* Category 1: فناوری */}
          <Link to="/categories/technology" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change p-gutter-lg flex flex-col justify-between gap-gutter-lg h-full">
            <div className="flex flex-col gap-gutter-md">
              <div className="w-12 h-12 rounded-md bg-light-primary-container text-light-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">memory</span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-sm text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change">فناوری</h2>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  هوش مصنوعی، تراشه‌های نوین، زیرساخت‌های دیجیتال و تحولات نرم‌افزاری.
                </p>
              </div>
            </div>
            <div className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between text-light-on-surface-variant font-label text-label-md tabular-nums">
              <span>۲۴ مقاله</span>
              <span className="material-symbols-outlined text-[18px] group-hover:text-light-primary transition-colors duration-state-change" aria-hidden="true">arrow_back</span>
            </div>
          </Link>

          {/* Category 2: فرهنگ */}
          <Link to="/categories" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change p-gutter-lg flex flex-col justify-between gap-gutter-lg h-full">
            <div className="flex flex-col gap-gutter-md">
              <div className="w-12 h-12 rounded-md bg-light-primary-container text-light-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">auto_stories</span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-sm text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change">فرهنگ</h2>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  ادبیات، نقد کتاب، میراث مکتوب و گفت‌وگوهایی درباره جامعه معاصر.
                </p>
              </div>
            </div>
            <div className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between text-light-on-surface-variant font-label text-label-md tabular-nums">
              <span>۶۲ مقاله</span>
              <span className="material-symbols-outlined text-[18px] group-hover:text-light-primary transition-colors duration-state-change" aria-hidden="true">arrow_back</span>
            </div>
          </Link>

          {/* Category 3: اقتصاد */}
          <Link to="/categories" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change p-gutter-lg flex flex-col justify-between gap-gutter-lg h-full">
            <div className="flex flex-col gap-gutter-md">
              <div className="w-12 h-12 rounded-md bg-light-primary-container text-light-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">monitoring</span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-sm text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change">اقتصاد</h2>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  تحلیل بازارهای انرژی، اقتصاد خلاق، کسب‌وکارهای نوپا و صنعت پایدار.
                </p>
              </div>
            </div>
            <div className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between text-light-on-surface-variant font-label text-label-md tabular-nums">
              <span>۳۵ مقاله</span>
              <span className="material-symbols-outlined text-[18px] group-hover:text-light-primary transition-colors duration-state-change" aria-hidden="true">arrow_back</span>
            </div>
          </Link>

          {/* Category 4: سلامت */}
          <Link to="/categories" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change p-gutter-lg flex flex-col justify-between gap-gutter-lg h-full">
            <div className="flex flex-col gap-gutter-md">
              <div className="w-12 h-12 rounded-md bg-light-primary-container text-light-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">favorite</span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-sm text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change">سلامت</h2>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  بهداشت روان، علوم اعصاب، تغذیه علمی و سلامت محیط زیست شهری.
                </p>
              </div>
            </div>
            <div className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between text-light-on-surface-variant font-label text-label-md tabular-nums">
              <span>۲۹ مقاله</span>
              <span className="material-symbols-outlined text-[18px] group-hover:text-light-primary transition-colors duration-state-change" aria-hidden="true">arrow_back</span>
            </div>
          </Link>

          {/* Category 5: هنر */}
          <Link to="/categories" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change p-gutter-lg flex flex-col justify-between gap-gutter-lg h-full">
            <div className="flex flex-col gap-gutter-md">
              <div className="w-12 h-12 rounded-md bg-light-primary-container text-light-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">palette</span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-sm text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change">هنر</h2>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  معماری معاصر، هنرهای تجسمی، صنایع دستی و نقد نمایشگاه‌های گالری‌ها.
                </p>
              </div>
            </div>
            <div className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between text-light-on-surface-variant font-label text-label-md tabular-nums">
              <span>۴۱ مقاله</span>
              <span className="material-symbols-outlined text-[18px] group-hover:text-light-primary transition-colors duration-state-change" aria-hidden="true">arrow_back</span>
            </div>
          </Link>

          {/* Category 6: سفر */}
          <Link to="/categories" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change p-gutter-lg flex flex-col justify-between gap-gutter-lg h-full">
            <div className="flex flex-col gap-gutter-md">
              <div className="w-12 h-12 rounded-md bg-light-primary-container text-light-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">explore</span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-sm text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change">سفر</h2>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  سفرنامه‌های مصور، بوم‌گردی مسئولانه و شناخت شهرهای تاریخی ایران.
                </p>
              </div>
            </div>
            <div className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between text-light-on-surface-variant font-label text-label-md tabular-nums">
              <span>۲۴ مقاله</span>
              <span className="material-symbols-outlined text-[18px] group-hover:text-light-primary transition-colors duration-state-change" aria-hidden="true">arrow_back</span>
            </div>
          </Link>

          {/* Category 7: علم */}
          <Link to="/categories" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change p-gutter-lg flex flex-col justify-between gap-gutter-lg h-full">
            <div className="flex flex-col gap-gutter-md">
              <div className="w-12 h-12 rounded-md bg-light-primary-container text-light-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">science</span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-sm text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change">علم</h2>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  اخترشناسی، زیست‌فناوری، فیزیک نوین و گزارش‌های پژوهشگاه‌های علمی.
                </p>
              </div>
            </div>
            <div className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between text-light-on-surface-variant font-label text-label-md tabular-nums">
              <span>۵۳ مقاله</span>
              <span className="material-symbols-outlined text-[18px] group-hover:text-light-primary transition-colors duration-state-change" aria-hidden="true">arrow_back</span>
            </div>
          </Link>

          {/* Category 8: سبک زندگی */}
          <Link to="/categories" className="group bg-light-surface-container-lowest rounded-md border border-light-outline-variant shadow-[0_2px_12px_rgba(17,17,17,0.04)] hover:border-light-primary transition-colors duration-state-change p-gutter-lg flex flex-col justify-between gap-gutter-lg h-full">
            <div className="flex flex-col gap-gutter-md">
              <div className="w-12 h-12 rounded-md bg-light-primary-container text-light-primary flex items-center justify-center">
                <span className="material-symbols-outlined text-[24px]" aria-hidden="true">coffee</span>
              </div>
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-headline text-headline-sm text-light-on-surface group-hover:text-light-primary transition-colors duration-state-change">سبک زندگی</h2>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  کار عمیق، طراحی داخلی آرام، آیین‌های روزانه و مینیمالیسم کاربردی.
                </p>
              </div>
            </div>
            <div className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between text-light-on-surface-variant font-label text-label-md tabular-nums">
              <span>۳۷ مقاله</span>
              <span className="material-symbols-outlined text-[18px] group-hover:text-light-primary transition-colors duration-state-change" aria-hidden="true">arrow_back</span>
            </div>
          </Link>

        </div>
      </section>

    
    </main>
  )
}
