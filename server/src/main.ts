import { NestFactory } from '@nestjs/core'
import { AppModule } from './app/app.module'
import { ConfigService } from '@nestjs/config'
import { ValidationPipe } from '@nestjs/common'

async function bootstrap() {
    const app = await NestFactory.create(AppModule, { abortOnError: false })
    const configService = app.get(ConfigService)
    const port = configService.get<number>('PORT_SERVER') || 5000

    app.useGlobalPipes(
        new ValidationPipe({
            transform: true,
        })
    )

    app.enableCors({
        origin: 'http://localhost:3000',
        credentials: true,
    });

    await app.listen(port, () => {
        console.clear()
        console.log(`🚀 Server is running on http://localhost:${port}`)
    })
}
bootstrap()
