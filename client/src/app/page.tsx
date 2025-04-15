'use client'

import './index.css'

import Form from './components/Form'
import Header from './components/Header'
import ScrollableTable from './components/ScrollableTable'

export default function Home() {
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
