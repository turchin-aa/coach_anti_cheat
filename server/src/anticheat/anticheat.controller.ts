import { Controller, Get } from '@nestjs/common'
import { AnticheatService } from './anticheat.service'

@Controller('anticheat')
export class AnticheatController {
    constructor(private readonly anticheatService: AnticheatService) {}

    @Get()
    generateCheaterSheet() {
        return this.anticheatService.generateCheaterSheet()
    }
}
