import { ProductDetailsDTO } from '../zod/schemas.ts'
import { schema } from '../db/schema/index.ts'
import db from '../db/index.ts'
import axios from 'axios'
import sendToQueue from '../rabbitMQ.ts'
type User = {
  userName: string,
  userEmail: string,
  userId: string
}
const checkout = async (productDetails: ProductDetailsDTO[], userDetails: User, sessionId: string) => {
  try {


    const subTotal = productDetails.reduce((acc, item) => {
      return acc + item.total
    }, 0)
    const tax = 0
    const grandTotal = subTotal + tax
    const data = await db.transaction(async (tx) => {
      const [orderData] = await db.insert(schema.order).values({
        userId: userDetails.userId,
        userName: userDetails.userName,
        userEmail: userDetails.userEmail,
      }).returning()
      //prepare order item data
      const orderItems = productDetails.map(item => ({
        orderId: orderData.id,
        ...item
      }))
      //insert data to orderItem 
      const [orderItemsData] = await tx.insert(schema.orderItem).values(orderItems).returning()
      return { orderData, orderItemsData }
    })

    //send mail
    const { data: emailData } = await axios.post('http://localhost:4005/emails/send', {
      recipient: userDetails.userEmail,
      subject: 'Order Confirmation',
      body: `Thank you for your order.Your orderId id ${data.orderId.id} and your total amount is ${grandTotal}`,
      source: 'checkout'
    })
    sendToQueue('send-email', JSON.stringify(data.orderData))
    sendToQueue('clear-cart', JSON.stringify(sessionId))

    return data
  } catch (err) {
    console.log('Error:', err);

  }
}
export default checkout
