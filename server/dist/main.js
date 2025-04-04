"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("./app.module");
require("dotenv/config");
async function bootstrap() {
    const app = await core_1.NestFactory.create(app_module_1.AppModule, { abortOnError: false });
    await app.listen(process.env.PORT ?? 5000, () => {
        console.log(process.env.PORT);
    });
}
bootstrap();
//# sourceMappingURL=main.js.map