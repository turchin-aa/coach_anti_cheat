import { Controller, Get, Query } from '@nestjs/common'
import { LichessService } from './lichess.service'
import { GetSwissGamesDto } from './dto/get-swiss-games.dto'
import { GetPlayerInfoDto } from './dto/get-player-info.dto'
import { PlayerInfoResponseDto } from './dto/player-info-res.dto'
import { SwissGamesResponseDto } from './dto/swiss-games-res.dto'

@Controller('lichess')
export class LichessController {
    constructor(private readonly lichessService: LichessService) {}

    @Get('get-swiss-games')
    async getSwissGames(@Query() dto: GetSwissGamesDto): Promise<SwissGamesResponseDto[]> {
        return await this.lichessService.getSwissGames(dto)
    }

    @Get('get-player-info')
    async getPlayerInfo(@Query() dto: GetPlayerInfoDto): Promise<PlayerInfoResponseDto> {
        return await this.lichessService.getPlayerInfo(dto)
    }
}
