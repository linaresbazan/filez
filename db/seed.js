import db from "#db/client";
import { faker } from '@faker-js/faker';
import { createFolder, createFile } from "#db/queries/files";

await db.connect();
await seed();
await db.end();
console.log("🌱 Database seeded.");

async function seed() {
  for (let i = 0; i < 3; i++) {
    const folderName = faker.word.adjective();
    const folder = await createFolder({name: folderName});

    for (let j = 0; j < 5; j++) {
      const fileName = faker.word.adjective();
      const fileSize = faker.number.int({ min: 2, max: 1000 });
      await createFile({name: fileName, size: fileSize, folder_id: folder.id});
    }
  }
}
