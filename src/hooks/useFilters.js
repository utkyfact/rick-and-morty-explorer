import { useSearchParams } from "react-router";

// Filtrelerin tek kaynağı URL: paylaşılabilir, geri tuşu da çalışır.
export function useFilters(keys) {
    const [searchParams, setSearchParams] = useSearchParams()

    const filters = { page: Number(searchParams.get("page")) || 1 }
    keys.forEach((key) => {
        filters[key] = searchParams.get(key) || ""
    })

    const setFilter = (key, value) => {
        const next = new URLSearchParams(searchParams)
        if (key !== "page") next.delete("page") // filtre değişince ilk sayfaya dön
        if (value) next.set(key, value)
        else next.delete(key)
        setSearchParams(next, { replace: key !== "page" })
    }

    const clear = () => setSearchParams({})

    return { filters, setFilter, clear }
}
