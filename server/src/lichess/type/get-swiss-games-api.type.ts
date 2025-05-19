interface GameUser {
    user: { id: string; name: string }
    rating: string
}

export interface GetSwissGamesApiRes {
    id: string
    rated: boolean
    variant: string
    speed: string
    perf: string
    createdAt: number
    lastMoveAt: number
    status: string
    players: { white: GameUser; black: GameUser }
    moves: string
}
