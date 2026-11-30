import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  const categories = await prisma.category.findMany({
    select: { id: true, name: true, slug: true, parentId: true },
  });
  console.log("Categories found:", categories.length);
  for (const c of categories) {
    if (c.slug.includes("btech") || c.slug.includes("engineering") || c.slug.includes("cs") || c.name.toLowerCase().includes("b.tech")) {
      console.log(JSON.stringify(c));
    }
  }
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
