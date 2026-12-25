export function truncateText(text: string, maxLength: number): string {
    if (text.length <= maxLength) return text

    const cut = text.slice(0, maxLength + 1)
    const lastSpace = cut.lastIndexOf(' ')
    const end = lastSpace > 0 ? lastSpace : maxLength

    return `${cut.slice(0, end)} ...`
}
