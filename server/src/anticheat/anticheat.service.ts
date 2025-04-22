import { PrismaService } from 'src/prisma/prisma.service';

import { Injectable } from '@nestjs/common';

import { GetSwissCheatingDto } from './dto/get-swiss-cheating.dto';
import { ResultCheatingAnalyseDto } from './dto/result-cheating-analyse.dto';
import { PlayerDataToCheck } from './type/player-data-to-check.type';

@Injectable()
export class AnticheatService {
    constructor(private readonly prismaService: PrismaService) { }

    async getSwissCheatingAnalyse(dto: GetSwissCheatingDto): Promise<ResultCheatingAnalyseDto> {
        const url = dto.tournamentUrl
        const data = {
            username: 'Bob' + url,
            accuracy: 23,
            totalGames: 123,
        }
        const cheaterPercent = this.generateCheatingProbability(data)
        return await this.prismaService.gameAnalysis.create({
            data: {
                username: "TEXT NOT NULL",
                cheatPercent: cheaterPercent,
                accuracyAvg: 99,
                accuracyAvgNonOpen: 76,
                movesTotal: 67,
                movesAbnormal: 23,
                movesFast: 56,
                timeAvg: 35,
                accountDays: 245,
                accountGames: 321,
                playedGames: 12,
            }
        });
    }

    private generateCheatingProbability(playerData: PlayerDataToCheck): number {
        console.log(playerData)
        return 50
    }

}
