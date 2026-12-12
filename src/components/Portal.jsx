import CharacterImage from "./CharacterImage";

// Dizideki gibi düzensiz kenarlı bir daire çizer
function blob(radius, wobble, count, seed) {
    const points = Array.from({ length: count }, (_, i) => {
        const angle = (i / count) * Math.PI * 2
        const r = radius + wobble * Math.sin(i * 2.4 + seed)
        return [200 + r * Math.cos(angle), 200 + r * Math.sin(angle)]
    })
    const middle = (a, b) => `${((a[0] + b[0]) / 2).toFixed(1)} ${((a[1] + b[1]) / 2).toFixed(1)}`
    const start = middle(points.at(-1), points[0])
    const curves = points.map((p, i) => `Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${middle(p, points[(i + 1) % count])}`)
    return `M${start}${curves.join("")}Z`
}

const rim = blob(188, 8, 14, 0)
const band = blob(168, 7, 12, 2)

const drops = Array.from({ length: 16 }, (_, i) => {
    const angle = i * 2.399
    const r = 152 + ((i * 7) % 24)
    return { x: 200 + r * Math.cos(angle), y: 200 + r * Math.sin(angle), size: 3 + (i % 4) * 1.6 }
})

function Portal({ character }) {
    return (
        <div className="relative">
            <svg viewBox="0 0 400 400" className="block w-full" aria-hidden="true">
                <g className="portal-spin">
                    <path d={rim} fill="#c5f07a" stroke="#1d1a3d" strokeWidth="4" />
                    <path d={band} fill="#93d945" />
                    <circle cx="200" cy="200" r="158" fill="none" stroke="#4fa832" strokeWidth="9" strokeLinecap="round" strokeDasharray="120 46 60 80 170 60" />
                    {drops.map((drop, i) => (
                        <circle key={i} cx={drop.x} cy={drop.y} r={drop.size} fill={i % 3 ? "#fbfdfd" : "#f6e75a"} />
                    ))}
                </g>
            </svg>
            <div className="portal-opening absolute inset-[14%] overflow-hidden border-[3px] border-ink bg-[#4fa832]">
                {character && <CharacterImage key={character.id} src={character.image} alt={character.name} className="portal-arrive h-full w-full object-cover text-transparent" />}
            </div>
        </div>
    )
}

export default Portal;
