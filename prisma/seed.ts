import { PrismaClient } from "../generated/prisma/client";

const prisma = new PrismaClient();

async function main() {
  await prisma.student.upsert({
    where: { email: "andiledube@gmail.com" },
    update: {},
    create: {
      firstName: "Andile",
      lastName: "Dube",
      email: "andiledube@gmail.com",
      course: "6",
    },
  });

  console.log("Sample student seed completed.");
}

main()
  .catch((error: unknown) => {
    console.error("Could not seed the sample student:", error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
