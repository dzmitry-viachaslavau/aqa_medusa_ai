import { z } from 'zod'

export const productSchema = z.object({
  id: z.string().startsWith('prod_'),
  title: z.string().min(1),
  handle: z.string().min(1),
  variants: z.array(
    z.object({
      id: z.string().startsWith('variant_'),
      title: z.string().min(1),
    }),
  ),
})

export type Product = z.infer<typeof productSchema>

export type NewProduct = Pick<Product, 'title'> & {
  sizes: string[]
  price: number
}
