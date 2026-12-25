import { format, parseISO } from 'date-fns'

export function formatDate(date: string): string {
    if (!date) return 'Unknown date'
    return format(parseISO(date), 'MMMM d, yyyy')
}
