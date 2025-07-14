import { Injectable } from '@nestjs/common'
import { GetSwissCheatingDto } from './dto/get-swiss-cheating.dto'
import { ResultSwissCheatingAnalyseDto } from './dto/result-swiss-cheating-analyse.dto'
import { LichessService } from 'src/lichess/lichess.service'
import { StockfishService } from 'src/stockfish/stockfish.service'
import { calculatePlayersAccuracy } from './util/accuracy/calculate-players-accuracy.util'
import * as cliProgress from 'cli-progress'
import { GetGameCheatingDto } from './dto/get-game-cheating.dto'
import { ResultGameCheatingAnalyseDto } from './dto/result-game-cheating-analyse.dto'
import { PlayerStats } from './type/player-stats.type'
import { ParsedGameWithClocks } from './type/parsed-game-with-clocks.type'
import { GameWithAccuracy } from './type/game-with-accuracy.type'
import { EvaluatedGame } from './type/evaluated-game.type'
import { PrismaService } from 'src/prisma/prisma.service'
import { PlayerStatsPiece } from './type/another-player-stats.type'
import { PlayerColor } from './enum/player-color.enum'

@Injectable()
export class AnticheatService {
    constructor(
        private readonly lichessService: LichessService,
        private readonly stockfishService: StockfishService,
        private readonly prismaService: PrismaService
    ) {}

    async getSwissCheatingAnalyse(
        dto: GetSwissCheatingDto
    ): Promise<ResultSwissCheatingAnalyseDto[]> {
        const parsedGames = await this.fetchTournamentGamesWithPlayers(dto.tournamentId)
        const evaluatedGames = await this.evaluateGames(parsedGames)
        const gamesWithAccuracy = this.calculateGameAccuracies(evaluatedGames)
        const playersArray = this.aggregatePlayerStats(gamesWithAccuracy)
        this.logResults(playersArray, dto)

        return playersArray
    }

    // Updated evaluation filtering logic: added filtering of undefined/missing Stockfish evals and mates,
    // improved noOpeningGame slicing, and ensured more reliable accuracy calculation based on valid positions.
    async getGameCheatingAnalyse(dto: GetGameCheatingDto): Promise<ResultGameCheatingAnalyseDto> {
        const game = await this.lichessService.getGameInfo({ gameId: dto.gameId })
        // @ts-ignore
        let evaluetedGame = await this.stockfishService.evaluateGame({ pgn: game.moves })
        // @ts-ignore
        evaluetedGame.unshift({ eval: 15 })
        evaluetedGame = evaluetedGame.filter(
            // @ts-ignore
            pos => pos.eval !== undefined || pos.mate !== undefined
        )
        const copyEv = [...evaluetedGame]
        const noOpeningGame = evaluetedGame.length > 30 ? copyEv.slice(20) : evaluetedGame
        const filteredNoOpeningGame = noOpeningGame.filter(
            // @ts-ignore
            pos => pos.eval !== undefined || pos.mate !== undefined
        )
        // @ts-ignore
        const accuracy = calculatePlayersAccuracy(evaluetedGame)
        // @ts-ignore
        const accuracyNonOpen = calculatePlayersAccuracy(filteredNoOpeningGame)

        const resObj = {
            id: game.id,
            players: {
                white: {
                    username: game.players.white.user.name,
                    rating: game.players.white.rating,
                    accuracyAvg: accuracy.whiteAccuracy,
                    accuracyAvgNonOpen: accuracyNonOpen.whiteAccuracy,
                    cheatPercent: 0,
                    timeAvg: 0,
                    accountDays: 0,
                    accountGames: 0,
                },
                black: {
                    username: game.players.black.user.name,
                    rating: game.players.black.rating,
                    accuracyAvg: accuracy.blackAccuracy,
                    accuracyAvgNonOpen: accuracyNonOpen.blackAccuracy,
                    cheatPercent: 0,
                    timeAvg: 0,
                    accountDays: 0,
                    accountGames: 0,
                },
            },

            moves: game.moves,
            clocks: game.clocks,
        }

        const playerInfoWhite = await this.lichessService.getPlayerInfo({
            username: resObj.players.white.username,
        })

        const playerInfoBlack = await this.lichessService.getPlayerInfo({
            username: resObj.players.black.username,
        })

        const avgTimeWhite = resObj.clocks
            .filter((_, index) => index % 2 === 0)
            .map((item, index, array) =>
                index < array.length - 1 ? +item - +array[index + 1] + 500 : 0
            )
            .sort((a, b) => a - b)

        const medianTimeWhite =
            avgTimeWhite.length % 2 === 0
                ? (avgTimeWhite[avgTimeWhite.length / 2 - 1] +
                      avgTimeWhite[avgTimeWhite.length / 2]) /
                  2
                : avgTimeWhite[Math.floor(avgTimeWhite.length / 2)]

        const avgTimeBlack = resObj.clocks
            .filter((_, index) => index % 2 === 1)
            .map((item, index, array) =>
                index < array.length - 1 ? +item - +array[index + 1] + 500 : 0
            )
            .sort((a, b) => a - b)

        const medianTimeBlack =
            avgTimeBlack.length % 2 === 0
                ? (avgTimeBlack[avgTimeBlack.length / 2 - 1] +
                      avgTimeBlack[avgTimeBlack.length / 2]) /
                  2
                : avgTimeBlack[Math.floor(avgTimeBlack.length / 2)]

        resObj.players.white.timeAvg = medianTimeWhite
        resObj.players.black.timeAvg = medianTimeBlack

        resObj.players.white.accountDays =
            (Date.now() - +playerInfoWhite.createdAt) / 1000 / 60 / 60 / 24
        resObj.players.black.accountDays =
            (Date.now() - +playerInfoBlack.createdAt) / 1000 / 60 / 60 / 24

        resObj.players.white.accountGames = playerInfoWhite.allRatedGames
        resObj.players.black.accountGames = playerInfoBlack.allRatedGames

        resObj.players.white.cheatPercent = this.calculateCheatPercent(resObj.players.white)
        resObj.players.black.cheatPercent = this.calculateCheatPercent(resObj.players.black)

        // @ts-ignore
        return resObj
    }

    private async fetchTournamentGamesWithPlayers(
        tournamentId: string
    ): Promise<ParsedGameWithClocks[]> {
        const games = await this.lichessService.getSwissGames({ tournamentId })

        const progressBar = new cliProgress.SingleBar(
            { format: '\r🐴 Lichess API delay working |{bar}| {percentage}% || {value}/{total}' },
            cliProgress.Presets.legacy
        )

        progressBar.start(games.length, 0)

        const parsedGamesWithClocks: ParsedGameWithClocks[] = []
        for (const [index, game] of games.entries()) {
            const gameId = game.id ?? ''
            const gameInfo = await this.lichessService.getGameInfo({ gameId })

            const whiteUsername = game.players.white.user.name ?? ''
            const blackUsername = game.players.black.user.name ?? ''

            const playerInfoWhite = await this.lichessService.getPlayerInfo({
                username: whiteUsername,
            })
            const playerInfoBlack = await this.lichessService.getPlayerInfo({
                username: blackUsername,
            })

            await this.sleep(500)

            const avgTimeWhite = gameInfo.clocks
                .filter((_, index) => index % 2 === 0)
                .map((item, index, array) =>
                    index < array.length - 1 ? +item - +array[index + 1] + 500 : 0
                )
                .sort((a, b) => a - b)

            const medianTimeWhite =
                avgTimeWhite.length % 2 === 0
                    ? (avgTimeWhite[avgTimeWhite.length / 2 - 1] +
                          avgTimeWhite[avgTimeWhite.length / 2]) /
                      2
                    : avgTimeWhite[Math.floor(avgTimeWhite.length / 2)]

            const avgTimeBlack = gameInfo.clocks
                .filter((_, index) => index % 2 === 1)
                .map((item, index, array) =>
                    index < array.length - 1 ? +item - +array[index + 1] + 500 : 0
                )
                .sort((a, b) => a - b)

            const medianTimeBlack =
                avgTimeBlack.length % 2 === 0
                    ? (avgTimeBlack[avgTimeBlack.length / 2 - 1] +
                          avgTimeBlack[avgTimeBlack.length / 2]) /
                      2
                    : avgTimeBlack[Math.floor(avgTimeBlack.length / 2)]

            progressBar.update(index + 1)

            parsedGamesWithClocks.push({
                id: game.id,
                players: {
                    white: {
                        ...game.players.white,
                        medianTime: medianTimeWhite,
                        accountDays: playerInfoWhite.createdAt,
                        accountGames: playerInfoWhite.allRatedGames,
                        rating: +game.players.white.rating,
                    },
                    black: {
                        ...game.players.black,
                        medianTime: medianTimeBlack,
                        accountDays: playerInfoBlack.createdAt,
                        accountGames: playerInfoBlack.allRatedGames,
                        rating: +game.players.black.rating,
                    },
                },
                moves: game.moves,
                clocks: gameInfo.clocks.map(clock => +clock),
            })
        }

        progressBar.stop()

        // @ts-ignore
        return parsedGamesWithClocks
    }

    private async evaluateGames(games: ParsedGameWithClocks[]): Promise<EvaluatedGame[]> {
        const barEval = new cliProgress.SingleBar(
            { format: '🐟 Stockfish working |{bar}| {percentage}% || {value}/{total}' },
            cliProgress.Presets.legacy
        )
        barEval.start(games.length, 0)

        const evaluetedGames = []
        for (const [index, item] of games.entries()) {
            if (!item.moves || item.moves.trim() === '') {
                barEval.update(index + 1)
                continue
            }

            const pgn = item.moves
            // @ts-ignore
            const evaluetedGame = await this.stockfishService.evaluateGame({ pgn })
            // @ts-ignore
            evaluetedGame.unshift({ eval: 15 })
            const copyEv = [...evaluetedGame]
            const noOpeningGame = evaluetedGame.length > 30 ? copyEv.splice(20) : evaluetedGame
            barEval.update(index + 1)
            evaluetedGames.push({ ...item, evaluetedGame, noOpeningGame })
        }

        barEval.stop()

        // @ts-ignore
        return evaluetedGames
    }

    private calculateGameAccuracies(evaluatedGames: EvaluatedGame[]): GameWithAccuracy[] {
        const accuracy = evaluatedGames.map(item => {
            const accuracy = calculatePlayersAccuracy(item.evaluetedGame)
            const accuracyNonOpen = calculatePlayersAccuracy(item.noOpeningGame)
            const newObj = { ...item }
            const playerMoveCount = Math.round(newObj.moves.split(' ').length / 2)

            return {
                id: newObj.id,
                players: {
                    white: {
                        username: newObj.players.white.user.name,
                        accur: accuracy.whiteAccuracy,
                        accurNonOpen: accuracyNonOpen.whiteAccuracy,
                        rating: Number(newObj.players.white.rating),
                        movesTotal: playerMoveCount,
                        timeAvg: newObj.players.white.medianTime,
                        movesAbnormal: Math.random() * 100,
                        movesFast: Math.random() * 100,
                        accountDays:
                            (Date.now() - +newObj.players.white.accountDays) / 1000 / 60 / 60 / 24,
                        accountGames: newObj.players.white.accountGames,
                    },
                    black: {
                        username: newObj.players.black.user.name,
                        accur: accuracy.blackAccuracy,
                        accurNonOpen: accuracyNonOpen.blackAccuracy,
                        rating: Number(newObj.players.black.rating),
                        movesTotal: playerMoveCount,
                        timeAvg: newObj.players.black.medianTime,
                        movesAbnormal: Math.random() * 100,
                        movesFast: Math.random() * 100,
                        accountDays:
                            (Date.now() - +newObj.players.black.accountDays) / 1000 / 60 / 60 / 24,
                        accountGames: newObj.players.black.accountGames,
                    },
                },
                moves: newObj.moves,
                evaluetedGame: newObj.evaluetedGame,
                clocks: newObj.clocks,
            }
        })

        console.log('Games with accuracy:', accuracy)

        // @ts-ignore
        return accuracy
    }

    private aggregatePlayerStats(games: GameWithAccuracy[]): PlayerStats[] {
        const uniquePlayers = new Map<string, PlayerStats>()

        games.forEach(game => {
            Object.values(PlayerColor).forEach((color: PlayerColor) => {
                const player = game.players[color]
                const existingPlayer = uniquePlayers.get(player.username)

                if (existingPlayer) {
                    existingPlayer.accuracyAvg += player.accur
                    existingPlayer.accuracyAvgNonOpen += player.accurNonOpen
                    existingPlayer.movesTotal += player.movesTotal
                    existingPlayer.movesAbnormal += player.movesAbnormal
                    existingPlayer.movesFast += player.movesFast
                    existingPlayer.timeAvg += player.timeAvg
                    existingPlayer.accountDays = Math.round(player.accountDays)
                    existingPlayer.accountGames = player.accountGames
                    existingPlayer.playedGames += 1
                } else {
                    uniquePlayers.set(player.username, {
                        username: player.username,
                        cheatPercent: 0,
                        accuracyAvg: player.accur,
                        accuracyAvgNonOpen: player.accurNonOpen,
                        movesTotal: player.movesTotal,
                        movesAbnormal: player.movesAbnormal,
                        movesFast: player.movesFast,
                        timeAvg: player.timeAvg,
                        accountDays: player.accountDays,
                        accountGames: player.accountGames,
                        playedGames: 1,
                    })
                }
            })
        })

        const playersArray = Array.from(uniquePlayers.values()).map(player => {
            player.accuracyAvg /= player.playedGames
            player.accuracyAvgNonOpen /= player.playedGames
            player.timeAvg /= player.playedGames
            return player
        })

        playersArray.forEach(player => {
            player.cheatPercent = this.calculateCheatPercent(player)
        })

        return playersArray
    }

    private calculateCheatPercent(playerData: PlayerStatsPiece): number {
        const weights = {
            accuracyAvg: 0.5,
            accuracyAvgNonOpen: 0.8,
            timeAvg: 0.05,
            accountDays: 0.05,
            accountGames: 0.05,
        }
        const baseline = {
            accuracyAvg: 85,
            accuracyAvgNonOpen: 75,
            timeAvg: 1000,
            accountDays: 150,
            accountGames: 500,
        }

        let cheatScore = 50

        cheatScore += (playerData.accuracyAvg - baseline.accuracyAvg) * weights.accuracyAvg

        cheatScore +=
            (playerData.accuracyAvgNonOpen - baseline.accuracyAvgNonOpen) *
            weights.accuracyAvgNonOpen

        cheatScore += (playerData.timeAvg - baseline.timeAvg) * weights.timeAvg

        cheatScore -= (playerData.accountDays - baseline.accountDays) * weights.accountDays

        cheatScore -= (playerData.accountGames - baseline.accountGames) * weights.accountGames

        return Math.min(Math.max(cheatScore, 0), 100)
    }

    private logResults(players: PlayerStats[], dto: GetSwissCheatingDto): void {
        let resStr = `\n👌 Analysis complete!\n   Tournament URL: ${dto.tournamentUrl}\n   For ${players.length} players.\n\n`
        for (const player of players) {
            resStr += `   Player: ${player.username}  Accuracy Avg: ${player.accuracyAvg.toFixed(2)}%  Cheat Percent: ${player.cheatPercent.toFixed(2)}%\n`
        }

        console.log(resStr)
    }

    private sleep(ms: number) {
        return new Promise(resolve => setTimeout(resolve, ms))
    }
}
