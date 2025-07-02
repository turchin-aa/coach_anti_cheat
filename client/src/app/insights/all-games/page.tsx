'use client'

import axios from 'axios'
import React, { useState } from 'react'

import { Button } from '@/widgets/ui/button'
import { Input } from '@/widgets/ui/input'

import GamesList from '../../components/GamesList'
import Header from '../../components/Header'

import type { ParsedGame } from '../../components/GamesList'

const Home = () => {
    const [inputValue, setInputValue] = useState('')
    const [maxGames, setMaxGames] = useState(20)
    const [games, setGames] = useState<ParsedGame[]>([])
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault()

        const trimmed = inputValue.trim()
        if (!trimmed) {
            setError('Будь ласка, введіть нікнейм користувача')
            return
        }

        setError('')
        setGames([])
        setLoading(true)

        try {
            const url = `${process.env.NEXT_PUBLIC_API_BASE_URL}/lichess/get-all-games?username=${encodeURIComponent(trimmed)}&max=${maxGames}`
            const res = await axios.get<string[]>(url)

            const parsed = res.data.map(line => JSON.parse(line) as ParsedGame)

            setGames(parsed)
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
                <form onSubmit={handleSubmit}>
                    <label className="font-mono font-semibold text-xl ml-2.5 mb-2 block">
                        Введіть нікнейм гравця:
                    </label>
                    <div className="flex flex-wrap items-center gap-3">
                        <Input
                            className="w-[250px]"
                            value={inputValue}
                            onChange={e => setInputValue(e.target.value)}
                            placeholder="Нікнейм гравця"
                        />
                        <select
                            className="bg-[#2f4a6d] text-white px-3 py-2 rounded-xl border border-gray-600"
                            value={maxGames}
                            onChange={e => setMaxGames(Number(e.target.value))}>
                            {[5, 10, 20, 50, 100].map(num => (
                                <option
                                    key={num}
                                    value={num}>
                                    {num} партій
                                </option>
                            ))}
                        </select>
                        <Button type="submit">Показати</Button>
                    </div>
                </form>

                {loading && (
                    <div className="flex items-center gap-2 mt-4">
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
                        Завантаження...
                    </div>
                )}

                {error && <p className="text-red-400 mt-4">{error}</p>}
                {games.length > 0 && <GamesList games={games} />}
            </div>
        </>
    )
}

export default Home
