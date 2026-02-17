import type { Request, Response, NextFunction, RequestParamHandler } from "express"
import jwt, { type JwtPayload } from "jsonwebtoken"
import { UserRole } from "../../generated/prisma/enums"
import type { AuthTokenPayload } from "../../types/auth"

const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET ?? "dev_access_secret"
const REFRESH_TOKEN_SECRET = process.env.REFRESH_TOKEN_SECRET ?? "dev_refresh_secret"

function getAccessToken(req: Request) {
  return req.cookies.accessToken
}

function getRefreshToken(req: Request) {
  return req.cookies.refreshToken
}

export function createAccessToken(payload: AuthTokenPayload) {
  return jwt.sign(payload, ACCESS_TOKEN_SECRET, { expiresIn: "15m" })
}

export function createRefreshToken(payload: AuthTokenPayload) {
  return jwt.sign(payload, REFRESH_TOKEN_SECRET, { expiresIn: "30d" })
}

export function verifyAccessToken(token: string) {
  return jwt.verify(token, ACCESS_TOKEN_SECRET) as JwtPayload & AuthTokenPayload
}

export function verifyRefreshToken(token: string) {
  return jwt.verify(token, REFRESH_TOKEN_SECRET) as JwtPayload & AuthTokenPayload
}

export function isTokenExpired(token: string): boolean {
  try {
    const decoded = jwt.decode(token) as JwtPayload
    if (!decoded?.exp) return true
    return decoded.exp * 1000 < Date.now()
  } catch {
    return true
  }
}

export function JwtAuth(req: Request, res: Response, next: NextFunction) {
  const token = getAccessToken(req)
  if (!token) return res.status(401).json({ error: "Отсутствует токен пользователя" })

  if (isTokenExpired(token)) {
    return res.status(401).json({ error: "Токен истёк. Обновите токен через refresh" })
  }

  try {
    const payload = verifyAccessToken(token)
    req.auth = {
      id: payload.id,
      role: payload.role,
      accessToken: token,
      refreshToken: "",
    }
    return next()
  } catch (error) {
    const errorMsg =
      error instanceof jwt.TokenExpiredError ? "Токен истёк. Обновите токен через refresh" : "Неверный токен"
    return res.status(401).json({ error: errorMsg })
  }
}

export function JwtRefreshAuth(req: Request, res: Response, next: NextFunction) {
  const token = getRefreshToken(req)
  if (!token) return res.status(401).json({ error: "Отсутствует токен пользователя" })

  if (isTokenExpired(token)) {
    return res.status(401).json({ error: "Refresh токен истёк. Требуется повторная авторизация" })
  }

  try {
    const payload = verifyRefreshToken(token)
    req.auth = {
      id: payload.id,
      role: payload.role,
      accessToken: "",
      refreshToken: token,
    }
    return next()
  } catch (error) {
    const errorMsg =
      error instanceof jwt.TokenExpiredError
        ? "Refresh токен истёк. Требуется повторная авторизация"
        : "Неверный refresh токен"
    return res.status(401).json({ error: errorMsg })
  }
}
