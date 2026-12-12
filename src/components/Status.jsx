const colors = { Alive: "bg-[#3f9b2f]", Dead: "bg-[#d6453d]", unknown: "bg-[#8b87a8]" }

function Status({ status }) {
    return (
        <span className="inline-flex items-center gap-1.5">
            <span aria-hidden="true" className={`h-2.5 w-2.5 shrink-0 rounded-full ${colors[status] ?? colors.unknown}`} />
            {status === "unknown" ? "Unknown" : status}
        </span>
    )
}

export default Status;
