export class GameInfoResponseDto {
    id: string
    players: {
        white: { user: { name: string }; rating: number }
        black: { user: { name: string }; rating: number }
    }
    moves: string
    clocks: string[]
}
