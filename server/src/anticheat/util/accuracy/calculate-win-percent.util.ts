import { EvaluatedMove } from 'src/anticheat/type/evaluаted-move.type'
import { ceilsNumber } from './math.util'

export function calculateWinPercent(move: EvaluatedMove): number {
    if (move.eval !== undefined) return getWinPercentageFromCp(move.eval)

    if (move.mate !== undefined) return getWinPercentageFromMate(move.mate)

    throw new Error('calculateWinPercent: No eval or mate provided')
}

function getWinPercentageFromMate(mate: number): number {
    const mateInf = mate * Infinity

    return getWinPercentageFromCp(mateInf)
}

function getWinPercentageFromCp(cp: number): number {
    const cpCeiled = ceilsNumber(cp, -1500, 1500)
    const MULTIPLIER = -0.00368208
    const winChances = 2 / (1 + Math.exp(MULTIPLIER * cpCeiled)) - 1

    return 50 + 50 * winChances
}
