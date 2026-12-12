import Notice from "./Notice";
import Pagination from "./Pagination";

// Liste sayfalarının ortak yükleniyor / hata / boş / dolu durumları
function Results({ query, noun, page, onPage, onClear, skeleton, children }) {
    const { data, isError, isFetching, error, refetch } = query

    if (isError) {
        // API sonuç bulamayınca 404 döndürüyor
        return error.status === 404
            ? <Notice title={`No ${noun} found`} text="Nothing in this dimension matches those filters." action="Clear filters" onAction={onClear} />
            : <Notice title={`Couldn't load ${noun}`} text="The API didn't respond. Check your connection and try again." action="Try again" onAction={refetch} />
    }

    if (!data) return skeleton

    return (
        <>
            <p className="mb-4 text-sm font-semibold" aria-live="polite">{data.info.count} {noun}</p>
            <div className={`transition-opacity ${isFetching ? "opacity-50" : ""}`} aria-busy={isFetching}>
                {children(data.results)}
            </div>
            <Pagination page={page} pages={data.info.pages} onPage={onPage} />
        </>
    )
}

export default Results;
