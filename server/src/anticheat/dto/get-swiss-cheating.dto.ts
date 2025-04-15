import { IsString } from 'class-validator'

export class GetSwissCheatingDto {
    @IsString()
    tournamentUrl: string
}
