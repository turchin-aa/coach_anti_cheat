import { Injectable } from '@nestjs/common'
import { HttpService } from '@nestjs/axios'
import { FenDto } from './dto/fen.dto'
import { ResStockfishFenDto } from './dto/res-stockfish-api.dto'
import { ResponseStockfishApi } from './type/res-stockfish-api.type'

@Injectable()
export class StockfishService {
    constructor(private readonly httpService: HttpService) {}

    async analyseFen(dto: FenDto): Promise<ResStockfishFenDto> {
        try {
            const url = `https://stockfish.online/api/s/v2.php?fen=${dto.fenString}&depth=12`
            const response = await this.httpService.axiosRef.get<ResponseStockfishApi>(url)
            const { success, evaluation, bestmove } = response.data
            return { success, evaluation, bestmove }
        } catch (e) {
            throw new Error(`\n\n¯\\_(ツ)_/¯ analyseFen: ${e.message}\n`)
        }
    }
}
