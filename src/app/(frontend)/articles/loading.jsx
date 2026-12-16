export default function ArticlesLoading() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10 sm:py-14">
      <div className="flex flex-col items-center mb-10 space-y-3">
        <div className="h-8 w-64 rounded-xl clinic-skeleton" />
        <div className="h-4 w-72 max-w-full rounded-lg clinic-skeleton" />
      </div>

      <div className="flex flex-col gap-4">
        {[1, 2, 3, 4, 5].map((item) => (
          <div
            key={item}
            className="bg-clinic-cream-hover/40 border border-[#3b271a]/10 rounded-2xl p-3 sm:p-4 flex items-center gap-3 sm:gap-5"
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
