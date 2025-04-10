import { Controller, Get, Query } from '@nestjs/common';

import { AppService } from './app.service';
import { ParseLichessUrlPipe } from './middleware/pipe.transform.lichess_url';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) { }

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('get_swiss_games')
  getSwissGames(@Query('url', ParseLichessUrlPipe) url: string): Promise<unknown> {
    return this.appService.getSwissGames(url);
  }
}
