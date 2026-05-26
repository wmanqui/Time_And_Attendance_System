-- AlterTable
ALTER TABLE "Attendance" ADD COLUMN     "autoClosed" BOOLEAN NOT NULL DEFAULT false,
ADD COLUMN     "autoClosedAt" TIMESTAMP(3);
