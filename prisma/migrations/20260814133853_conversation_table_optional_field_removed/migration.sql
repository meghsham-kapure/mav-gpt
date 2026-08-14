/*
  Warnings:

  - Made the column `isPinned` on table `Conversation` required. This step will fail if there are existing NULL values in that column.
  - Made the column `isArchived` on table `Conversation` required. This step will fail if there are existing NULL values in that column.

*/
-- AlterTable
ALTER TABLE "Conversation" ALTER COLUMN "isPinned" SET NOT NULL,
ALTER COLUMN "isArchived" SET NOT NULL;
