import { Link } from "react-router";
import Choices from "../components/Choices";
import Results from "../components/Results";
import SearchField from "../components/SearchField";
import { useGetAllEpisodesQuery } from "../features/services/RickandMortyServices";
import { useFilters } from "../hooks/useFilters";
import { useTitle } from "../hooks/useTitle";
import { plural, seasonOf } from "../utils";

// API şu an ilk 5 sezonu içeriyor
const seasons = [
    { label: "All seasons", value: "" },
    ...[1, 2, 3, 4, 5].map((n) => ({ label: String(n), value: `S0${n}` })),
]

const looksLikeCode = (text) => /^s\d{1,2}(e\d{0,2})?$/i.test(text)

function Episode() {
    useTitle("Episodes")
    const { filters, setFilter, clear } = useFilters(["name", "episode"])
    const search = filters.name.trim()
    const isCode = looksLikeCode(search)

    // Arama kutusu hem bölüm adını hem S01E01 gibi kodları kabul eder
    const query = useGetAllEpisodesQuery(
        isCode
            ? { page: filters.page, episode: search }
            : { page: filters.page, name: search, episode: filters.episode }
    )

    return (
        <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 sm:pt-10">
            <h1 className="text-4xl sm:text-5xl">Episodes</h1>
            <div className="mb-8 mt-5 flex flex-wrap gap-3">
                <SearchField label="Search by name or code" placeholder="Name or code, e.g. S01E01" value={filters.name} onChange={(value) => setFilter("name", value)} />
                <Choices label="Season" options={seasons} value={isCode ? "" : filters.episode} onChange={(value) => setFilter("episode", value)} />
            </div>

            <Results
                query={query}
                noun="episodes"
                page={filters.page}
                onPage={(page) => setFilter("page", page)}
                onClear={clear}
                skeleton={<div className="space-y-3">{Array.from({ length: 8 }, (_, i) => <div key={i} className="placeholder-block h-20" />)}</div>}
            >
                {(results) => [...new Set(results.map((e) => seasonOf(e.episode)))].map((season) => (
                    <section key={season} className="mb-8 last:mb-0">
                        <h2 className="mb-3 text-2xl">Season {season}</h2>
                        <ul className="outlined divide-y-2 divide-ink overflow-hidden">
                            {results.filter((e) => seasonOf(e.episode) === season).map((episode) => (
                                <li key={episode.id}>
                                    <Link
                                        to={`/episode/${episode.id}`}
                                        className="grid grid-cols-[4.5rem_1fr] items-center gap-x-4 px-4 py-3.5 transition-colors -outline-offset-4 hover:bg-portal sm:px-5 sm:grid-cols-[5rem_1fr_auto]"
                                    >
                                        <span className="font-display text-lg tabular-nums">{episode.episode}</span>
                                        <span>
                                            <span className="block text-lg font-semibold leading-snug">{episode.name}</span>
                                            <span className="text-sm">{episode.air_date}</span>
                                        </span>
                                        <span className="hidden text-right text-sm sm:block">{plural(episode.characters.length, "character")}</span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </section>
                ))}
            </Results>
        </div>
    )
}

export default Episode;
