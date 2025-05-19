import { IsString } from 'class-validator'

export class GameDto {
    @IsString()
    pgn: string
}
