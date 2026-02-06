import "dotenv/config";
import pkg from "@prisma/client";
const { PrismaClient } = pkg;
import { PrismaPg } from "@prisma/adapter-pg";
import pg from "pg";

const pool = new pg.Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

async function main() {
  console.log("🌱 Iniciando seed...");

  await prisma.song.deleteMany();

  await prisma.song.createMany({
    data: [{
        title: "Mayas",
        artist: "Phl Notunrboy",
        album: "SwagBoy",
        likes: 1500
        },
        {
        title: "Sky",
        artist: "Playboi Carti",
        album: "Whole Lotta Red",
        likes: 2500
    }, {
        title: "Yeat",
        artist: "Sorry Bout That",
        album: "Up 2 Më",
        likes: 3000
    }, {
        title: "Not like us",
        artist: "Kendrick Lamar",
        album: "Not like us"
      },
    {
        title: "Tiramisu",
        artist: "Don Toliver",
        album: "OCTANE",
        likes: 1800
        
    }],
  });

  console.log("✅ Seed concluído!");
}

main()
  .catch((e) => {
    console.error("❌ Erro no seed:", e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
