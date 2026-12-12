import { useState } from "react";
import { Link } from "react-router";
import { useGetCharactersByIdsQuery } from "../features/services/RickandMortyServices";
import { idFromUrl } from "../utils";
import CharacterImage from "./CharacterImage";
import Notice from "./Notice";
import Status from "./Status";

const initialCount = 24

function CharacterList({ urls, emptyText }) {
    const [showAll, setShowAll] = useState(false)
    const ids = urls.map(idFromUrl)
    const { currentData: data, isError, refetch } = useGetCharactersByIdsQuery(ids.join(","), { skip: ids.length === 0 })

    if (ids.length === 0) return <p>{emptyText}</p>
    if (isError) return <Notice title="Couldn't load these characters" action="Try again" onAction={refetch} />

    return (
        <>
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {data
                ? data.slice(0, showAll ? undefined : initialCount).map((character) => (
                    <li key={character.id}>
                        <Link to={`/character/${character.id}`} className="outlined flex h-full items-center gap-3 overflow-hidden transition-colors hover:bg-portal">
                            <CharacterImage src={character.image} loading="lazy" width="80" height="80" className="h-20 w-20 shrink-0 bg-ink/10 border-r-2 border-ink object-cover" />
                            <span className="min-w-0 py-2 pr-3">
                                <span className="block font-semibold leading-snug">{character.name}</span>
                                <span className="mt-0.5 flex flex-wrap gap-x-3 text-sm">
                                    <Status status={character.status} />
                                    <span>{character.species}</span>
                                </span>
                            </span>
                        </Link>
                    </li>
                ))
                : ids.slice(0, 12).map((id) => <li key={id} className="placeholder-block h-20" />)}
        </ul>
        {data && data.length > initialCount && !showAll && (
            <div className="mt-6 text-center">
                <button type="button" className="action" onClick={() => setShowAll(true)}>Show all {data.length}</button>
            </div>
        )}
        </>
    )
}

export default CharacterList;
