import { Controller, Get, Query } from '@nestjs/common'
import { StockfishService } from './stockfish.service'
import { MultiEvalDto } from './dto/eval.dto'
import { GameDto } from './dto/game.dto'

@Controller('stockfish')
export class StockfishController {
    constructor(private readonly stockfishService: StockfishService) { }

    @Get('/evaluate-game')
    async evaluateGame(@Query() dto: GameDto): Promise<MultiEvalDto[]> {
        return await this.stockfishService.evaluateGame(dto)
    }
}
