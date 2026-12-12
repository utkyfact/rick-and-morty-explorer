import { useImageRetry } from "../hooks/useImageRetry";

function CharacterImage({ src, alt = "", ...props }) {
    const { key, onError } = useImageRetry(src)
    return <img key={key} src={src} alt={alt} onError={onError} {...props} />
}

export default CharacterImage;
