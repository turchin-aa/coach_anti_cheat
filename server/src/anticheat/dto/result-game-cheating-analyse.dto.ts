export class ResultGameCheatingAnalyseDto {
    id: string
    players: {
        white: {
            user: {
                name: string
            }
            rating: number
        }
        black: {
            user: {
                name: string
            }
            rating: number
        }
    }

    moves: string
    clocks: number[]
}
