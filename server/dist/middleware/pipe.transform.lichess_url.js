"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ParseLichessUrlPipe = void 0;
const common_1 = require("@nestjs/common");
let ParseLichessUrlPipe = class ParseLichessUrlPipe {
    transform(value) {
        if (!value.startsWith('https://lichess.org/swiss/')) {
            throw new common_1.BadRequestException('Invalid Lichess Swiss tournament URL');
        }
        const tournamentId = value.split('/').pop();
        return `https://lichess.org/api/swiss/${tournamentId}/games?pgnInJson=true`;
    }
};
exports.ParseLichessUrlPipe = ParseLichessUrlPipe;
exports.ParseLichessUrlPipe = ParseLichessUrlPipe = __decorate([
    (0, common_1.Injectable)()
], ParseLichessUrlPipe);
//# sourceMappingURL=pipe.transform.lichess_url.js.map