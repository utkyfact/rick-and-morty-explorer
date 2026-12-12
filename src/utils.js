export const idFromUrl = (url) => Number(url.split("/").at(-1))

export const plural = (count, noun) => `${count} ${noun}${count === 1 ? "" : "s"}`

export const seasonOf = (code) => Number(code.slice(1, 3))
