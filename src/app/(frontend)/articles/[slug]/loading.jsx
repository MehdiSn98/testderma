export default function ArticleDetailLoading() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-10 sm:py-14">
      <article className="bg-clinic-cream-light border border-clinic-border rounded-3xl p-5 sm:p-8 shadow-clinic-card space-y-6">
        <div className="space-y-3">
          <div className="h-3 w-36 rounded clinic-skeleton" />
          <div className="h-8 w-4/5 rounded-xl clinic-skeleton" />
        </div>

        <div className="w-full h-64 sm:h-96 rounded-2xl clinic-skeleton" />
        <div className="h-20 w-full rounded-2xl clinic-skeleton" />

        <div className="space-y-3">
          <div className="h-4 w-full rounded clinic-skeleton" />
          <div className="h-4 w-11/12 rounded clinic-skeleton" />
          <div className="h-4 w-4/5 rounded clinic-skeleton" />
          <div className="h-4 w-full rounded clinic-skeleton" />
        </div>
      </article>
    </div>
  )
}
