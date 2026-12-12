import { Link, useParams } from "react-router";
import CharacterList from "../components/CharacterList";
import DetailState from "../components/DetailState";
import Facts from "../components/Facts";
import { useGetEpisodeQuery } from "../features/services/RickandMortyServices";
import { useTitle } from "../hooks/useTitle";
import { seasonOf } from "../utils";

function EpisodeDetail() {
    const { id } = useParams()
    const query = useGetEpisodeQuery(id)
    const episode = query.currentData
    useTitle(episode?.name)

    if (!episode) return <DetailState query={query} noun="episode" backTo="/episode" />

    return (
        <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6">
            <Link to="/episode" className="font-semibold underline underline-offset-4">All episodes</Link>

            <div className="outlined mt-5 p-5 sm:p-8">
                <h1 className="text-4xl leading-none sm:text-5xl lg:text-6xl">{episode.name}</h1>
                <Facts items={[
                    { label: "Episode", value: `Season ${seasonOf(episode.episode)}, episode ${Number(episode.episode.slice(4))}` },
                    { label: "Air date", value: episode.air_date },
                ]} />
            </div>

            <h2 className="mb-4 mt-10 text-3xl">Characters ({episode.characters.length})</h2>
            <CharacterList urls={episode.characters} emptyText="No characters listed." />
        </div>
    )
}

export default EpisodeDetail;
