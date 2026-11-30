import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  console.log("Updating SiteSetting with Aman Shrivastava PhonePe QR code...");
  const upiQrImageUrl = "/images/phonepe-qr-aman.jpg";
  const upiPayeeName = "Aman Shrivastava";
  const upiId = "aman@phonepe"; // Default reference

  const updated = await prisma.siteSetting.upsert({
    where: { id: "default" },
    update: {
      upiQrImageUrl,
      upiPayeeName,
    },
    create: {
      id: "default",
      siteName: "CompX",
      upiQrImageUrl,
      upiPayeeName,
      upiId,
      whatsappNumber: "919876543210",
      whatsappCommunityUrl: "https://chat.whatsapp.com/CDeKmgE9qY97JgJeOVjUTQ",
    },
  });

  console.log("Updated SiteSetting successfully:", updated.upiQrImageUrl, updated.upiPayeeName);
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
