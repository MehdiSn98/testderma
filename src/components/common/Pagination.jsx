// فایل: src/components/common/Pagination.jsx
'use client'

export default function Pagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null

  return (
    <div className="flex items-center justify-center gap-2 mt-10">
      {/* دکمه قبلی */}
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-clinic-cream-light border border-clinic-border text-clinic-coffee-dark hover:bg-clinic-cream-dark hover:border-clinic-coffee-dark/30 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 shadow-sm"
      >
        قبلی
      </button>

      {/* شماره صفحات */}
      {Array.from({ length: totalPages }).map((_, i) => {
        const pageNum = i + 1
        const isActive = currentPage === pageNum

        return (
          <button
            key={pageNum}
            onClick={() => onPageChange(pageNum)}
            className={`w-8 h-8 rounded-xl text-xs font-bold transition-all duration-200 border ${
              isActive
                ? 'bg-clinic-coffee-dark text-clinic-cream-light border-clinic-coffee-dark shadow-md scale-105'
                : 'bg-clinic-cream-light text-clinic-coffee-light border-clinic-border hover:bg-clinic-cream-dark hover:text-clinic-coffee-dark hover:border-clinic-coffee-dark/30'
            }`}
          >
            {pageNum}
          </button>
        )
      })}

      {/* دکمه بعدی */}
      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className="px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-clinic-cream-light border border-clinic-border text-clinic-coffee-dark hover:bg-clinic-cream-dark hover:border-clinic-coffee-dark/30 disabled:opacity-40 disabled:cursor-not-allowed transition-all duration-200 shadow-sm"
      >
        بعدی
      </button>
    </div>
  )
}
