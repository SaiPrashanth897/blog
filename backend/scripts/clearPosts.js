const { PrismaClient } = require('@prisma/client');
const prisma = new PrismaClient();

async function main() {
    console.log('Cleaning up all posts...');
    try {
        await prisma.post.deleteMany({});
        console.log('All posts deleted successfully.');
    } catch (error) {
        console.error('Error deleting posts:', error);
    } finally {
        await prisma.$disconnect();
    }
}

main();
