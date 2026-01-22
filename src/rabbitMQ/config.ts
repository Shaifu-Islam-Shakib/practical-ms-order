export const events = {
  EXCHANGES: {
    ORDER: 'order_exchange',
    INVENTORY: 'inventory_exchange',
    PRODUCT: 'product_exchange'
  },
  EVENTS: {
    // Order Service Events
    ORDER_CREATED: 'order.created',
    ORDER_CANCELLED: 'order.cancelled',
    ORDER_COMPLETED: 'order.completed',
    // Inventory Service Events
    STOCK_RESERVED: 'stock.reserved',
    STOCK_RESERVE_FAILED: 'stock.reserve_failed',
    STOCK_RELEASED: 'stock.released',
    // product service events 

  }
}