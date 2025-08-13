import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import {envs} from "../config/envs";

export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
    const token = req.headers.authorization?.split(' ')[1]; // Bearer <token>

    if (!token) {
        return res.status(401).json({ error: 'No token provided' });
    }

    try {
        const decoded = jwt.verify(token, envs.JWT_SECRET);
        (req as any).user = decoded; // Attach user to request
        next();
    } catch (error) {
        return res.status(401).json({ error: 'Invalid token' });
    }
};