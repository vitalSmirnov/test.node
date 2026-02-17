import { type Request, type Response, type NextFunction } from "express"
import { UserRole } from "../generated/prisma/enums"
import { getRoleFromHeaders } from "../lib/utils/getRoleFromHeader"

export function isAdmin(req: Request, res: Response, next: NextFunction) {
  const decoded = getRoleFromHeaders(req.headers.authorization!)

  if (decoded && decoded.role.includes(UserRole.ADMIN)) return next()
  return res.status(403).json({ error: "Admin only" })
}

export function isUser(req: Request, res: Response, next: NextFunction) {
  const decoded = getRoleFromHeaders(req.headers.authorization!)

  if (decoded && decoded.role.includes(UserRole.USER)) return next()
  return res.status(403).json({ error: "User only" })
}
