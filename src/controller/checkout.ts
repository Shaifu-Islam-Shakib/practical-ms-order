import { Request, Response, NextFunction } from 'express'
import { CreateOrderDTOSchema, CartItemDTOSchema } from '../zod/schemas.ts'
import {z} from 'zod'
import { CART_SERVICE, INVENTORY_SERVICE, PRODUCT_SERVICE } from '../config.ts'
import axios from 'axios'
import * as orderService from '../lib/index.ts'
const checkout = async (req: Request, res: Response, next: NextFunction) => {

  try {
    const parsedBody = CreateOrderDTOSchema.safeParse(req.body)
    if (!parsedBody.success) {
      return res.status(400).json({
        error: parsedBody.error.issues.map(issue => issue.message)
      })
    }
    //get cart details

    const { data: cartData } = await axios.get(`${CART_SERVICE}/cart/my-cart`, {
      headers: {
        "x-cart-session-id": parsedBody.data.cartSessionId
      }
    })
    const sessionId : string= parsedBody.data.cartSessionId

    const cartItems = z.array(CartItemDTOSchema).safeParse(cartData.data)

    if (!cartItems.success) {
      return res.status(400).json({
        error: cartItems.error.issues.map(issue => issue.message)
      })
    }
    if (cartItems.data.length === 0) {
      return res.status(404).json({
        message: 'Cart is empty'
      })
    }
    // get product details
    const productDetails = await Promise.all(
      cartItems.data.map(async (item) => {
        const { data: product } = await axios.get(`${PRODUCT_SERVICE}/products/${item.productId}`)
        return {
          productId: product.id as string,
          productName: product.name as string,
          sku: product.sku as string,
          price: product.price as number,
          quantity: product.quantity as number,
          total: product.quantity * product.price
        }
      })
    );
    const userDetails = {
      userName: parsedBody.data.userName,
      userEmail: parsedBody.data.userEmail,
      userId: parsedBody.data.userId,
    }
    //create order and order items
    const data = await orderService.checkout(productDetails, userDetails,sessionId)
    
    res.status(200).json({
      data
    })
  } catch (err) {
    console.log('Error:', err);
    next(err)
  }
}
export default checkout