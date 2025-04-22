-- CreateTable
CREATE TABLE "GameAnalysis" (
    "id" SERIAL NOT NULL,
    "username" TEXT NOT NULL,
    "cheatPercent" DOUBLE PRECISION NOT NULL,
    "accuracyAvg" DOUBLE PRECISION NOT NULL,
    "accuracyAvgNonOpen" DOUBLE PRECISION NOT NULL,
    "movesTotal" INTEGER NOT NULL,
    "movesAbnormal" INTEGER NOT NULL,
    "movesFast" INTEGER NOT NULL,
    "timeAvg" DOUBLE PRECISION NOT NULL,
    "accountDays" INTEGER NOT NULL,
    "accountGames" INTEGER NOT NULL,
    "playedGames" INTEGER NOT NULL,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "GameAnalysis_pkey" PRIMARY KEY ("id")
);
