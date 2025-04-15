import { PartialType } from '@nestjs/mapped-types'
import { CreateStockfishDto } from './create-stockfish.dto'

export class UpdateStockfishDto extends PartialType(CreateStockfishDto) {}
