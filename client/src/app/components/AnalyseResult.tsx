import React from 'react'

interface PlayerData {
    username: string
    rating: number
    accuracyAvg: number
    accuracyAvgNonOpen: number
    timeAvg: number
    accountGames: number
    accountDays: number
    cheatPercent: number
}

interface AnalyseResultProps {
    result: {
        id: string
        players: {
            white: PlayerData
            black: PlayerData
        }
    }
}

const formatPercent = (value?: number | null) => {
    if (typeof value === 'number') return value.toFixed(2)
    return 'N/A'
}

const PlayerBlock = ({ label, player }: { label: string; player: PlayerData }) => (
    <div className="mt-4">
        <h3 className="font-semibold">{label}:</h3>
        <ul className="ml-4 list-disc">
            <li>Гравець: {player.username}</li>
            <li>Рейтинг: {player.rating}</li>
            <li>Точність: {formatPercent(player.accuracyAvg)}%</li>
            <li>Точність (без дебюту): {formatPercent(player.accuracyAvgNonOpen)}%</li>
            <li>Середній час на хід: {Math.round(player.timeAvg)} мс</li>
            <li>Ігор: {player.accountGames}</li>
            <li>Днів акаунту: {Math.floor(player.accountDays)}</li>
            <li>Ймовірність чітер: {formatPercent(player.cheatPercent)}%</li>
        </ul>
    </div>
)

const AnalyseResult = ({ result }: AnalyseResultProps) => {
    return (
        <div className="mt-6 p-4 rounded-xl bg-[#3773ab]">
            <h2 className="text-xl font-bold mb-2">Результати аналізу:</h2>
            <p>
                <strong>ID гри:</strong> {result.id}
            </p>
            <PlayerBlock
                label="Білі"
                player={result.players.white}
            />
            <PlayerBlock
                label="Чорні"
                player={result.players.black}
            />
        </div>
    )
}

export default AnalyseResult
