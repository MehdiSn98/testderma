export default function Loading() {
  return (
    <div className="relative w-full space-y-8 sm:space-y-16 lg:space-y-20 m-0 p-0">
      {/* اسلایدر هیرو اسکلتون */}
      <div className="mx-auto pt-4 sm:pt-8 sm:mb-24 mt-5 max-w-6xl px-4 sm:px-6">
        <div className="w-full h-[300px] sm:h-[400px] md:h-[500px] rounded-3xl clinic-skeleton border border-clinic-border/40" />
      </div>

      {/* ویژگی‌های کلینیک اسکلتون */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-6">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="bg-clinic-cream-light rounded-2xl p-4 sm:p-6 border border-clinic-border/40 flex flex-col items-center gap-3"
            >
              <div className="w-12 h-12 rounded-xl clinic-skeleton" />
              <div className="h-4 w-24 rounded-lg clinic-skeleton" />
              <div className="h-3 w-full rounded-lg clinic-skeleton" />
              <div className="h-3 w-4/5 rounded-lg clinic-skeleton" />
            </div>
          ))}
        </div>
      </section>

      {/* بنر تماس اسکلتون */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="h-24 sm:h-28 rounded-2xl sm:rounded-3xl clinic-skeleton border border-clinic-border/40" />
      </section>

      {/* درباره پزشک اسکلتون */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 mb-12">
        <div className="bg-clinic-cream-light rounded-3xl p-6 sm:p-10 md:p-12 border border-clinic-border/40 flex flex-col md:flex-row items-center gap-8 md:gap-12">
          <div className="w-36 h-36 sm:w-48 sm:h-48 rounded-2xl clinic-skeleton shrink-0" />
          <div className="flex-1 w-full space-y-4">
            <div className="h-5 w-28 rounded-lg clinic-skeleton" />
            <div className="h-8 w-56 rounded-xl clinic-skeleton" />
            <div className="h-4 w-full rounded-lg clinic-skeleton" />
            <div className="h-4 w-5/6 rounded-lg clinic-skeleton" />
            <div className="grid grid-cols-3 gap-3 pt-4">
              {[1, 2, 3].map((stat) => (
                <div key={stat} className="h-16 rounded-xl clinic-skeleton" />
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
