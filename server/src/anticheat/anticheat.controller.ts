import { Controller, Get, Query } from '@nestjs/common'
import { AnticheatService } from './anticheat.service'
import { GetSwissCheatingDto } from './dto/get-swiss-cheating.dto'
import { ResultCheatingAnalyseDto } from './dto/result-cheating-analyse.dto'

@Controller('anticheat')
export class AnticheatController {
    constructor(private readonly anticheatService: AnticheatService) {}

    @Get('get-swiss-cheating-analyse')
    getSwissCheatingAnalyse(@Query() dto: GetSwissCheatingDto): ResultCheatingAnalyseDto[] {
        return this.anticheatService.getSwissCheatingAnalyse(dto)
    }
}
