import { Injectable } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';

@Injectable()
export class AppService {
  constructor(private readonly httpService: HttpService) {}

  getHello(): string {
    return 'Coach lichess!';
  }

  async getSwissGames(): Promise<any> {
    try {
      const response = await firstValueFrom(
        this.httpService.get(
          'https://lichess.org/api/swiss/mEWSBgMk/games?pgnInJson=true',
        ),
      );
      console.log(response);
      return response.data;
    } catch (error) {
      throw new Error(`Error fetching Swiss games: ${error.message}`);
    }
  }
}
