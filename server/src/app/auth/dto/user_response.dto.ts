import { Expose, Type } from 'class-transformer'

export class UserResponseDto {
    @Expose()
    id: number

    @Expose()
    username: string

    @Expose()
    email: string

    @Expose()
    @Type(() => Date)
    createdAt: Date
}
