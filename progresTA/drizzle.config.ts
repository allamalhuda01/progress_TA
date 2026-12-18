import { defineConfig } from 'drizzle-kit'

export default defineConfig({
  schema: './server/db/schema.ts',
  out: './migrations',
  dialect: 'sqlite',
  driver: 'd1-http',
  dbCredentials: {
    accountId: process.env.CLOUDFLARE_ACCOUNT_ID ?? '',
    databaseId: 'e1fe7158-a686-4325-8a75-4acf9aeeff20',
    token: process.env.CLOUDFLARE_API_TOKEN ?? '',
  },
})
