import { prisma } from '../src/config/database.js';

async function main() {
  console.log('Cleaning up failed test runs from database...');
  const result = await prisma.taskJob.deleteMany({
    where: { status: 'FAILED' }
  });
  console.log(`✅ Successfully deleted ${result.count} failed test jobs.`);
}

main()
  .catch((err) => {
    console.error('Failed to clean jobs:', err.message);
  })
  .finally(() => prisma.$disconnect());
