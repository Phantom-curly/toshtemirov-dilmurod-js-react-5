'use client'

import { Pagination } from 'antd'
import { usePathname, useRouter, useSearchParams } from 'next/navigation'

type MoviePaginationProps = {
    current: number
    total: number
}

export default function MoviePagination({
    current,
    total,
}: MoviePaginationProps) {
    const router = useRouter()
    const searchParams = useSearchParams()
    const pathname = usePathname() 

    function handleChange(page: number) {
        if (!navigator.onLine) return
        const params = new URLSearchParams(searchParams.toString())
        params.set('page', String(page))
        router.push(`${pathname}?${params}`) 
    }

    return (
        <Pagination
            current={current}
            total={total}
            pageSize={20}
            showSizeChanger={false}
            onChange={handleChange}
            align="center"
            style={{ marginTop: 32 }}
        />
    )
}
