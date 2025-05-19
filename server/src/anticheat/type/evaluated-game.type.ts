import { Player } from './player.type'

export interface EvaluatedGame {
    id: string
    players: {
        white: Player
        black: Player
    }
    moves: string
    clocks: number[]
    evaluetedGame: { eval: number }[]
    noOpeningGame: { eval: number }[]
}
