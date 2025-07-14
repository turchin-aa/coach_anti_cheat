import './index.css'

import { getServerSession } from 'next-auth/next'

import { authOptions } from './api/auth/[...nextauth]/options'
import Form from './components/Form'
import Header from './components/Header'
import ScrollableTable from './components/ScrollableTable'

export default async function Home() {
    const session = await getServerSession(authOptions)

    return (
        <>
            <Header />
            <Form />
            <ScrollableTable />
            <div>
                <p>testing</p>
            </div>
        </>
    )
}
