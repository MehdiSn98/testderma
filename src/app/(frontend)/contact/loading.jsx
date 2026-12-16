export default function ContactLoading() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-10 sm:py-14 space-y-8">
      <div className="flex flex-col items-center space-y-2 mb-8">
        <div className="h-8 w-44 rounded-xl clinic-skeleton" />
        <div className="h-4 w-72 max-w-full rounded-lg clinic-skeleton" />
      </div>

      <div className="bg-clinic-cream-hover/40 border border-clinic-border/40 rounded-3xl p-6 sm:p-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          <div className="md:col-span-5 h-56 rounded-2xl clinic-skeleton" />
          <div className="md:col-span-7 h-56 rounded-2xl clinic-skeleton" />
        </div>
      </div>

      <div className="bg-clinic-cream-hover/40 border border-clinic-border/40 rounded-3xl p-6 sm:p-10 space-y-4">
        <div className="h-6 w-48 rounded-lg clinic-skeleton" />
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="h-11 rounded-xl clinic-skeleton" />
          <div className="h-11 rounded-xl clinic-skeleton" />
        </div>
        <div className="h-28 rounded-xl clinic-skeleton" />
      </div>
    </div>
  )
}
