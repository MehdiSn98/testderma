export default function ArticlesLoading() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10 sm:py-14">
      <div className="text-center mb-10">
        <h1 className="text-2xl sm:text-3xl font-bold text-clinic-coffee-dark mb-3 break-words">
          وبلاگ و مقالات تخصصی
        </h1>
        <p className="text-xs sm:text-sm text-clinic-coffee-light max-w-md mx-auto break-words">
          جدیدترین یادداشت‌ها، مطالب علمی و نکات مراقبت از پوست، مو و زیبایی.
        </p>
      </div>

      <div className="flex flex-col gap-4">
        {[1, 2, 3, 4, 5].map((item) => (
          <div
            key={item}
            className="bg-clinic-cream-hover/40 border border-clinic-border rounded-2xl p-3 sm:p-4 flex items-center gap-3 sm:gap-5"
          >
            <div className="w-24 h-20 sm:w-40 sm:h-28 flex-shrink-0 rounded-xl clinic-skeleton" />
            <div className="flex-1 space-y-2.5">
              <div className="h-3 w-32 rounded clinic-skeleton" />
              <div className="h-5 w-3/4 rounded-lg clinic-skeleton" />
              <div className="hidden sm:block h-3 w-5/6 rounded clinic-skeleton" />
              <div className="flex justify-end pt-1">
                <div className="h-7 w-24 rounded-xl clinic-skeleton" />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
