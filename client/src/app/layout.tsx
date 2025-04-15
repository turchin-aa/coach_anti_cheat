import './index.css'

import React from 'react'

function Layout({ children }: { children: React.ReactNode }) {
    return (
        <html lang="uk">
            <body>
                <div>{children}</div>
            </body>
        </html>
    )
}

export default Layout
