export function ceilsNumber(number: number, min: number, max: number) {
    if (number > max) return max
    if (number < min) return min

    return number
}

export function getStandardDeviation(array: number[]) {
    const n = array.length
    const mean = array.reduce((a, b) => a + b) / n

    return Math.sqrt(array.map(x => Math.pow(x - mean, 2)).reduce((a, b) => a + b) / n)
}

export function getHarmonicMean(array: number[]) {
    const sum = array.reduce((acc, curr) => acc + 1 / curr, 0)

    return array.length / sum
}

export function getWeightedMean(array: number[], weights: number[]) {
    if (array.length > weights.length) throw new Error('Weights array is too short')

    const weightedSum = array.reduce((acc, curr, index) => acc + curr * weights[index], 0)
    const weightSum = weights.slice(0, array.length).reduce((acc, curr) => acc + curr, 0)

    return weightedSum / weightSum
}

export function getAccuracyWeights(movesWinPercentage: number[]): number[] {
    const windowSize = ceilsNumber(Math.ceil(movesWinPercentage.length / 10), 2, 8)

    const windows: number[][] = []
    const halfWindowSize = Math.round(windowSize / 2)

    for (let i = 1; i < movesWinPercentage.length; i++) {
        const startIdx = i - halfWindowSize
        const endIdx = i + halfWindowSize

        if (startIdx < 0) {
            windows.push(movesWinPercentage.slice(0, windowSize))
            continue
        }

        if (endIdx > movesWinPercentage.length) {
            windows.push(movesWinPercentage.slice(-windowSize))
            continue
        }

        windows.push(movesWinPercentage.slice(startIdx, endIdx))
    }

    const weights = windows.map(window => {
        const std = getStandardDeviation(window)

        return ceilsNumber(std, 0.5, 12)
    })

    return weights
}
