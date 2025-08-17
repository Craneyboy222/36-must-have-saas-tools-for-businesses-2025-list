import { Request, Response, NextFunction } from 'express';

const checkRole = (role: string) => {
  return (req: Request, res: Response, next: NextFunction) => {
    if (req.user && req.user.roles.includes(role)) {
      next();
    } else {
      res.sendStatus(403);
    }
  };
};

export { checkRole };