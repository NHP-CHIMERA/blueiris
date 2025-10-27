import queryDbPersons from "./query";
import seedDb from "./seed";
import { prisma } from "@/lib/db/prisma";

(async () => {
  const runSeed = process.argv.includes("--seed");
  const runQuery = process.argv.includes("--query");
  if (runSeed) {
    await seedDb();
    console.log("Database Seeded");
  }

  if (runQuery) {
    await queryDbPersons();
    console.log("database query ran");
  }
})()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
