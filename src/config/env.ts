import { existsSync } from 'node:fs'
import { z } from 'zod'

// Values that are already set win over the files.
for (const file of ['.env', 'stand/.env']) {
  if (existsSync(file)) {
    process.loadEnvFile(file)
  }
}

const httpUrl = z.url({ protocol: /^https?$/ })

const envSchema = z.object({
  storeUrl: httpUrl,
  apiUrl: httpUrl,
  adminEmail: z.email(),
  adminPassword: z.string().min(1),
})

/** Settings the tests need to run. */
export type Env = z.infer<typeof envSchema>

/**
 * Checked settings from environment variables, `.env` and `stand/.env`.
 * A missing or invalid value stops the run before the first test.
 */
export const env: Env = envSchema.parse({
  storeUrl: process.env.STORE_URL,
  apiUrl: process.env.API_URL,
  adminEmail: process.env.ADMIN_EMAIL,
  adminPassword: process.env.ADMIN_PASSWORD,
})
