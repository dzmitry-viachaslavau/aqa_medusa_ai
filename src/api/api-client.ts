import type { APIRequestContext } from '@playwright/test'
import type { z } from 'zod'
import { env } from '../config/env.ts'

export abstract class ApiClient {
  private readonly request: APIRequestContext
  private readonly headers: Record<string, string>

  protected constructor(request: APIRequestContext, headers: Record<string, string>) {
    this.request = request
    this.headers = headers
  }

  protected async get<T>(
    path: string,
    schema: z.ZodType<T>,
    params: Record<string, string> = {},
  ): Promise<T> {
    const response = await this.request.get(`${env.apiUrl}${path}`, {
      headers: this.headers,
      params,
      failOnStatusCode: true,
    })
    return schema.parse(await response.json())
  }

  protected async post<T>(path: string, schema: z.ZodType<T>, data: object): Promise<T> {
    const response = await this.request.post(`${env.apiUrl}${path}`, {
      headers: this.headers,
      data,
      failOnStatusCode: true,
    })
    return schema.parse(await response.json())
  }

  protected async delete(path: string): Promise<void> {
    await this.request.delete(`${env.apiUrl}${path}`, {
      headers: this.headers,
      failOnStatusCode: true,
    })
  }
}
