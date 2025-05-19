import { Injectable } from '@nestjs/common'
import { PrismaService } from '../../prisma/prisma.service'
import * as bcrypt from 'bcrypt'
import { RegisterDto } from './dto/register.dto'
import { UserResponseDto } from './dto/user_response.dto'
import { LoginDto } from './dto/login.dto'
import { validate } from 'class-validator'
import { BadRequestException, NotFoundException } from '@nestjs/common'

@Injectable()
export class AuthService {
    constructor(private readonly prisma: PrismaService) { }

    async register(registerDto: RegisterDto) {
        const validationErrors = await validate(registerDto)
        if (validationErrors.length > 0) {
            throw new BadRequestException('Validation failed')
        }

        const { email, username, password } = registerDto

        const existingUser = await this.prisma.user.findFirst({
            where: { OR: [{ email }, { username }] },
        })

        if (existingUser) {
            throw new BadRequestException('User already exists');
        }

        const hashedPassword = await bcrypt.hash(password, 10)

        return this.prisma.user.create({
            data: {
                email,
                username,
                password: hashedPassword,
            },
        })
    }

    async login(userLoginDto: LoginDto): Promise<UserResponseDto> {
        const { username, password } = userLoginDto

        const user = await this.prisma.user.findUnique({
            where: { username },
        })

        if (!user || !(await bcrypt.compare(password, user.password))) {
            throw new NotFoundException('User not found or incorrect password')
        }

        const { password: _, ...userResponseDto } = user

        return userResponseDto
    }
}
