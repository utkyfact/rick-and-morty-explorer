import CharacterCard from "../components/CharacterCard";
import Choices from "../components/Choices";
import Results from "../components/Results";
import SearchField from "../components/SearchField";
import { useGetAllCharacterQuery } from "../features/services/RickandMortyServices";
import { useFilters } from "../hooks/useFilters";
import { useTitle } from "../hooks/useTitle";

const statuses = [
    { label: "All", value: "" },
    { label: "Alive", value: "alive" },
    { label: "Dead", value: "dead" },
    { label: "Unknown", value: "unknown" },
]

const genders = ["Female", "Male", "Genderless", "Unknown"]

const grid = "grid grid-cols-2 gap-3 sm:gap-5 md:grid-cols-3 lg:grid-cols-4"

function Character() {
    useTitle("Characters")
    const { filters, setFilter, clear } = useFilters(["name", "status", "gender"])
    const query = useGetAllCharacterQuery({ ...filters, name: filters.name.trim() })

    return (
        <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 sm:pt-10">
            <h1 className="text-4xl sm:text-5xl">Characters</h1>
            <div className="mb-8 mt-5 flex flex-wrap gap-3">
                <SearchField label="Search by name" value={filters.name} onChange={(value) => setFilter("name", value)} />
                <Choices label="Status" options={statuses} value={filters.status} onChange={(value) => setFilter("status", value)} />
                <select aria-label="Gender" value={filters.gender} onChange={(e) => setFilter("gender", e.target.value)} className="field font-semibold">
                    <option value="">Any gender</option>
                    {genders.map((gender) => <option key={gender} value={gender.toLowerCase()}>{gender}</option>)}
                </select>
            </div>

            <Results
                query={query}
                noun="characters"
                page={filters.page}
                onPage={(page) => setFilter("page", page)}
                onClear={clear}
                skeleton={<div className={grid}>{Array.from({ length: 12 }, (_, i) => <div key={i} className="placeholder-block aspect-[4/5]" />)}</div>}
            >
                {(results) => (
                    <div className={grid}>
                        {results.map((character) => <CharacterCard key={character.id} character={character} />)}
                    </div>
                )}
            </Results>
        </div>
    )
}

export default Character;
