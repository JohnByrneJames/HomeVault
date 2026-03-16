-- AlterTable
ALTER TABLE "Item" ADD COLUMN     "condition" TEXT,
ADD COLUMN     "estimatedValue" DOUBLE PRECISION,
ADD COLUMN     "imageUrl" TEXT,
ADD COLUMN     "notes" TEXT,
ADD COLUMN     "purchaseDate" TIMESTAMP(3),
ADD COLUMN     "purchaseLocation" TEXT,
ADD COLUMN     "serialNumber" TEXT,
ADD COLUMN     "warrantyExpiry" TIMESTAMP(3);
