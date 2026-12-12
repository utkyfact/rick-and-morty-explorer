import { useEffect } from "react";

export function useTitle(title) {
    useEffect(() => {
        document.title = title ? `${title} · Rick and Morty Explorer` : "Rick and Morty Explorer"
    }, [title])
}
