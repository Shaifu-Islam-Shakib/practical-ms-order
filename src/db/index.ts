import { Client } from 'pg'
import { drizzle } from 'drizzle-orm/node-postgres'
import { schema } from './schema/index.ts'
import 'dotenv/config'
if (!process.env.DATABAS_URL) {
  throw new Error("Data base url is not found")
}
const client = new Client({
  connectionString: process.env.DATABAS_URL
})
client.connect()
const db = drizzle(client, { schema: schema })
export default db