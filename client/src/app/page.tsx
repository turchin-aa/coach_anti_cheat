import './index.css'

import Form from './components/Form'
import Header from './components/Header'
import ScrollableTable from './components/ScrollableTable'
import { options } from './api/auth/[...nextauth]/options'
import { getServerSession } from 'next-auth/next'

export default async function Home() {
    const session = await getServerSession(options)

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
