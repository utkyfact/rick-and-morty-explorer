function Facts({ items }) {
    return (
        <dl className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {items.filter((item) => item.value).map((item) => (
                <div key={item.label}>
                    <dt className="text-sm text-ink/75">{item.label}</dt>
                    <dd className="mt-0.5 text-lg font-semibold">{item.value}</dd>
                </div>
            ))}
        </dl>
    )
}

export default Facts;
