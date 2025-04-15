import { Module } from '@nestjs/common'
import { StockfishService } from './stockfish.service'
import { StockfishController } from './stockfish.controller'
import { HttpModule } from '@nestjs/axios'

@Module({
    imports: [HttpModule],
    controllers: [StockfishController],
    providers: [StockfishService],
})
export class StockfishModule {}
