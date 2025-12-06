// prisma/seed.ts
import { PrismaClient } from "@prisma/client"
import { faker } from "@faker-js/faker"

const prisma = new PrismaClient()

async function main() {
  console.log("🌱 Seeding chat sessions & messages...")

  // Fetch existing users (assume ids 1 → 21 already exist)
  const users = await prisma.user.findMany({
    where: { id: { lte: 21 } },
  })

  const user21 = users.find(u => u.id === 21)
  if (!user21) throw new Error("User with id=21 must exist before seeding!")

  // --- CHAT SESSIONS ---
  for (let i = 0; i < 10; i++) {
    // Pick 1–3 other users randomly
    const otherUsers = faker.helpers.arrayElements(
      users.filter(u => u.id !== 21),
      { min: 1, max: 3 }
    )
    const sessionUsers = [user21, ...otherUsers]

    // Create dummy post to satisfy postId relation
    const post = await prisma.post.create({
      data: {
        title: faker.lorem.sentence(),
        content: faker.lorem.paragraph(),
        userId: faker.helpers.arrayElement(users).id,
      },
    })

    const session = await prisma.chatSession.create({
      data: {
        postId: post.id,
        users: {
          connect: sessionUsers.map(u => ({ id: u.id })),
        },
      },
      include: { users: true },
    })

    // --- MESSAGES ---
    for (let j = 0; j < faker.number.int({ min: 4, max: 8 }); j++) {
      const sender = faker.helpers.arrayElement(sessionUsers)
      await prisma.message.create({
        data: {
          sessionId: session.id,
          senderId: sender.id,
          text: faker.lorem.sentence(),
        },
      })
    }

    console.log(`💬 Created chat session ${session.id} with ${session.users.length} users`)
  }

  console.log("✅ Seeding complete!")
}

main()
  .catch(err => {
    console.error(err)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
