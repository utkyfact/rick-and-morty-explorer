import { useNavigate } from "react-router";
import Notice from "./Notice";

// Detay sayfalarında veri yokken gösterilen yükleniyor / hata durumu
function DetailState({ query, noun, backTo }) {
    const navigate = useNavigate()
    const { isError, error, refetch } = query
    // Geçersiz id için API 404 ya da 500 döndürebiliyor
    const missing = typeof error?.status === "number"

    return (
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
            {!isError && <div className="placeholder-block h-96" role="status" aria-label="Loading" />}
            {isError && (missing
                ? <Notice title={`This ${noun} doesn't exist`} text="At least not in this dimension." action={`See all ${noun}s`} onAction={() => navigate(backTo)} />
                : <Notice title={`Couldn't load this ${noun}`} text="Check your connection and try again." action="Try again" onAction={refetch} />)}
        </div>
    )
}

export default DetailState;
