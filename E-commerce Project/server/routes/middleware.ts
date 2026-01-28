import jwt from 'jsonwebtoken';
import { Request, Response, NextFunction } from 'express';

interface JwtPayload {
  id: string;
  email: string;
}

export const verifyToken = (req: Request, res: Response, next: NextFunction) => {
  const token = req.header('Authorization')?.replace('Bearer ', '');

  if (!token) {
    console.log('[AUTH] No token provided');
    return res.status(401).json({ message: 'No token provided' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as JwtPayload;
    console.log('[AUTH] Decoded token:', decoded); 
    (req as any).user = decoded; 
    next();
  } catch (err) {
    console.error('[AUTH] Token verification failed:', err);
    return res.status(401).json({ message: 'Invalid token' });
  }
};
