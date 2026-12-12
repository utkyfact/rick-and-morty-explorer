function Notice({ title, text, action, onAction }) {
    return (
        <div role="status" className="outlined px-6 py-12 text-center">
            <h2 className="text-2xl">{title}</h2>
            {text && <p className="mx-auto mt-2 max-w-md">{text}</p>}
            {action && <button type="button" onClick={onAction} className="action mt-5">{action}</button>}
        </div>
    )
}

export default Notice;
