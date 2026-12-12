import { Link } from "react-router";
import CharacterImage from "./CharacterImage";
import Status from "./Status";

function CharacterCard({ character }) {
    return (
        <Link to={`/character/${character.id}`} className="outlined group flex flex-col overflow-hidden">
            <div className="aspect-square overflow-hidden border-b-2 border-ink bg-ink/10">
                <CharacterImage
                    src={character.image}
                    loading="lazy"
                    width="300"
                    height="300"
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transform-none"
                />
            </div>
            <div className="flex-1 px-3.5 py-3 transition-colors group-hover:bg-portal">
                <h2 className="text-lg leading-tight sm:text-xl">{character.name}</h2>
                <p className="mt-1 flex flex-wrap gap-x-3 text-sm">
                    <Status status={character.status} />
                    <span>{character.species}</span>
                </p>
            </div>
        </Link>
    )
}

export default CharacterCard;
