import { IsString, Matches } from 'class-validator'
import { Expose, Transform } from 'class-transformer'

export class GetSwissCheatingDto {
    @IsString()
    @Matches(/^https:\/\/lichess\.org\/swiss\/[a-zA-Z0-9]+$/, {
        message: 'Неправильний формат URL турніру',
    })
    tournamentUrl: string

    @Expose()
    @Transform(({ obj }) => {
        const url = obj.tournamentUrl
        console.log('Transform tournamentId from', url)
        return typeof url === 'string' ? url.split('/').pop() : undefined
    })
    tournamentId: string
}
