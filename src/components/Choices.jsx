function Choices({ label, options, value, onChange }) {
    return (
        <div role="group" aria-label={label} className="flex max-w-full overflow-x-auto rounded-full border-2 border-ink bg-coat">
            {options.map((option) => (
                <button
                    key={option.value}
                    type="button"
                    aria-pressed={option.value === value}
                    onClick={() => onChange(option.value)}
                    className={`h-10 flex-1 whitespace-nowrap px-3.5 text-[15px] font-semibold transition-colors -outline-offset-4 ${option.value === value ? "bg-ink text-coat focus-visible:outline-morty" : "hover:bg-morty"}`}
                >
                    {option.label}
                </button>
            ))}
        </div>
    )
}

export default Choices;
