export interface GameWithAccuracy {
    id: string
    players: {
        white: {
            username: string
            accur: number
            accurNonOpen: number
            rating: number
            movesTotal: number
            timeAvg: number
            movesAbnormal: number
            movesFast: number
            accountDays: number
            accountGames: number
        }
        black: {
            username: string
            accur: number
            accurNonOpen: number
            rating: number
            movesTotal: number
            timeAvg: number
            movesAbnormal: number
            movesFast: number
            accountDays: number
            accountGames: number
        }
    }
    moves: string
    clocks: number[]
    evaluetedGame: { eval: number }[]
    noOpeningGame: { eval: number }[]
}
