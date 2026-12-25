'use client'

import { Alert, Button } from 'antd'

export default function ErrorPage({ retry }: { retry: () => void }) {
    return (
        <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '100vh' }}>
            <Alert
                type="error"
                style={{ background: 'transparent', border: 'none', textAlign: 'center' }}
                title={<h2 style={{ margin: 0 }}>Could not load movies</h2>}
                description={
                    <>
                        <p>Check your connection and try again.</p>
                        <Button shape="round" size="large" onClick={retry}>
                            Retry
                        </Button>
                    </>
                }
            />
        </div>
    )
}