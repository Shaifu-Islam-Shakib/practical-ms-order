import { z } from 'zod'
import { OrderStatus } from '../db/schema/index.ts'
function drizzleEnumToZod<T extends readonly [string, ...string[]]>(drizzleEnum: { enumValues: T }) {
  if (drizzleEnum.enumValues.length === 0) {
    throw new Error('Enum values array cannot be empty');
  }
  return z.enum(drizzleEnum.enumValues);
}

export const CreateOrderDTOSchema = z.object({

  userId: z.uuid().min(5, 'User id is required'),
  userName: z.string().min(1, 'user name is required'),
  userEmail: z.string().email().min(1, ' Email is required'),
  cartSessionId: z.string().min(2, "cardSessionId is required")
})
export const CartItemDTOSchema = z.object({

  productId: z.uuid().min(5, 'product id is required'),
  inventoryId: z.uuid().min(5, 'order id is required'),

  quantity: z.number().int().nonnegative(),

})
export const ProductDetailsDTOSchema = z.object({
  productId: z.uuid(),
  productName: z.string(),
  sku: z.string(),
  price: z.number(),

  quantity: z.number(),

  total: z.number()
})
export type CartItemDTO = z.infer<typeof CartItemDTOSchema>
export type CreateOrderDTO = z.infer<typeof CreateOrderDTOSchema>
export type ProductDetailsDTO = z.infer<typeof ProductDetailsDTOSchema>
