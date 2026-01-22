import { Request, Response, NextFunction } from 'express'
const health = async (req: Request, res: Response, next: NextFunction)=>{
  return res.status(200).json({
    status:'up'
  })
}
export default health