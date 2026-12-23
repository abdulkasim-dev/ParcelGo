// ✅ Pure HTML details/summary accordion — No JS needed, SEO-friendly
// Content is in the DOM for Google to read. Collapsed by default (no `open` attr).

interface FaqItem {
  q: string
  a: string
}

interface FaqAccordionProps {
  items: FaqItem[]
  className?: string
}

export default function FaqAccordion({ items, className = '' }: FaqAccordionProps) {
  return (
    <div className={`space-y-3 ${className}`}>
      {items.map((item, i) => (
        <details
          key={i}
          className="group border border-slate-200/80 rounded-xl overflow-hidden bg-[#f8fafd]"
        >
          <summary className="flex items-center justify-between gap-4 px-4 py-3 cursor-pointer list-none select-none hover:bg-blue-50/40 transition-colors duration-200">
            <span className="font-semibold text-[#04214d] font-['Poppins'] text-xs sm:text-sm pr-4">
              {item.q}
            </span>
            <span className="flex-shrink-0 w-7 h-7 rounded-full bg-[#e8f0fe] border border-blue-200/70 flex items-center justify-center text-[#0055d4] transition-colors duration-200 group-open:bg-[#0055d4] group-open:text-white group-open:border-[#0055d4]">
              <i className="fas fa-chevron-down text-[11px] transition-transform duration-200 group-open:rotate-180" />
            </span>
          </summary>
          <div className="px-5 pb-5 pt-2 border-t border-slate-100">
            <p className="text-sm text-slate-600 leading-relaxed whitespace-pre-line">{item.a}</p>
          </div>
        </details>
      ))}
    </div>
  )
}
