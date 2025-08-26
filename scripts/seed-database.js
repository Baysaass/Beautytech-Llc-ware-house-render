const { PrismaClient } = require("@prisma/client")
const bcrypt = require("bcrypt")

const prisma = new PrismaClient()

async function main() {
  console.log("🌱 Seeding database...")

  // Clear existing data
  await prisma.return.deleteMany()
  await prisma.stockMovement.deleteMany()
  await prisma.sale.deleteMany()
  await prisma.product.deleteMany()
  await prisma.user.deleteMany()

  // Create users
  const adminPassword = await bcrypt.hash("admin123", 10)
  const sellerPassword = await bcrypt.hash("seller123", 10)

  const admin = await prisma.user.create({
    data: {
      username: "admin",
      password: adminPassword,
      role: "admin",
      name: "Админ Менежер",
    },
  })

  const seller1 = await prisma.user.create({
    data: {
      username: "seller1",
      password: sellerPassword,
      role: "seller",
      name: "Болдбаатар",
    },
  })

  const seller2 = await prisma.user.create({
    data: {
      username: "seller2",
      password: sellerPassword,
      role: "seller",
      name: "Оюунчимэг",
    },
  })

  console.log("✅ Users created")

  // Create products with realistic beauty salon items
  const products = [
    // Гоо сайхны бүтээгдэхүүн
    {
      name: "L'Oreal Шампунь",
      category: "Үсний арчилгаа",
      price: 25000,
      stock: 50,
      minStock: 10,
      expiryDate: new Date("2025-12-31"),
    },
    {
      name: "Pantene Кондиционер",
      category: "Үсний арчилгаа",
      price: 22000,
      stock: 35,
      minStock: 8,
      expiryDate: new Date("2025-11-15"),
    },
    {
      name: "Garnier Үсний маск",
      category: "Үсний арчилгаа",
      price: 18000,
      stock: 25,
      minStock: 5,
      expiryDate: new Date("2025-10-20"),
    },
    {
      name: "Schwarzkopf Үсний будаг",
      category: "Үсний будалга",
      price: 45000,
      stock: 20,
      minStock: 5,
      expiryDate: new Date("2025-09-30"),
    },
    {
      name: "Matrix Үсний будаг",
      category: "Үсний будалга",
      price: 38000,
      stock: 15,
      minStock: 3,
      expiryDate: new Date("2025-08-15"),
    },

    // Арьсны арчилгаа
    {
      name: "Nivea Нүүрний цэвэрлэгч",
      category: "Арьсны арчилгаа",
      price: 15000,
      stock: 40,
      minStock: 10,
      expiryDate: new Date("2026-01-30"),
    },
    {
      name: "Olay Чийгшүүлэгч",
      category: "Арьсны арчилгаа",
      price: 32000,
      stock: 30,
      minStock: 8,
      expiryDate: new Date("2025-12-25"),
    },
    {
      name: "Clinique Тонер",
      category: "Арьсны арчилгаа",
      price: 28000,
      stock: 25,
      minStock: 6,
      expiryDate: new Date("2025-11-10"),
    },
    {
      name: "Estee Lauder Сыворотка",
      category: "Арьсны арчилгаа",
      price: 85000,
      stock: 12,
      minStock: 3,
      expiryDate: new Date("2025-10-05"),
    },

    // Нүүрний будалт
    {
      name: "MAC Үндэс",
      category: "Нүүрний будалт",
      price: 55000,
      stock: 20,
      minStock: 5,
      expiryDate: new Date("2026-03-15"),
    },
    {
      name: "Maybelline Маскара",
      category: "Нүүрний будалт",
      price: 18000,
      stock: 35,
      minStock: 8,
      expiryDate: new Date("2025-12-20"),
    },
    {
      name: "Revlon Уруулын оньс",
      category: "Нүүрний будалт",
      price: 12000,
      stock: 45,
      minStock: 10,
      expiryDate: new Date("2026-02-28"),
    },
    {
      name: "Urban Decay Сүүдэр",
      category: "Нүүрний будалт",
      price: 42000,
      stock: 18,
      minStock: 4,
      expiryDate: new Date("2025-11-30"),
    },

    // Хумс арчилгаа
    {
      name: "OPI Хумсны будаг",
      category: "Хумс арчилгаа",
      price: 22000,
      stock: 30,
      minStock: 8,
      expiryDate: new Date("2026-04-10"),
    },
    {
      name: "Essie Хумсны будаг",
      category: "Хумс арчилгаа",
      price: 18000,
      stock: 25,
      minStock: 6,
      expiryDate: new Date("2026-01-15"),
    },
    {
      name: "Sally Hansen Хумсны тос",
      category: "Хумс арчилгаа",
      price: 15000,
      stock: 20,
      minStock: 5,
      expiryDate: new Date("2025-12-10"),
    },

    // Багаж хэрэгсэл
    { name: "Үс засах хайч", category: "Багаж хэрэгсэл", price: 35000, stock: 10, minStock: 2, expiryDate: null },
    { name: "Үс хатаагч", category: "Багаж хэрэгсэл", price: 120000, stock: 5, minStock: 1, expiryDate: null },
    { name: "Нүүрний сойз", category: "Багаж хэрэгсэл", price: 8000, stock: 50, minStock: 15, expiryDate: null },
    { name: "Будгийн сойз", category: "Багаж хэрэгсэл", price: 25000, stock: 15, minStock: 5, expiryDate: null },
  ]

  const createdProducts = []
  for (const product of products) {
    const createdProduct = await prisma.product.create({
      data: product,
    })
    createdProducts.push(createdProduct)
  }

  console.log("✅ Products created")

  // Create sales data (last 3 months)
  const paymentMethods = ["cash", "card", "transfer", "other"]
  const deliveryTypes = ["pickup", "delivery"]
  const salesData = []

  // Generate 100 random sales
  for (let i = 0; i < 100; i++) {
    const randomProduct = createdProducts[Math.floor(Math.random() * createdProducts.length)]
    const randomSeller = Math.random() > 0.5 ? seller1 : seller2
    const quantity = Math.floor(Math.random() * 5) + 1
    const randomDate = new Date()
    randomDate.setDate(randomDate.getDate() - Math.floor(Math.random() * 90)) // Last 90 days

    salesData.push({
      productId: randomProduct.id,
      userId: randomSeller.id,
      quantity: quantity,
      totalPrice: randomProduct.price * quantity,
      paymentMethod: paymentMethods[Math.floor(Math.random() * paymentMethods.length)],
      deliveryType: deliveryTypes[Math.floor(Math.random() * deliveryTypes.length)],
      createdAt: randomDate,
    })
  }

  await prisma.sale.createMany({
    data: salesData,
  })

  console.log("✅ Sales created")

  // Create stock movements
  const stockMovements = []

  // Initial stock in movements
  for (const product of createdProducts) {
    stockMovements.push({
      productId: product.id,
      type: "in",
      quantity: product.stock,
      reason: "Анхны нөөц",
      createdAt: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // 30 days ago
    })
  }

  // Random restocking
  for (let i = 0; i < 20; i++) {
    const randomProduct = createdProducts[Math.floor(Math.random() * createdProducts.length)]
    const randomDate = new Date()
    randomDate.setDate(randomDate.getDate() - Math.floor(Math.random() * 60))

    stockMovements.push({
      productId: randomProduct.id,
      type: "in",
      quantity: Math.floor(Math.random() * 50) + 10,
      reason: "Нөөц нэмэлт",
      createdAt: randomDate,
    })
  }

  await prisma.stockMovement.createMany({
    data: stockMovements,
  })

  console.log("✅ Stock movements created")

  // Create returns
  const returns = []
  for (let i = 0; i < 10; i++) {
    const randomProduct = createdProducts[Math.floor(Math.random() * createdProducts.length)]
    const randomDate = new Date()
    randomDate.setDate(randomDate.getDate() - Math.floor(Math.random() * 30))

    const reasons = ["Гэмтэл", "Хугацаа дууссан", "Захиалагчийн буцаалт", "Чанар муу"]

    returns.push({
      productId: randomProduct.id,
      quantity: Math.floor(Math.random() * 3) + 1,
      reason: reasons[Math.floor(Math.random() * reasons.length)],
      createdAt: randomDate,
    })
  }

  await prisma.return.createMany({
    data: returns,
  })

  console.log("✅ Returns created")

  // Update product stock based on sales
  for (const sale of salesData) {
    await prisma.product.update({
      where: { id: sale.productId },
      data: {
        stock: {
          decrement: sale.quantity,
        },
      },
    })
  }

  console.log("✅ Product stock updated")

  console.log("🎉 Database seeded successfully!")
  console.log("\n📋 Login credentials:")
  console.log("Admin: username=admin, password=admin123")
  console.log("Seller 1: username=seller1, password=seller123")
  console.log("Seller 2: username=seller2, password=seller123")
}

main()
  .catch((e) => {
    console.error("❌ Error seeding database:", e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })
