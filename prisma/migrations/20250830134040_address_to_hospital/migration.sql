/*
  Warnings:

  - Added the required column `address` to the `Hospital` table without a default value. This is not possible if the table is not empty.
  - Made the column `name` on table `Hospital` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "public"."Hospital" ADD COLUMN     "address" TEXT NOT NULL,
ALTER COLUMN "name" SET NOT NULL;
