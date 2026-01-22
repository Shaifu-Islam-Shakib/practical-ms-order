import { defineConfig } from 'drizzle-kit'
import 'dotenv/config'
if (!process.env.DATABAS_URL) {
  throw new Error("Data base url is not found")
}
export default defineConfig({
  dialect:"postgresql",
  schema:'./src/db/schema/index.ts',
  out:'./drizzle',
  dbCredentials:{
    url:process.env.DATABAS_URL
  },
  migrations: {
    schema: 'drizzle',      // migration table goes here
    table: '__migrations',
  },
})