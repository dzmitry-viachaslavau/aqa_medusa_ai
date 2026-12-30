import type { APIRequestContext } from '@playwright/test'
import { z } from 'zod'
import { env } from '../config/env.ts'
import { ApiClient } from './api-client.ts'

const loginSchema = z.object({ token: z.string().min(1) })

const apiKeysSchema = z.object({
  api_keys: z.array(z.object({ token: z.string().min(1) })),
})

export class AdminApi extends ApiClient {
  private constructor(request: APIRequestContext, token: string) {
    super(request, { Authorization: `Bearer ${token}` })
  }

  static async login(request: APIRequestContext): Promise<AdminApi> {
    const response = await request.post(`${env.apiUrl}/auth/user/emailpass`, {
      data: {
        email: env.adminEmail,
        password: env.adminPassword,
      },
      failOnStatusCode: true,
    })
    const { token } = loginSchema.parse(await response.json())
    return new AdminApi(request, token)
  }

  async getPublishableKey(): Promise<string> {
    const { api_keys } = await this.get('/admin/api-keys', apiKeysSchema, { type: 'publishable' })
    const [key] = api_keys
    if (!key) {
      throw new Error('Unable to get publishable key')
    }
    return key.token
  }
}
