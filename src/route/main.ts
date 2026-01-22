import express from 'express';
import orderRoutes from './orderRoutes.ts'
const router = express.Router()
router.use('/order',orderRoutes)
export default router