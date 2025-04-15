import { Injectable } from '@nestjs/common'
import { GetSwissGamesDto } from './dto/get-swiss-games.dto'
import { AxiosResponse } from 'axios'
import { HttpService } from '@nestjs/axios'
import { SwissGamesResponseDto } from './dto/swiss-games-res.dto'
import { GetPlayerInfoDto } from './dto/get-player-info.dto'
import { PlayerInfoResponseDto } from './dto/player-info-res.dto'
import { GetGameAnalysisDto } from './dto/get-game-analysis.dto'
import { GameAnalysisResponseDto } from './dto/game-analysis-res.dto'
// import { readNdJsonStream } from './utility/nodejs-ndjson-stream-reader';

@Injectable()
export class LichessService {
    constructor(private readonly httpService: HttpService) {}

    async getSwissGames(dto: GetSwissGamesDto): Promise<AxiosResponse<SwissGamesResponseDto>> {
        try {
            const url = `https://lichess.org/api/swiss/${dto.tournamentId}/games`
            const headers = {
                Authorization: `Bearer ${process.env.TOKEN_LICHESS_API}`,
                Accept: 'application/x-ndjson',
            }
            const response = await this.httpService.axiosRef.get(url, {
                headers,
                responseType: 'text',
            })

            console.log(JSON.parse(response.data.split('\n')[1]))

            // const games = response.data
            //   .split('\n')
            //   .filter((line: any) => line.trim().length > 0)
            //   .map((line: any) => JSON.parse(line));

            // console.log(games);

            // const response1 = await fetch(url, {
            //   headers,
            // });

            // readNdJsonStream((data) => {
            //   console.log(data); // <-- тут кожна гра виводиться окремо
            // })(response1);

            return response.data
        } catch (e) {
            throw new Error(`\n\n¯\\_(ツ)_/¯ getSwissGames: ${e.message}\n`)
        }
    }

    async getPlayerInfo(dto: GetPlayerInfoDto): Promise<PlayerInfoResponseDto> {
        try {
            const url = `https://lichess.org/api/user/${dto.username}`
            const headers = {
                Authorization: `Bearer ${process.env.TOKEN_LICHESS_API}`,
                Accept: 'application/x-ndjson',
            }
            const response: AxiosResponse = await this.httpService.axiosRef.get(url, {
                headers,
            })

            const rawData = response.data

            const playerInfo: PlayerInfoResponseDto = {
                id: rawData.id,
                username: rawData.username,
                createdAt: rawData.createdAt,
                playTimeTotal: rawData.playTime.total,
                allRatedGames: rawData.count.rated,
                allNonBulletGames: rawData.count.rated - (rawData.perfs?.bullet?.games || 0),
            }

            return playerInfo
        } catch (e) {
            throw new Error(`\n\n¯\\_(ツ)_/¯ getPlayerInfo: ${e.message}\n`)
        }
    }

    async getGameAnalysis(
        dto: GetGameAnalysisDto
    ): Promise<AxiosResponse<GameAnalysisResponseDto>> {
        try {
            const url = `https://lichess.org/${dto.gameId}/request-analysis`
            const headers = {
                Authorization: `Bearer ${process.env.TOKEN_LICHESS_API}`,
                'Content-Type': 'application/json',
            }
            const response = await this.httpService.axiosRef.post(
                url,
                {},
                {
                    headers,
                }
            )

            return response.data
        } catch (e) {
            throw new Error(`\n\n¯\\_(ツ)_/¯ getGameAnalysis: ${e.message}\n`)
        }
    }
}
