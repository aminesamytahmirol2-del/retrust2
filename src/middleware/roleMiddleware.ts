import { Request, Response, NextFunction } from "express";

/**
 * Middleware pour autoriser l'accès à certains rôles.
 * @param roles Liste des rôles autorisés
 */
export const authorizeRoles = (...roles: string[]) => {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = req.user;

    if (!user || !roles.includes(user.role)) {
      return res.status(403).json({ message: "Access denied: unauthorized role" });
    }

    next();
  };
};
