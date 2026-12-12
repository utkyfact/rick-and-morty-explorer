import { useState } from "react";
import { Link } from "react-router";
import {
    useGetAllCharacterQuery,
    useGetAllEpisodesQuery,
    useGetAllLocationsQuery,
    useGetCharacterQuery,
} from "../features/services/RickandMortyServices";
import Portal from "../components/Portal";
import Status from "../components/Status";
import { useTitle } from "../hooks/useTitle";

const firstPage = { page: 1 }
const familySize = 5 // id 1-5: Rick, Morty, Summer, Beth, Jerry

const randomId = (max) => Math.floor(Math.random() * max) + 1

function HomePage() {
    useTitle()

    const characters = useGetAllCharacterQuery(firstPage).data?.info.count
    const locations = useGetAllLocationsQuery(firstPage).data?.info.count
    const episodes = useGetAllEpisodesQuery(firstPage).data?.info.count

    // Aileden biriyle başla, sonra tüm evrenden rastgele
    const [id, setId] = useState(() => randomId(familySize))
    const { data: visitor, isFetching } = useGetCharacterQuery(id)

    const sections = [
        { title: "Characters", count: characters, text: "Filter by status, gender or name.", image: "/karakterler.jpg", position: "object-[50%_45%]", url: "/character" },
        { title: "Locations", count: locations, text: "Planets, stations and who lives there.", image: "/portal.jpg", position: "object-center", url: "/location" },
        { title: "Episodes", count: episodes, text: "Season by season, with the full cast.", image: "/rickvemorty.jpg", position: "object-[25%_40%]", url: "/episode" },
    ]

    return (
        <>
            <section className="on-dark relative overflow-hidden bg-ink text-coat">
                <div aria-hidden="true" className="stars absolute inset-0" />
                <svg aria-hidden="true" viewBox="0 0 1440 200" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-28 w-full sm:h-36">
                    <path d="M0 90C180 20 330 40 520 85S900 130 1080 70s270-40 360-10v140H0Z" fill="#8d62a8" />
                    <path d="M0 140c200-50 380-20 600 5s420 25 840-30v85H0Z" fill="#ef9fb0" />
                </svg>

                <div className="relative mx-auto grid max-w-7xl items-center gap-8 px-4 pb-10 pt-10 sm:px-6 md:grid-cols-2 md:pb-12 md:pt-12">
                    <div className="md:pb-28">
                        <h1 className="text-5xl leading-[0.98] sm:text-6xl lg:text-7xl">Who&apos;s coming through the portal?</h1>
                        <p className="mt-5 max-w-md text-lg text-coat/90">
                            Explore the characters, locations and episodes of Rick and Morty, or fire the portal gun and see who turns up.
                        </p>
                        <button type="button" className="action mt-7 text-lg" disabled={isFetching} onClick={() => setId(randomId(characters ?? familySize))}>
                            Open another portal
                        </button>
                    </div>

                    <div className="mx-auto w-full max-w-[19rem] sm:max-w-sm lg:max-w-md">
                        <Portal character={visitor} />
                        <div className="relative -mt-8 flex min-h-[4.75rem] justify-center" aria-live="polite">
                            {visitor && (
                                <Link to={`/character/${visitor.id}`} className="outlined px-5 py-2.5 text-center text-ink transition-colors hover:bg-morty">
                                    <span className="block font-display text-xl leading-tight">{visitor.name}</span>
                                    <span className="flex justify-center gap-3 text-sm">
                                        <Status status={visitor.status} />
                                        <span>{visitor.species}</span>
                                    </span>
                                </Link>
                            )}
                        </div>
                    </div>
                </div>
            </section>

            <section aria-label="Browse" className="mx-auto grid max-w-7xl gap-5 px-4 pt-10 sm:px-6 md:grid-cols-3">
                {sections.map((section) => (
                    <Link key={section.url} to={section.url} className="outlined group flex flex-col overflow-hidden">
                        <div className="h-44 overflow-hidden border-b-2 border-ink md:h-56">
                            <img src={section.image} alt="" className={`h-full w-full object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transform-none ${section.position}`} />
                        </div>
                        <div className="flex-1 px-5 py-4 transition-colors group-hover:bg-portal">
                            <h2 className="flex items-baseline justify-between gap-3 text-2xl lg:text-3xl">
                                {section.title}
                                <span className="text-xl tabular-nums">{section.count}</span>
                            </h2>
                            <p className="mt-1">{section.text}</p>
                        </div>
                    </Link>
                ))}
            </section>
        </>
    )
}

export default HomePage;
