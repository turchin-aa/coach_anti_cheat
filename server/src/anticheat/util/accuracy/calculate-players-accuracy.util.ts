import { EvaluatedMove } from 'src/anticheat/type/evaluаted-move.type'
import { calculateMovesAccuracy } from './calculate-moves-accuracy.util'
import { calculateWinPercent } from './calculate-win-percent.util'
import { getAccuracyWeights, getHarmonicMean, getWeightedMean } from './math.util'
import { PlayersAccuracy } from 'src/anticheat/type/players-accuracy.type'
import { PlayerColor } from 'src/anticheat/enum/player-color.enum'

export function calculatePlayersAccuracy(evalueted: EvaluatedMove[]): PlayersAccuracy {
    const positionsWinPercentage = evalueted.map(calculateWinPercent)
    const weights = getAccuracyWeights(positionsWinPercentage)
    const movesAccuracy = calculateMovesAccuracy(positionsWinPercentage)

    const whiteAccuracy = Math.floor(
        getAvaragePlayerAccuracy(movesAccuracy, weights, PlayerColor.white)
    )
    const blackAccuracy = Math.floor(
        getAvaragePlayerAccuracy(movesAccuracy, weights, PlayerColor.black)
    )

    return { whiteAccuracy, blackAccuracy }
}

function getAvaragePlayerAccuracy(
    movesAccuracy: number[],
    weights: number[],
    player: PlayerColor
): number {
    const remainder = player === PlayerColor.white ? 0 : 1
    const playerAccuracies = movesAccuracy.filter((_, index) => index % 2 === remainder)
    const playerWeights = weights.filter((_, index) => index % 2 === remainder)

    const weightedMean = getWeightedMean(playerAccuracies, playerWeights)
    const harmonicMean = getHarmonicMean(playerAccuracies)

    return (weightedMean + harmonicMean) / 2
}
