import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function main() {
  console.log("Seeding Computer Networks Exam Notes...");

  // Find or select B.Tech CSE & IT category
  let category = await prisma.category.findUnique({
    where: { slug: "btech-cse-it" },
  });

  if (!category) {
    category = await prisma.category.findFirst({
      where: {
        OR: [
          { slug: { contains: "btech" } },
          { name: { contains: "B.Tech" } },
        ],
      },
    });
  }

  if (!category) {
    throw new Error("Category for B.Tech CSE not found");
  }

  const slug = "btech-computer-networks-comprehensive-notes";
  const driveUrl = "https://drive.google.com/drive/folders/1mb4B1GZKTilAMtnoFIdyqELIvTR-MuSG?usp=sharing";

  const noteData = {
    title: "Computer Networks: Comprehensive E-Notes & Study Guide (B.Tech)",
    slug,
    shortDescription: "Complete Exam-Oriented Notes for Semester Exams: Unit I to Unit V covering Physical, Data Link, Network, Transport, and Application Layer with Protocols, Routing & Security.",
    fullDescription: `### Computer Networks: Comprehensive E-Notes & Study Guide (B.Tech CS-301)
Specifically prepared for **University Semester Exams, Mid-terms, End-sems, and Technical Interviews**. Structured strictly according to the standard B.Tech Computer Science & Engineering syllabus.

#### 📚 Units & Syllabus Covered:
- **Unit I: Introduction & Physical Layer**
  - Network Topologies (Mesh, Star, Bus, Ring, Hybrid)
  - OSI Reference Model vs TCP/IP Protocol Suite
  - Transmission Media (Guided: Twisted Pair, Coaxial, Fiber Optic; Unguided: Radio, Microwave)
  - Switching Techniques: Circuit Switching, Packet Switching & Virtual Circuits
  
- **Unit II: Data Link Layer & Medium Access Control (MAC)**
  - Framing Techniques & Error Detection/Correction (Parity, CRC, Checksum, Hamming Code)
  - Flow Control Protocols: Stop-and-Wait, Go-Back-N ARQ, Selective Repeat ARQ
  - Channel Allocation & Multiple Access Protocols: Pure & Slotted ALOHA, CSMA/CD, CSMA/CA
  - Ethernet Standards & MAC Sublayer addressing

- **Unit III: Network Layer & Routing Algorithms**
  - IPv4 vs IPv6 Addressing, Subnetting, Supernetting & CIDR notation
  - Routing Algorithms: Distance Vector Routing (Bellman-Ford), Link State Routing (Dijkstra)
  - Hierarchical Routing, Broadcast & Multicast Routing
  - Congestion Control Principles: Leaky Bucket and Token Bucket Algorithms
  - Protocols: ARP, RARP, ICMP, IGMP, NAT, DHCP

- **Unit IV: Transport Layer & Congestion Control**
  - Process-to-Process Delivery, Port Addressing, Sockets
  - User Datagram Protocol (UDP): Segment Format, Checksum, Applications
  - Transmission Control Protocol (TCP): Connection Establishment (3-Way Handshake), Termination
  - TCP Flow Control (Sliding Window) & Congestion Control (Slow Start, Congestion Avoidance, Fast Retransmit, Fast Recovery)

- **Unit V: Application Layer & Network Security**
  - Domain Name System (DNS): Hierarchical namespace, DNS resolution, Resource Records
  - Core Protocols: HTTP/HTTPS, FTP, SMTP, POP3, IMAP, Telnet, SSH
  - Network Security Fundamentals: Symmetric (DES, AES) & Asymmetric Cryptography (RSA)
  - Digital Signatures, Firewalls, SSL/TLS, and Packet Filtering

#### 🎯 Highlights & What's Included:
- Crisp diagrams for all protocol handshakes and packet headers
- Solved numericals on Subnetting, CRC, Dijkstra, and Stop-and-Wait efficiency
- Previous 5 years university exam question patterns solved
- Instant access to organized Google Drive folder upon admin payment verification`,
    coverImage: "/images/computer-networks-cover.jpg",
    price: 99,
    mrp: 299,
    isFree: false,
    hasGst: false,
    gstPercent: 0,
    categoryId: category.id,
    subCategory: "Computer Science & Engineering",
    subject: "Computer Networks",
    classLevel: "B.Tech / B.E. / BCA / MCA",
    semester: "Semester 4 & 5",
    pagesCount: 185,
    language: "English",
    author: "CompX Academic Faculty & University Toppers",
    fileSize: "Drive Resource Folder (PDFs & Mindmaps)",
    format: "PDF & Cloud Drive",
    syllabus: "Standard University B.Tech CSE (CS-301) Syllabus",
    whatsIncluded: JSON.stringify([
      "Complete Unit I to Unit V Handwritten & Typed Study Notes",
      "All 5 Layer Architectures with Clear Colored Protocol Diagrams",
      "Step-by-step Subnetting & Numerical Formulas Cheat Sheet",
      "Previous Year Semester Exam Expected Questions & Answers",
      "Lifetime Access via Google Drive Folder upon Payment Verification"
    ]),
    tags: "computer networks, cn, btech, cse, semester exam, application layer, transport layer, data link layer, routing, gate cs",
    difficulty: "Exam-Oriented",
    editionYear: "2026-2027 Edition",
    status: "PUBLISHED",
    isFeatured: true,
    isTrending: true,
    isBestSeller: true,
    pdfPath: "drive",
    driveUrl: driveUrl,
    previewPdfPath: "/storage/previews/btech-os-dbms-notes.pdf",
    enableWatermark: true,
    metaTitle: "Computer Networks B.Tech Notes (Unit 1 to 5) - CompX",
    metaDescription: "Comprehensive B.Tech Computer Networks exam notes covering Physical, Data Link, Network, Transport, and Application Layer for semester exams.",
  };

  const existing = await prisma.note.findUnique({
    where: { slug },
  });

  if (existing) {
    const updated = await prisma.note.update({
      where: { slug },
      data: noteData,
    });
    console.log("Updated existing note:", updated.id, updated.title);
  } else {
    const created = await prisma.note.create({
      data: noteData,
    });
    console.log("Created new note:", created.id, created.title);
  }
}

main()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
