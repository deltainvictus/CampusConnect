import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";

const currentFile = fileURLToPath(import.meta.url);
const currentDirectory = path.dirname(currentFile);

const envPath = path.resolve(currentDirectory, "../../.env");

const result = dotenv.config({ path: envPath });

if (result.error) {
  throw new Error(`Could not load .env file: ${result.error.message}`);
}

if (!process.env.DATABASE_URL) {
  throw new Error("DATABASE_URL is missing");
}

console.log("Environment loaded successfully");
console.log("NODE_ENV:", process.env.NODE_ENV);
console.log("DEV_TEST_EMAIL configured:", Boolean(process.env.DEV_TEST_EMAIL));