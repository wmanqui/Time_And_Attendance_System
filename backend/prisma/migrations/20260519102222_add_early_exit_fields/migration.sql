-- AlterTable
ALTER TABLE "Attendance" ADD COLUMN     "completedShift" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "earlyExitMinutes" INTEGER NOT NULL DEFAULT 0,
ADD COLUMN     "isEarlyExit" BOOLEAN NOT NULL DEFAULT false;
