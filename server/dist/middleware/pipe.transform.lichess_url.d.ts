import { PipeTransform } from '@nestjs/common';
export declare class ParseLichessUrlPipe implements PipeTransform {
    transform(value: string): string;
}
