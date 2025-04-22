import { LichessModule } from 'src/lichess/lichess.module';
import { PrismaModule } from 'src/prisma/prisma.module';

import { Module } from '@nestjs/common';

import { AnticheatController } from './anticheat.controller';
import { AnticheatService } from './anticheat.service';

@Module({
    imports: [LichessModule, PrismaModule],
    controllers: [AnticheatController],
    providers: [AnticheatService],
})
export class AnticheatModule { }
