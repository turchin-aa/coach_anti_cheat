import React from 'react'

export interface ParsedGame {
    id: string
    players: {
        white: { user: { name: string }; rating: number }
        black: { user: { name: string }; rating: number }
    }
    winner?: 'white' | 'black'
    rated: boolean
    speed: string
    createdAt: number
    opening?: { name: string }
}

interface GamesListProps {
    games: ParsedGame[]
}

const formatDate = (timestamp: number) => new Date(timestamp).toLocaleString('uk-UA')

const getResult = (game: ParsedGame) => {
    if (!game.winner) return 'Нічия'
    return game.winner === 'white' ? 'Перемога білих' : 'Перемога чорних'
}

const GamesList: React.FC<GamesListProps> = ({ games }) => {
    return (
        <div className="mt-6 space-y-4">
            {games.map(game => (
                <div
                    key={game.id}
                    className="bg-[#2f4a6d] p-4 rounded-xl shadow-sm">
                    <p className="font-semibold text-lg">
                        {game.players.white.user.name} ({game.players.white.rating}) vs{' '}
                        {game.players.black.user.name} ({game.players.black.rating})
                    </p>
                    <p className="text-sm text-gray-300 mt-1">{getResult(game)}</p>
                    <p className="text-sm">
                        Тип: {game.speed}, {game.rated ? 'рейтингова' : 'не рейтингова'}
                    </p>
                    <p className="text-sm">Дата: {formatDate(game.createdAt)}</p>
                    {game.opening?.name && <p className="text-sm">Дебют: {game.opening.name}</p>}
                    <a
                        href={`https://lichess.org/${game.id}`}
                        target="_blank"
                        className="text-blue-300 underline mt-2 inline-block"
                        rel="noreferrer">
                        Перейти до партії
                    </a>
                </div>
            ))}
        </div>
    )
}

export default GamesList
