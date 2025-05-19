const BASE_MULTIPLIER = 103.1668100711649
const EXPONENT_FACTOR = -0.04354415386753951
const OFFSET = -3.166924740191411

export function calculateMovesAccuracy(movesWinPercentage: number[]): number[] {
    return movesWinPercentage.slice(1).map((winPercent, index) => {
        const lastWinPercent = movesWinPercentage[index]
        const winDiff = Math.abs(lastWinPercent - winPercent)

        const rawAccuracy = BASE_MULTIPLIER * Math.exp(EXPONENT_FACTOR * winDiff) + OFFSET

        return Math.min(100, Math.max(0, rawAccuracy + 1))
    })
}
