import React from 'react'

interface PlayerInfo {
    id: string
    username: string
    createdAt: number
    playTimeTotal: number
    allRatedGames: number
    allNonBulletGames: number
}

interface PlayerInfoResultProps {
    result: PlayerInfo
}

const formatDate = (timestamp: number) => {
    const date = new Date(timestamp)
    return date.toLocaleDateString()
}

const formatTime = (minutes: number) => {
    const hours = Math.floor(minutes / 60)
    const mins = minutes % 60
    return `${hours} год ${mins} хв`
}

const PlayerInfoResult = ({ result }: PlayerInfoResultProps) => {
    return (
        <div className="mt-6 p-4 rounded-xl bg-[#3773ab]">
            <h2 className="text-xl font-bold mb-2">Інформація про користувача:</h2>
            <ul className="list-disc ml-4">
                <li>
                    <strong>ID:</strong> {result.id}
                </li>
                <li>
                    <strong>Ім'я користувача:</strong> {result.username}
                </li>
                <li>
                    <strong>Дата створення акаунту:</strong> {formatDate(result.createdAt)}
                </li>
                <li>
                    <strong>Загальний час у грі:</strong> {formatTime(result.playTimeTotal)}
                </li>
                <li>
                    <strong>Кількість рейтингових ігор:</strong> {result.allRatedGames}
                </li>
                <li>
                    <strong>Кількість ігор (без bullet):</strong> {result.allNonBulletGames}
                </li>
            </ul>
        </div>
    )
}

export default PlayerInfoResult
