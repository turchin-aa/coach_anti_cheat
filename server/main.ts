import { NestFactory } from '@nestjs/core'
import { AppModule } from './src/app/app.module'
import { ConfigService } from '@nestjs/config'

async function bootstrap() {
    const app = await NestFactory.create(AppModule, { abortOnError: false })
    const configService = app.get(ConfigService)
    const port = configService.get<number>('PORT_SERVER') || 5000

    await app.listen(port, () => {
        console.log(`🚀 Server is running on http://localhost:${port}`)
    })
}
bootstrap()
