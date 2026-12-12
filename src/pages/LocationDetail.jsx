import { Link, useParams } from "react-router";
import CharacterList from "../components/CharacterList";
import DetailState from "../components/DetailState";
import Facts from "../components/Facts";
import { useGetLocationQuery } from "../features/services/RickandMortyServices";
import { useTitle } from "../hooks/useTitle";

function LocationDetail() {
    const { id } = useParams()
    const query = useGetLocationQuery(id)
    const location = query.currentData
    useTitle(location?.name)

    if (!location) return <DetailState query={query} noun="location" backTo="/location" />

    return (
        <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6">
            <Link to="/location" className="font-semibold underline underline-offset-4">All locations</Link>

            <div className="outlined mt-5 p-5 sm:p-8">
                <h1 className="text-4xl leading-none sm:text-5xl lg:text-6xl">{location.name}</h1>
                <Facts items={[
                    { label: "Type", value: location.type },
                    { label: "Dimension", value: location.dimension === "unknown" ? "Unknown" : location.dimension },
                ]} />
            </div>

            <h2 className="mb-4 mt-10 text-3xl">Residents ({location.residents.length})</h2>
            <CharacterList urls={location.residents} emptyText="Nobody is known to live here." />
        </div>
    )
}

export default LocationDetail;
