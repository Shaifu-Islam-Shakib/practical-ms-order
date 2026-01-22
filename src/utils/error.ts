export class CustomError extends Error {
  public status: string
  public statusCode: number
  public isOperational: boolean
  constructor(msg: string, statusCode: number) {
    super(msg);
    this.statusCode = statusCode
    this.status = `${statusCode}`.startsWith('4  ') ? 'fail' : 'error'
    this.isOperational=true
    Error.captureStackTrace(this, this.constructor)
  }
}
export class BadRequestError extends CustomError {
  constructor(msg: string = 'Bad Request') {
    super(msg, 400);
  }
}

export class ServerError extends CustomError {
  constructor(msg: string = 'Internal Server Error') {
    super(msg, 500);
  }
}