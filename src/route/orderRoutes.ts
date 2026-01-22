import express from 'express';
import * as orderController from '../controller/index.ts'
const router = express.Router()
router.route('/health')
.get(orderController.health)
router.route('/checkout')
  .post(orderController.checkout)
export default router