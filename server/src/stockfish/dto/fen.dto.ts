import { Transform } from 'class-transformer'
import { IsString } from 'class-validator'

export class FenDto {
    @IsString()
    @Transform(({ value }) => decodeURIComponent(value.trim()))
    fenString: string
}
