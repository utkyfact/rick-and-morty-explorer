import { Link } from "react-router";
import Results from "../components/Results";
import SearchField from "../components/SearchField";
import { useGetAllLocationsQuery } from "../features/services/RickandMortyServices";
import { useFilters } from "../hooks/useFilters";
import { useTitle } from "../hooks/useTitle";
import { plural } from "../utils";

const grid = "grid gap-4 sm:grid-cols-2 lg:grid-cols-3"

function Location() {
    useTitle("Locations")
    const { filters, setFilter, clear } = useFilters(["name", "type"])
    const query = useGetAllLocationsQuery({ ...filters, name: filters.name.trim(), type: filters.type.trim() })

    return (
        <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 sm:pt-10">
            <h1 className="text-4xl sm:text-5xl">Locations</h1>
            <div className="mb-8 mt-5 flex flex-wrap gap-3">
                <SearchField label="Search by name" value={filters.name} onChange={(value) => setFilter("name", value)} />
                <SearchField label="Search by type" placeholder="Type, e.g. Planet" value={filters.type} onChange={(value) => setFilter("type", value)} />
            </div>

            <Results
                query={query}
                noun="locations"
                page={filters.page}
                onPage={(page) => setFilter("page", page)}
                onClear={clear}
                skeleton={<div className={grid}>{Array.from({ length: 12 }, (_, i) => <div key={i} className="placeholder-block h-36" />)}</div>}
            >
                {(results) => (
                    <div className={grid}>
                        {results.map((location) => (
                            <Link key={location.id} to={`/location/${location.id}`} className="outlined flex flex-col p-5 transition-colors hover:bg-portal">
                                <h2 className="text-2xl leading-tight">{location.name}</h2>
                                <p className="mt-1">
                                    {[location.type, location.dimension].filter((text) => text && text !== "unknown").join(", ")}
                                </p>
                                <p className="mt-auto pt-5 text-sm font-semibold">
                                    {location.residents.length > 0 ? plural(location.residents.length, "resident") : "No known residents"}
                                </p>
                            </Link>
                        ))}
                    </div>
                )}
            </Results>
        </div>
    )
}

export default Location;
