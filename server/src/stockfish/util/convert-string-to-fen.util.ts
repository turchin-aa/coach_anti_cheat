import { Chess } from 'chess.js'

export function convertMovesToFEN(movesString: string): string[] {
    const chess = new Chess()
    chess.loadPgn(movesString)
    const moves = chess.history({ verbose: true })
    const fenPositions: string[] = []

    const tempChess = new Chess()

    for (const move of moves) {
        tempChess.move(move)
        fenPositions.push(tempChess.fen())
    }

    return fenPositions
}
