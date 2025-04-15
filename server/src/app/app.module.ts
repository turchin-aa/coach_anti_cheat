import { Module } from '@nestjs/common'
import { AppController } from './app.controller'
import { AppService } from './app.service'
import { HttpModule } from '@nestjs/axios'
import { ConfigModule } from '@nestjs/config'
import { LichessModule } from '../lichess/lichess.module'
import { AnticheatModule } from 'src/anticheat/anticheat.module'
import { StockfishModule } from 'src/stockfish/stockfish.module'

@Module({
    imports: [
        HttpModule,
        ConfigModule.forRoot({
            envFilePath: '../.env',
        }),
        LichessModule,
        AnticheatModule,
        StockfishModule,
    ],
    controllers: [AppController],
    providers: [AppService],
})
export class AppModule {}
