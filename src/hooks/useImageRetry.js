import { useEffect, useRef, useState } from "react";

// API çok istekte resimlere de 429 döndürüyor. Yüklenmeyen resmi biraz bekleyip
// yeniden iste: key değişince React <img>'i baştan oluşturur.
export function useImageRetry(src, maxRetries = 3) {
    const [attempt, setAttempt] = useState(0)
    const timer = useRef()

    useEffect(() => () => clearTimeout(timer.current), [])

    const onError = () => {
        if (attempt >= maxRetries) return
        clearTimeout(timer.current)
        timer.current = setTimeout(() => setAttempt((n) => n + 1), 4000 + Math.random() * 4000)
    }

    return { key: `${src}-${attempt}`, onError }
}
