import { pgTable, pgEnum, uuid, varchar, integer, timestamp } from 'drizzle-orm/pg-core'
import { relations } from 'drizzle-orm'
import { orderItem } from './orderItem.ts'
export const OrderStatus = pgEnum('order_status', ['confirmed', 'delivered', 'pending', 'shipped', 'cancel'])
export const order = pgTable('order', {
  id: uuid('id').defaultRandom().primaryKey(),
  userId: uuid('user_id').notNull(),
  userName: varchar("user_name").notNull(),
  userEmail: varchar("user_email").notNull(),
  subTotal: integer("sub_total").default(0),
  tax: integer("tax").default(0),
  grandTotal: integer("grand_total").default(0),
  status: OrderStatus("status").default('pending'),
  createdAt: timestamp('created_at').defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow()
})
export const orderRelation = relations(order, ({ many }) => ({
  orderItems: many(orderItem)
}))