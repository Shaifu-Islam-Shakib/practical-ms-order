import { pgTable, pgEnum, uuid, varchar, integer, timestamp } from 'drizzle-orm/pg-core'
import { relations } from 'drizzle-orm'
import { order } from './order.ts'

export const orderItem = pgTable('orderItem', {
  id: uuid('id').defaultRandom().primaryKey(),
  orderId: uuid("order_id").notNull().references(() => order.id, { onDelete: 'cascade' }),
  productId: uuid("product_id").notNull(),
  productName: varchar("product_name").notNull(),
  price: integer("price").notNull(),
  quantity: integer("quantity").notNull(),
  sku: varchar("sku").notNull(),
  total: integer('total').default(0),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
})
export const orderItemRelation = relations(orderItem, ({ one }) => ({
  order: one(order, {
    fields: [orderItem.orderId],
    references: [order.id]
  })
}))