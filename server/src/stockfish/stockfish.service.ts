import { Injectable } from '@nestjs/common'
import { spawn } from 'child_process'
import { execSync } from 'child_process'
import { EvalDto } from './dto/eval.dto'
import { GameDto } from './dto/game.dto'
import { convertMovesToFEN } from './util/convert-string-to-fen.util'

@Injectable()
export class StockfishService {
    constructor() {}

    async evaluateGame(dto: GameDto): Promise<EvalDto[]> {
        try {
            const stockfishPath = execSync('which stockfish').toString().trim()
            const stockfish = spawn(stockfishPath)
            const depth = 15
            const evaluations: EvalDto[] = []

            const fens = convertMovesToFEN(dto.pgn)
            const isWhiteToMove = fens[0].split(' ')[1] === 'w'

            function send(cmd: string) {
                stockfish.stdin.write(`${cmd}\n`)
            }

            return new Promise((resolve, reject) => {
                let index = 0
                let buffer = ''
                let ready = false

                stockfish.stdout.on('data', data => {
                    buffer += data.toString()

                    if (!ready && buffer.includes('readyok')) {
                        ready = true
                        buffer = ''
                        return nextMove()
                    }

                    const match = buffer.match(
                        new RegExp(`info depth ${depth} .* score (cp|mate) (-?\\d+)`)
                    )

                    if (match) {
                        const [, type, valueStr] = match
                        buffer = ''
                        return handleScore(type, parseInt(valueStr, 10))
                    }

                    if (buffer.includes('bestmove (none)')) {
                        send('quit')
                        return resolve(evaluations)
                    }

                    if (buffer.includes('bestmove') || buffer.includes('info')) {
                        buffer = ''
                    }
                })

                stockfish.stderr.on('data', data => {
                    reject(new Error(`\n\n¯\\_(ツ)_/¯ Stockfish error: ${data.toString()}\n`))
                })

                send('uci')
                send('setoption name Threads value 8')
                send('isready')

                function nextMove() {
                    if (index < fens.length) {
                        send(`position fen ${fens[index]}`)
                        send(`go depth ${depth}`)
                    } else {
                        send('quit')
                        resolve(evaluations)
                    }
                }

                function handleScore(type: string, value: number) {
                    const isWhite = (index % 2 === 0) === isWhiteToMove
                    const score = isWhite ? value : -value
                    evaluations.push(type === 'cp' ? { eval: score } : { mate: score })
                    index++
                    nextMove()
                }
            })
        } catch (e) {
            throw new Error(`\n\n¯\\_(ツ)_/¯ evaluateGame: ${e.message}\n`)
        }
    }
}
