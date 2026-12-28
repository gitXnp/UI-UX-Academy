import 'dotenv/config';
import mongoose from 'mongoose';
import { createApp } from './app.js';
import { seedContent } from './seed/seed.js';
import { Level } from './models.js';

const PORT = Number(process.env.PORT) || 4000;
const URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/';
const DB = process.env.MONGODB_DB || 'ui_ux_academy';

async function main() {
  try {
    await mongoose.connect(URI, { dbName: DB, serverSelectionTimeoutMS: 5000 });
  } catch (err) {
    console.error(`\n✖ Could not connect to MongoDB at ${URI}\n  ${err.message}\n  Start MongoDB (e.g. "mongod" or the MongoDB service) and run again.\n`);
    process.exit(1);
  }
  console.log(`✔ MongoDB connected → ${URI} (database: ${DB})`);

  if ((await Level.countDocuments()) === 0) {
    console.log('… no curriculum found, seeding content');
    await seedContent();
  }

  createApp({ clientOrigin: process.env.CLIENT_ORIGIN }).listen(PORT, () => console.log(`✔ API ready on http://localhost:${PORT}/api`));
}

main();
