import { Controller, Get, Query } from '@nestjs/common'
import { StockfishService } from './stockfish.service'
import { FenDto } from './dto/fen.dto'

@Controller('stockfish')
export class StockfishController {
    constructor(private readonly stockfishService: StockfishService) {}

    @Get()
    analyseFen(@Query() dto: FenDto) {
        return this.stockfishService.analyseFen(dto)
    }
}
