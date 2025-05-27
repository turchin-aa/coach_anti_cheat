import { Type } from 'class-transformer'
import { ValidateNested, IsArray, IsNumber, IsString } from 'class-validator'
export class LineEvalDto {
    @IsString()
    line: string

    @IsNumber()
    eval?: number

    @IsNumber()
    mate?: number
}

export class MultiEvalDto {
    @IsNumber()
    moveIndex: number

    @IsArray()
    @ValidateNested({ each: true })
    @Type(() => LineEvalDto)
    lines: LineEvalDto[]
}
