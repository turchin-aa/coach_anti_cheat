import { Controller, Get, Query } from '@nestjs/common'
import { LichessService } from './lichess.service'
import { GetSwissGamesDto } from './dto/get-swiss-games.dto'
import { GetPlayerInfoDto } from './dto/get-player-info.dto'
import { GetGameAnalysisDto } from './dto/get-game-analysis.dto'

@Controller('lichess')
export class LichessController {
    constructor(private readonly lichessService: LichessService) {}

    @Get('get-swiss-games')
    getSwissGames(@Query() dto: GetSwissGamesDto) {
        return this.lichessService.getSwissGames(dto)
    }

    @Get('get-player-info')
    getPlayerInfo(@Query() dto: GetPlayerInfoDto) {
        return this.lichessService.getPlayerInfo(dto)
    }

    @Get('get-game-analysis')
    getGameAnalysis(@Query() dto: GetGameAnalysisDto) {
        return this.lichessService.getGameAnalysis(dto)
    }
}
