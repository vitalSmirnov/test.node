import jwt from "jsonwebtoken"
import type { JwtPayload } from "jsonwebtoken"
import { UserRole } from "../../generated/prisma/enums"

export function getRoleFromHeaders(token: string): { id: string; role: UserRole } {
  try {
    const payload = jwt.decode(token) as JwtPayload
    return { id: payload.id, role: payload.role }
  } catch (e) {
    return { id: "", role: UserRole.USER } // Return a default value to avoid TypeScript errors
  }
}
