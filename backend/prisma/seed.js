const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcrypt');

const prisma = new PrismaClient();

async function main() {
    const hashedPassword = await bcrypt.hash('admin123', 10);

    // Create Admin User
    const admin = await prisma.user.upsert({
        where: { email: 'admin@mindfull.com' },
        update: {},
        create: {
            email: 'admin@mindfull.com',
            name: 'Admin User',
            password: hashedPassword,
            role: 'ADMIN',
        },
    });

    console.log({ admin });

    // Create Category
    const cats = ['Motivation', 'Poetry', 'Inspiration'];
    for (const c of cats) {
        await prisma.category.upsert({
            where: { name: c },
            update: {},
            create: { name: c }
        });
    }
}

main()
    .then(async () => {
        await prisma.$disconnect();
    })
    .catch(async (e) => {
        console.error(e);
        await prisma.$disconnect();
        process.exit(1);
    });
