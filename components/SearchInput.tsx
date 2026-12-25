'use client'

import { useEffect, useMemo } from 'react'
import { Input } from 'antd'
import debounce from 'lodash/debounce'
import { useRouter, useSearchParams } from 'next/navigation'

export default function SearchInput() {
    const router = useRouter()
    const searchParams = useSearchParams()

    const search = useMemo(
        () =>
            debounce((value: string) => {
                if (!navigator.onLine) return
                const query = value.trim()
                router.replace(query ? `/?${new URLSearchParams({ query })}` : '/')
            }, 500),
        [router],
    )

    useEffect(() => () => search.cancel(), [search])

    function handleChange(event: React.ChangeEvent<HTMLInputElement>) {
        search(event.target.value)
    }

    return (
        <Input
            size="large"
            placeholder="Type to search..."
            defaultValue={searchParams.get('query') ?? ''}
            onChange={handleChange}
            style={{ marginBottom: 32 }}
        />
    )
}