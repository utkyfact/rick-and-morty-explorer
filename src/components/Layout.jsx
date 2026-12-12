import { useEffect } from "react";
import { Link, NavLink, Outlet, useLocation, useNavigationType } from "react-router";

const links = [
    { to: "/character", label: "Characters" },
    { to: "/location", label: "Locations" },
    { to: "/episode", label: "Episodes" },
]

function Layout() {
    const { pathname, search } = useLocation()
    const navigationType = useNavigationType()

    // Yeni sayfada yukarı çık; geri tuşunda ve filtre yazarken yerinde kal
    useEffect(() => {
        if (navigationType === "PUSH") window.scrollTo(0, 0)
    }, [pathname, search, navigationType])

    return (
        <div className="flex min-h-screen flex-col">
            <header className="on-dark bg-ink text-coat">
                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
                    <Link to="/" aria-label="Rick and Morty Explorer, home" className="flex items-center gap-2.5 rounded-full">
                        <img src="/portal.svg" alt="" className="h-9 w-9" />
                        <span className="hidden font-display text-xl sm:inline">Rick and Morty Explorer</span>
                    </Link>
                    <nav aria-label="Main" className="flex sm:gap-1">
                        {links.map((link) => (
                            <NavLink
                                key={link.to}
                                to={link.to}
                                className={({ isActive }) =>
                                    `rounded-full px-3 py-2 text-[15px] font-semibold transition-colors sm:px-4 ${isActive ? "bg-portal text-ink" : "hover:text-morty"}`
                                }
                            >
                                {link.label}
                            </NavLink>
                        ))}
                    </nav>
                </div>
            </header>

            <main className="flex-1">
                <Outlet />
            </main>

            <footer className="mx-auto w-full max-w-7xl px-4 py-8 text-sm text-ink/75 sm:px-6">
                Fan project. Data from the{" "}
                <a href="https://rickandmortyapi.com/" className="font-semibold text-ink underline underline-offset-2">Rick and Morty API</a>.
            </footer>
        </div>
    )
}

export default Layout;
