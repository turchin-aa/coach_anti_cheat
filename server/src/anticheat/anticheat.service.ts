import { Injectable } from '@nestjs/common'
import { PlayerDataToCheck } from './type/player-data-to-check.type'
import { GetSwissCheatingDto } from './dto/get-swiss-cheating.dto'
import { ResultCheatingAnalyseDto } from './dto/result-cheating-analyse.dto'

@Injectable()
export class AnticheatService {
    getSwissCheatingAnalyse(dto: GetSwissCheatingDto): ResultCheatingAnalyseDto[] {
        const url = dto.tournamentUrl
        const data = {
            username: 'Bob' + url,
            accuracy: 23,
            totalGames: 123,
        }
        const cheaterPercent = this.generateCheatingProbability(data)
        return [
            {
                username: 'Bob',
                cheatPercent: cheaterPercent,
                accuracyAvg: 2,
                accuracyAvgNonOpen: 3,
                movesTotal: 4,
                movesAbnormal: 5,
                movesFast: 6,
                timeAvg: 7,
                accountDays: 8,
                accountGames: 9,
                playedGames: 10,
            },
        ]
    }

    private generateCheatingProbability(playerData: PlayerDataToCheck): number {
        console.log(playerData)
        return 50
    }
}
