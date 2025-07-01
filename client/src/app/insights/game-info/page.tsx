'use client'

import React, { useState } from 'react'
import axios from 'axios'
import Header from '../../components/Header'
import { Button } from '@/widgets/ui/button'
import { Input } from '@/widgets/ui/input'
import AnalyseResult from '../../components/AnalyseResult'

const Home = () => {
    const [inputValue, setInputValue] = useState('')
    const [result, setResult] = useState<any>(null)
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        const trimmedValue = inputValue.trim()
        if (!trimmedValue) {
            setError('Будь ласка, введіть посилання на гру')
            return
        }

        setError('')
        setResult(null)
        setLoading(true)

        try {
            const cleanUrl = trimmedValue.split('#')[0]
            const url = encodeURIComponent(cleanUrl)

            const fullUrl = `${process.env.NEXT_PUBLIC_API_BASE_URL}/anticheat/get-game-cheating-analyse?gameUrl=${url}`

            const res = await axios.get(fullUrl)

            setResult(res.data)
        } catch (err: any) {
            setError(err.response?.data?.message || 'Помилка під час запиту')
        } finally {
            setLoading(false)
        }
    }

    return (
        <>
            <Header />
            <div className="p-8 text-white">
                <form
                    className="flex-1"
                    onSubmit={handleSubmit}>
                    <label className="font-mono font-semibold text-xl flex ml-2.5 mb-[0.4rem]">
                        Вставте посилання на гру:
                    </label>
                    <div className="flex w-full max-w-sm items-center space-x-2">
                        <Input
                            type="text"
                            value={inputValue}
                            onChange={e => setInputValue(e.target.value)}
                            placeholder="https://lichess.org/abc123"
                        />
                        <Button type="submit">Аналіз</Button>
                    </div>
                </form>
                {loading && (
                    <div className="flex items-center gap-2 mt-4 text-white-400">
                        <svg
                            className="animate-spin h-10 w-10 text-blue-500 drop-shadow-lg"
                            viewBox="0 0 24 24">
                            <circle
                                className="opacity-25"
                                cx="12"
                                cy="12"
                                r="10"
                                stroke="currentColor"
                                strokeWidth="4"
                                fill="none"
                            />
                            <path
                                className="opacity-75"
                                fill="currentColor"
                                d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                            />
                        </svg>
                        Аналізуємо...
                    </div>
                )}
                {error && <p className="text-red-400 mt-4">{error}</p>}
                {result && <AnalyseResult result={result} />}{' '}
            </div>
        </>
    )
}

export default Home
