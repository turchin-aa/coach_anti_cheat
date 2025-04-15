import { Module } from '@nestjs/common'
import { AnticheatService } from './anticheat.service'
import { AnticheatController } from './anticheat.controller'
import { LichessModule } from 'src/lichess/lichess.module'

@Module({
    imports: [LichessModule],
    controllers: [AnticheatController],
    providers: [AnticheatService],
})
export class AnticheatModule {}
