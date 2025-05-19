import { Module } from '@nestjs/common'
import { LichessService } from './lichess.service'
import { LichessController } from './lichess.controller'
import { HttpModule } from '@nestjs/axios'

@Module({
    imports: [HttpModule],
    controllers: [LichessController],
    providers: [LichessService],
    exports: [LichessService],
})
export class LichessModule {}
