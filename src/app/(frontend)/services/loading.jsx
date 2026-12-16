export default function ServicesLoading() {
  return (
    <main className="min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto space-y-16">
        <div className="text-center space-y-3">
          <h1 className="text-3xl sm:text-4xl font-bold text-clinic-coffee-dark">
            خدمات تخصصی کلینیک
          </h1>
          <p className="text-sm sm:text-base text-clinic-coffee-light max-w-2xl mx-auto">
            ارائه برترین خدمات زیبایی و درمانی با پیشرفته‌ترین تجهیزات روز دنیا
          </p>
        </div>

        <div className="space-y-16">
          {[1, 2, 3].map((item) => (
            <section
              key={item}
              className="bg-white/95 rounded-3xl p-6 sm:p-8 border border-clinic-border shadow-clinic-card"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                <div className="lg:col-span-5 flex justify-center">
                  <div className="w-full max-w-[380px] h-72 sm:h-80 rounded-3xl clinic-skeleton" />
                </div>
                <div className="lg:col-span-7 space-y-4">
                  <div className="h-8 w-64 rounded-xl clinic-skeleton" />
                  <div className="h-4 w-full rounded-lg clinic-skeleton" />
                  <div className="h-4 w-5/6 rounded-lg clinic-skeleton" />
                  <div className="h-32 w-full rounded-2xl clinic-skeleton" />
                </div>
              </div>
            </section>
          ))}
        </div>
      </div>
    </main>
  )
}
