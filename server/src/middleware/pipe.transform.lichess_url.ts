import { PipeTransform, Injectable, BadRequestException } from '@nestjs/common'

@Injectable()
export class ParseLichessUrlPipe implements PipeTransform {
    transform(value: string): string {
        if (!value.startsWith('https://lichess.org/swiss/')) {
            throw new BadRequestException('Invalid Lichess Swiss tournament URL')
        }

        const tournamentId = value.split('/').pop()
        return `https://lichess.org/api/swiss/${tournamentId}/games?pgnInJson=true`
    }
}
