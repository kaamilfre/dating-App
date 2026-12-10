-- AlterTable
ALTER TABLE "users" ALTER COLUMN "profile" DROP NOT NULL,
ALTER COLUMN "profile" SET DEFAULT 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhkCIhHjLzGa0sMVjufTui3vq5A5P2Uf0YLXPrDwOaqA&s=10';
