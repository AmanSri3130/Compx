import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  console.log("Updating SiteSetting with official WhatsApp number 9256372970...");
  const whatsappNumber = "919256372970";
  const contactPhone = "+91 9256372970";

  const updated = await prisma.siteSetting.upsert({
    where: { id: "default" },
    update: {
      whatsappNumber,
      contactPhone,
    },
    create: {
      id: "default",
      siteName: "CompX",
      upiQrImageUrl: "/images/phonepe-qr-aman.jpg",
      upiPayeeName: "Aman Shrivastava",
      upiId: "aman@phonepe",
      whatsappNumber,
      contactPhone,
      whatsappCommunityUrl: "https://chat.whatsapp.com/CDeKmgE9qY97JgJeOVjUTQ",
    },
  });

  console.log("Updated SiteSetting whatsappNumber successfully:", updated.whatsappNumber, updated.contactPhone);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
