import { HttpService } from '@nestjs/axios';
import { Injectable } from '@nestjs/common';

import { GameInfoResponseDto } from './dto/game-info-res.dto';
import { GetAllGamesDto } from './dto/get-all-games.dto';
import { GetGameInfoDto } from './dto/get-game-info.dto';
import { GetPlayerInfoDto } from './dto/get-player-info.dto';
import { GetSwissGamesDto } from './dto/get-swiss-games.dto';
import { PlayerInfoResponseDto } from './dto/player-info-res.dto';
import { PlayerInfoApi } from './type/get-player-info-api.type';
import { GetSwissGamesApiRes } from './type/get-swiss-games-api.type';

@Injectable()
export class LichessService {
    constructor(private readonly httpService: HttpService) { }

    async getSwissGames(dto: GetSwissGamesDto): Promise<GetSwissGamesApiRes[]> {
        try {
            const url = `https://lichess.org/api/swiss/${dto.tournamentId}/games`
            const headers = {
                Authorization: `Bearer ${process.env.TOKEN_LICHESS_API}`,
                Accept: 'application/x-ndjson',
            }
            const response = await this.httpService.axiosRef.get<string>(url, {
                headers,
                responseType: 'text',
            })

            const data = response.data.split('\n')
            const parsedData: GetSwissGamesApiRes[] = data.filter(Boolean).map(e => {
                return JSON.parse(e)
            })
            return parsedData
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
            const response = await this.httpService.axiosRef.get<PlayerInfoApi>(url, {
                headers,
            })

            const rawData = response.data

            return {
                id: rawData.id,
                username: rawData.username,
                createdAt: rawData.createdAt,
                playTimeTotal: rawData.playTime.total,
                allRatedGames: rawData.count.rated,
                allNonBulletGames: rawData.count.rated - (rawData.perfs?.bullet?.games || 0),
            }
        } catch (e) {
            throw new Error(`\n\n¯\\_(ツ)_/¯ getPlayerInfo: ${e.message}\n`)
        }
    }

    async getGameInfo(dto: GetGameInfoDto): Promise<GameInfoResponseDto> {
        try {
            const url = `https://lichess.org/game/export/${dto.gameId}`

            const response = await this.httpService.axiosRef.get(url)

            return response.data
        } catch (e) {
            throw new Error(`\n\n¯\\_(ツ)_/¯ getGameInfo: ${e.message}\n`)
        }
    }

    async getAllGames(dto: GetAllGamesDto): Promise<string[]> {
        try {
            const { username, max = 20 } = dto // changed for time purposes and reactivity of user choice, can be changed to >100
            const url = `https://lichess.org/api/games/user/${username}?analysed=true&moves=false&max=${max}&rated=true&accuracy=true&perfType=blitz,rapid,classical`
            const headers = {
                Authorization: `Bearer ${process.env.TOKEN_LICHESS_API}`,
                Accept: 'application/x-ndjson', // translate to JSON
            }

            const response = await this.httpService.axiosRef.get<string>(url, {
                headers,
                responseType: 'text',
            })

            const lines = response.data.split('\n').filter(Boolean)
            return lines
        } catch (e) {
            throw new Error(`\n\n¯\\_(ツ)_/¯ getAllGames: ${e.message}\n`)
        }
    }
}
