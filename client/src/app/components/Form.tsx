'use client'

import { useState } from 'react'

import { Button } from '@/widgets/ui/button'
import { Input } from '@/widgets/ui/input'

export default function Form() {
    const [mainInput, setMainInput] = useState('')

    const handleLeftSearch = (e: React.FormEvent) => {
        e.preventDefault()
        setMainInput('')
    }

    return (
        <div className="p-8">
            <form
                onSubmit={handleLeftSearch}
                className="flex-1">
                <label className="font-mono font-semibold text-white text-xl flex ml-2.5 mb-[0.4rem]">
                    Вставте покликання на турнір:
                </label>
                <div className="flex w-full max-w-sm items-center space-x-2">
                    <Input
                        type="text"
                        value={mainInput}
                        onChange={e => setMainInput(e.target.value)}
                    />
                    <Button type="submit">search</Button>
                </div>
            </form>
        </div>
    )
}
