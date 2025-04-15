import { Injectable } from '@nestjs/common'

@Injectable()
export class AnticheatService {
    generateCheaterSheet(): string {
        return 'Yo! Cheater :)'
    }
}
