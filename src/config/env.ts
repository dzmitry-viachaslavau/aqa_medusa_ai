import { existsSync } from 'node:fs'
import { z } from 'zod'

if (existsSync('.env')) {
    process.loadEnvFile('.env')
}

const httpUrl = z.url({ protocol: /^https?$/ })

const envSchema = z.object({
    storeUrl: httpUrl,
    apiUrl: httpUrl,
})

export type Env = z.infer<typeof envSchema>

export const env: Env = envSchema.parse({
    storeUrl: process.env.STORE_URL,
    apiUrl: process.env.API_URL,
})