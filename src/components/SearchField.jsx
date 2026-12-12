import { useEffect, useState } from "react";

// Her tuşta istek atmamak için yazma durunca haber verir
function SearchField({ label, value, onChange, placeholder }) {
    const [text, setText] = useState(value)

    useEffect(() => setText(value), [value])

    useEffect(() => {
        if (text === value) return
        const timer = setTimeout(() => onChange(text), 350)
        return () => clearTimeout(timer)
    }, [text, value, onChange])

    return (
        <input
            type="search"
            aria-label={label}
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder={placeholder ?? label}
            className="field w-full sm:w-72"
        />
    )
}

export default SearchField;
