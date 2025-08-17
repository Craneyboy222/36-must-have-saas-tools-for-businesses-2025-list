import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();
(async () => {
  try {
    await prisma.item.create({ data: { title: "Getting started with 36 Must-Have SaaS Tools For Businesses [2025 List]", description: "Your first record in the system." } });
  } finally {
    await prisma.$disconnect();
  }
})();
