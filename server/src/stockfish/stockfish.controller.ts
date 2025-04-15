import { Controller, Get, Query } from '@nestjs/common'
import { StockfishService } from './stockfish.service'
import { FenDto } from './dto/fen.dto'
import { ResStockfishFenDto } from './dto/res-stockfish-api.dto'

@Controller('stockfish')
export class StockfishController {
    constructor(private readonly stockfishService: StockfishService) {}

    @Get()
    async analyseFen(@Query() dto: FenDto): Promise<ResStockfishFenDto> {
        return await this.stockfishService.analyseFen(dto)
    }
}
