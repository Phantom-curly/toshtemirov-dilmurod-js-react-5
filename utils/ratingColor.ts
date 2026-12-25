export function ratingColor(value: number): string {
    if (value <= 3) return '#E90000'
    if (value <= 5) return '#E97E00'
    if (value <= 7) return '#E9D100'
    return '#66E900'
}