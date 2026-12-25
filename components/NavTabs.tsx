'use client'

import { Tabs } from 'antd'
import { usePathname, useRouter } from 'next/navigation'

export default function NavTabs() {
    const pathname = usePathname()
    const router = useRouter()

    function handleChange(path: string) {
        if (!navigator.onLine) return
        router.push(path)
    }

    return (
        <Tabs
            centered
            activeKey={pathname}
            onChange={handleChange}
            items={[
                { key: '/', label: 'Search' },
                { key: '/rated', label: 'Rated' },
            ]}
            style={{ width: 'fit-content', margin: '0 auto' }}
        />
    )
}
