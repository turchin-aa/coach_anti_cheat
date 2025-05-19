import { IsString, Matches } from 'class-validator'
import { Expose, Transform } from 'class-transformer'

export class GetGameCheatingDto {
    @IsString()
    @Matches(/^https:\/\/lichess\.org\/[a-zA-Z0-9]+$/, {
        message: 'Неправильний формат URL турніру',
    })
    gameUrl: string

    @Expose()
    @Transform(({ obj }) => {
        const url = obj.gameUrl
        return typeof url === 'string' ? url.split('/').pop() : undefined
    })
    gameId: string
}
