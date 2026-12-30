import type { APIRequestContext } from '@playwright/test'
import { z } from 'zod'
import { env } from '../config/env.ts'

const loginSchema = z.object({ token: z.string().min(1) })

const apiKeysSchema = z.object({
  api_keys: z.array(z.object({ token: z.string().min(1) })),
})

export class AdminApi {
  private readonly request: APIRequestContext
  private readonly token: string

  private constructor(request: APIRequestContext, token: string) {
    this.request = request
    this.token = token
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
    const response = await this.request.get(`${env.apiUrl}/admin/api-keys`, {
      headers: { Authorization: `Bearer ${this.token}` },
      params: { type: 'publishable' },
      failOnStatusCode: true,
    })
    const [key] = apiKeysSchema.parse(await response.json()).api_keys
    if (!key) {
      throw new Error('Unable to get publishable key')
    }
    return key.token
  }
}
