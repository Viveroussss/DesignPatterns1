import { demonstrateRepository } from './examples/RepositoryExample.js';

async function main() {

  try {
    demonstrateRepository();
  } catch (error) {
    console.error('Error while demo execution:', error);
    process.exit(1);
  }
}

main().catch((error) => {
  console.error('Critical error:', error);
  process.exit(1);
});

