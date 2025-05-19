import { Controller, Get, Query } from '@nestjs/common'

import { AnticheatService } from './anticheat.service'
import { GetSwissCheatingDto } from './dto/get-swiss-cheating.dto'
import { ResultSwissCheatingAnalyseDto } from './dto/result-swiss-cheating-analyse.dto'
import { GetGameCheatingDto } from './dto/get-game-cheating.dto'
import { ResultGameCheatingAnalyseDto } from './dto/result-game-cheating-analyse.dto'

@Controller('anticheat')
export class AnticheatController {
    constructor(private readonly anticheatService: AnticheatService) {}

    // Example Query: tournamentUrl=https://lichess.org/swiss/l5I9OWSb
    @Get('get-swiss-cheating-analyse')
    async getSwissCheatingAnalyse(
        @Query() dto: GetSwissCheatingDto
    ): Promise<ResultSwissCheatingAnalyseDto[]> {
        return await this.anticheatService.getSwissCheatingAnalyse(dto)
    }

    // Example Query: gameUrl=https://lichess.org/23dDVfHd
    @Get('get-game-cheating-analyse')
    async getGameCheatingAnalyse(
        @Query() dto: GetGameCheatingDto
    ): Promise<ResultGameCheatingAnalyseDto> {
        return await this.anticheatService.getGameCheatingAnalyse(dto)
    }
}
