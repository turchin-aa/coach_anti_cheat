import { Player } from './player.type'

export interface ParsedGameWithClocks {
    id: string
    players: {
        white: Player
        black: Player
    }
    moves: string
    clocks: number[]
}
