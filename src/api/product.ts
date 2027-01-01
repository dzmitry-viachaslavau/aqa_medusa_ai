import { z } from 'zod'

/** Product fields the tests rely on. */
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

/** Product, as the API returns it. */
export type Product = z.infer<typeof productSchema>

/** Data needed to create a product. The price is in euros and applies to every size. */
export type NewProduct = Pick<Product, 'title'> & {
  sizes: string[]
  price: number
}
