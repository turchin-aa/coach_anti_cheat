import { IsString } from 'class-validator';

export class GetAllGamesDto {
    @IsString()
    username: string
    max?: number
}
