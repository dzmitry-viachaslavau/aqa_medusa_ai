import type { APIRequestContext } from '@playwright/test'
import type { z } from 'zod'
import { env } from '../config/env.ts'

/** Base class of the API clients: sends requests and checks response bodies. */
export abstract class ApiClient {
  private readonly request: APIRequestContext
  private readonly headers: Record<string, string>

  /**
   * @param request - Playwright HTTP client
   * @param headers - headers sent with every request, such as the access key
   */
  protected constructor(request: APIRequestContext, headers: Record<string, string>) {
    this.request = request
    this.headers = headers
  }

  /**
   * Sends a GET request.
   *
   * @param path - path after the API host, such as `/store/products`
   * @param schema - zod schema the response body must match
   * @param params - query parameters
   * @returns the response body, typed by the schema
   * @throws Error if the status is 4xx or 5xx, or the body does not match the schema
   */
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

  /**
   * Sends a POST request.
   *
   * @param path - path after the API host
   * @param schema - zod schema the response body must match
   * @param data - request body, sent as JSON
   * @returns the response body, typed by the schema
   * @throws Error if the status is 4xx or 5xx, or the body does not match the schema
   */
  protected async post<T>(path: string, schema: z.ZodType<T>, data: object): Promise<T> {
    const response = await this.request.post(`${env.apiUrl}${path}`, {
      headers: this.headers,
      data,
      failOnStatusCode: true,
    })
    return schema.parse(await response.json())
  }

  /**
   * Sends a DELETE request. The response body is ignored.
   *
   * @param path - path after the API host
   * @throws Error if the status is 4xx or 5xx
   */
  protected async delete(path: string): Promise<void> {
    await this.request.delete(`${env.apiUrl}${path}`, {
      headers: this.headers,
      failOnStatusCode: true,
    })
  }
}
