import logger from './logger';

export class AppError extends Error {
  public status: string;
  public isOperational: boolean;

  constructor(public message: string, public statusCode: number, public isOperational = true) {
    super(message);
    this.status = `${statusCode}`.startsWith('4') ? 'fail' : 'error';
    this.isOperational = isOperational;
    Error.captureStackTrace(this, this.constructor);
  }
}

export const handleError = (err, req, res, next) => {
  logger.error(err);
  if (err.isOperational) {
    return res.status(err.statusCode).json({
      status: err.status,
      message: err.message
    });
  }
  return res.status(500).json({
    status: 'error',
    message: 'Internal Server Error'
  });
};