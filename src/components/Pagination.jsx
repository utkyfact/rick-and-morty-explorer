function Pagination({ page, pages, onPage }) {
    if (pages <= 1) return null

    const numbers = Array.from({ length: pages }, (_, i) => i + 1)
        .filter((n) => n === 1 || n === pages || Math.abs(n - page) <= 1)

    return (
        <nav aria-label="Pages" className="mt-10 flex flex-wrap items-center justify-center gap-2">
            <button type="button" className="action" disabled={page <= 1} onClick={() => onPage(page - 1)}>Previous</button>
            <div className="order-first flex w-full items-center justify-center gap-1 sm:order-none sm:w-auto">
                {numbers.map((n, i) => (
                    <span key={n} className="flex items-center gap-1">
                        {i > 0 && n - numbers[i - 1] > 1 && <span aria-hidden="true" className="px-1">…</span>}
                        <button
                            type="button"
                            aria-label={`Page ${n}`}
                            aria-current={n === page ? "page" : undefined}
                            onClick={() => onPage(n)}
                            className={`h-11 min-w-11 rounded-full px-2 font-semibold tabular-nums transition-colors ${n === page ? "bg-ink text-coat" : "hover:bg-coat"}`}
                        >
                            {n}
                        </button>
                    </span>
                ))}
            </div>
            <button type="button" className="action" disabled={page >= pages} onClick={() => onPage(page + 1)}>Next</button>
        </nav>
    )
}

export default Pagination;
