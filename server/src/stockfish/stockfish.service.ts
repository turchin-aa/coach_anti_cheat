import { Injectable } from '@nestjs/common'
import { spawn } from 'child_process'
import { execSync } from 'child_process'
import { LineEvalDto } from './dto/eval.dto'
import { MultiEvalDto } from './dto/eval.dto'
import { GameDto } from './dto/game.dto'
import { convertMovesToFEN } from './util/convert-string-to-fen.util'

@Injectable()
export class StockfishService {
    constructor() {}

    async evaluateGame(dto: GameDto): Promise<MultiEvalDto[]> {
        const stockfishPath = execSync('which stockfish').toString().trim()
        const stockfish = spawn(stockfishPath)
        const depth = 15
        const multipv = 5
        const results: MultiEvalDto[] = []
        const fens = convertMovesToFEN(dto.pgn)

        function send(cmd: string) {
            stockfish.stdin.write(`${cmd}\n`)
        }

        return new Promise((resolve, reject) => {
            let index = 0
            let buffer = ''
            let currentLines: LineEvalDto[] = []

            stockfish.stdout.on('data', data => {
                buffer += data.toString()

                const lines = buffer.split('\n')
                for (const line of lines) {
                    if (line.includes(`info`) && line.includes(`multipv`)) {
                        const match = line.match(/multipv (\d+).*score (cp|mate) (-?\d+).* pv (.+)/)
                        if (match) {
                            const [, mpvStr, type, valueStr, pvMoves] = match
                            const lineEval: LineEvalDto = {
                                line: pvMoves,
                                eval: type === 'cp' ? parseInt(valueStr) : undefined,
                                mate: type === 'mate' ? parseInt(valueStr) : undefined,
                            }
                            currentLines[parseInt(mpvStr) - 1] = lineEval
                        }
                    }

                    if (line.includes('bestmove')) {
                        currentLines.sort(
                            (a, b) => (b.eval ?? b.mate ?? 0) - (a.eval ?? a.mate ?? 0)
                        )

                        results.push({
                            moveIndex: index,
                            lines: [...currentLines],
                        })
                        currentLines = []
                        index++
                        if (index < fens.length) {
                            send(`position fen ${fens[index]}`)
                            send(`go depth ${depth}`)
                        } else {
                            send('quit')
                            resolve(results)
                        }
                    }
                }
                buffer = ''
            })

            stockfish.stderr.on('data', data => {
                reject(new Error(`Stockfish error: ${data.toString()}`))
            })

            send('uci')
            send(`setoption name Threads value 8`)
            send(`setoption name MultiPV value ${multipv}`)
            send('isready')

            stockfish.stdout.once('data', () => {
                send(`position fen ${fens[index]}`)
                send(`go depth ${depth}`)
            })
        })
    }
}
