import { IsNumber } from 'class-validator'

export class EvalDto {
    @IsNumber()
    eval?: number

    @IsNumber()
    mate?: number
}
