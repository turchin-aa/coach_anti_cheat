export interface PlayerInfoApi {
    id: string
    username: string
    perfs: { bullet: { games: number } }
    createdAt: number
    playTime: { total: number }
    count: { rated: number }
    allNonBulletGames: number
}
