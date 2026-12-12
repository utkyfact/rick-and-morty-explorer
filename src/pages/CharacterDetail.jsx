import { Link, useParams } from "react-router";
import CharacterImage from "../components/CharacterImage";
import DetailState from "../components/DetailState";
import Facts from "../components/Facts";
import Notice from "../components/Notice";
import Status from "../components/Status";
import { useGetCharacterQuery, useGetEpisodesByIdsQuery } from "../features/services/RickandMortyServices";
import { useTitle } from "../hooks/useTitle";
import { idFromUrl, plural } from "../utils";

const capitalize = (text) => text.charAt(0).toUpperCase() + text.slice(1)

// Bilinmeyen yerlerin url'i boş geliyor, onlara link verme
function Place({ place }) {
    if (!place.url) return capitalize(place.name)
    return <Link to={`/location/${idFromUrl(place.url)}`} className="underline decoration-2 underline-offset-4 hover:bg-morty">{place.name}</Link>
}

function EpisodeLinks({ urls }) {
    const ids = urls.map(idFromUrl)
    const { currentData: data, isError, refetch } = useGetEpisodesByIdsQuery(ids.join(","))

    if (isError) return <Notice title="Couldn't load the episodes" action="Try again" onAction={refetch} />

    return (
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {data
                ? data.map((episode) => (
                    <li key={episode.id}>
                        <Link to={`/episode/${episode.id}`} className="outlined flex h-full items-center gap-4 px-4 py-3 transition-colors hover:bg-portal">
                            <span className="font-display tabular-nums">{episode.episode}</span>
                            <span className="font-semibold leading-snug">{episode.name}</span>
                        </Link>
                    </li>
                ))
                : ids.slice(0, 12).map((id) => <li key={id} className="placeholder-block h-14" />)}
        </ul>
    )
}

function CharacterDetail() {
    const { id } = useParams()
    const query = useGetCharacterQuery(id)
    const character = query.currentData
    useTitle(character?.name)

    if (!character) return <DetailState query={query} noun="character" backTo="/character" />

    return (
        <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6">
            <Link to="/character" className="font-semibold underline underline-offset-4">All characters</Link>

            <div className="outlined mt-5 grid overflow-hidden md:grid-cols-[minmax(0,22rem)_1fr]">
                <CharacterImage src={character.image} alt={character.name} width="300" height="300" className="aspect-square h-full w-full bg-ink/10 border-b-2 border-ink object-cover md:border-b-0 md:border-r-2" />
                <div className="self-center p-5 sm:p-8">
                    <h1 className="text-4xl leading-none sm:text-5xl lg:text-6xl">{character.name}</h1>
                    <Facts items={[
                        { label: "Status", value: <Status status={character.status} /> },
                        { label: "Species", value: character.type ? `${character.species} (${character.type})` : character.species },
                        { label: "Gender", value: capitalize(character.gender) },
                        { label: "Origin", value: <Place place={character.origin} /> },
                        { label: "Last seen at", value: <Place place={character.location} /> },
                    ]} />
                </div>
            </div>

            <h2 className="mb-4 mt-10 text-3xl">
                Appears in {plural(character.episode.length, "episode")}
            </h2>
            <EpisodeLinks urls={character.episode} />
        </div>
    )
}

export default CharacterDetail;
