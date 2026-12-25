'use client'

import { useSyncExternalStore } from 'react'
import { Alert } from 'antd'

function subscribe(onChange: () => void) {
    window.addEventListener('online', onChange)
    window.addEventListener('offline', onChange)
    return () => {
        window.removeEventListener('online', onChange)
        window.removeEventListener('offline', onChange)
    }
}

export default function OfflineAlert() {
    const isOnline = useSyncExternalStore(
        subscribe,
        () => navigator.onLine,
        () => true,
    )

    if (isOnline) return null

    return (
        <Alert
            banner
            showIcon={false}
            title="No internet connection"
            style={{ position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 10, textAlign: 'center' }}
        />
    )
}