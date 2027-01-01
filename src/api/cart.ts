import { z } from 'zod'

/** Cart fields the tests rely on. Prices are in euros, not cents. */
export const cartSchema = z.object({
  id: z.string().startsWith('cart_'),
  total: z.number(),
  items: z.array(
    z.object({
      id: z.string().min(1),
      variant_id: z.string().startsWith('variant_'),
      quantity: z.int().positive(),
      unit_price: z.number(),
    }),
  ),
})

/** Cart, as the Store API returns it. */
export type Cart = z.infer<typeof cartSchema>
