import { useNavigate } from "react-router";
import Notice from "../components/Notice";
import { useTitle } from "../hooks/useTitle";

function NotFound() {
    useTitle("Page not found")
    const navigate = useNavigate()
    return (
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
            <Notice title="Wrong dimension" text="There's no page at this address." action="Go home" onAction={() => navigate("/")} />
        </div>
    )
}

export default NotFound;
