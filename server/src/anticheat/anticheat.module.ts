import { Module } from '@nestjs/common'
import { AnticheatService } from './anticheat.service'
import { AnticheatController } from './anticheat.controller'
import { LichessModule } from 'src/lichess/lichess.module'
import { StockfishModule } from 'src/stockfish/stockfish.module'
import { PrismaModule } from 'src/prisma/prisma.module'

@Module({
    imports: [LichessModule, PrismaModule, StockfishModule],
    controllers: [AnticheatController],
    providers: [AnticheatService],
})
export class AnticheatModule {}
