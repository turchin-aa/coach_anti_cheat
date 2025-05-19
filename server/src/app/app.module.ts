import { AnticheatModule } from 'src/anticheat/anticheat.module'
import { StockfishModule } from 'src/stockfish/stockfish.module'

import { HttpModule } from '@nestjs/axios'
import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'

import { LichessModule } from '../lichess/lichess.module'
import { PrismaModule } from '../prisma/prisma.module'
import { AppController } from './app.controller'
import { AppService } from './app.service'

import { AuthModule } from './auth/auth.module'

@Module({
    imports: [
        HttpModule,
        PrismaModule,
        ConfigModule.forRoot({
            envFilePath: '../.env',
        }),
        LichessModule,
        AnticheatModule,
        StockfishModule,
        AuthModule,
    ],
    controllers: [AppController],
    providers: [AppService],
})
export class AppModule { }
