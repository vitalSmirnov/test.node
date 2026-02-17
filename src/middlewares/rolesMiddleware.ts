import type { Request, Response, NextFunction } from "express"
import { UserRole } from "../generated/prisma/enums"

export function requireAdmin(req: Request, res: Response, next: NextFunction) {
  if (req.auth?.role === UserRole.ADMIN) return next()
  return res.status(403).json({ error: "Admin only" })
}

export function requireSelfOrAdmin(req: Request, res: Response, next: NextFunction) {
  if (req.auth?.role === UserRole.ADMIN) return next()

  const targetUserId = req.params.id
  if (req.auth?.id === targetUserId) return next()

  return res.status(403).json({ error: "Forbidden" })
}
