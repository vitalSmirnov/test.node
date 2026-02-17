import { comparePassword, hashPassword } from "../lib/utils/pwdEncryptor"
import { HttpError } from "../lib/error"
import { createAccessToken, createRefreshToken } from "../lib/utils/authHelpers"
import type { LoginCredentials, RegisterCredentials, TokenResponse } from "../types/auth"
import { UserRole, UserStatus } from "../generated/prisma/enums"
import prisma from "../app/prisma"

function buildTokens(id: string, role: UserRole): TokenResponse {
  const payload = { id, role: role }
  return {
    accessToken: createAccessToken(payload),
    refreshToken: createRefreshToken(payload),
  }
}

export async function registerService(payload: RegisterCredentials): Promise<TokenResponse> {
  const exists = await prisma.user.findUnique({ where: { email: payload.email } })
  if (exists) throw new HttpError("Пользователь с таким email уже существует", 409)

  const user = await prisma.user.create({
    data: {
      fullName: payload.fullName,
      birthDate: payload.birthDate,
      email: payload.email,
      role: payload.role ?? UserRole.USER,
      status: UserStatus.ACTIVE,
    },
  })

  const passwordHash = await hashPassword(payload.password)

  await prisma.credentials.create({
    data: {
      userId: user.id,
      password: passwordHash,
    },
  })

  return buildTokens(user.id, user.role)
}

export async function loginService(payload: LoginCredentials): Promise<TokenResponse> {
  const user = await prisma.user.findUnique({ where: { email: payload.email } })
  if (!user) throw new HttpError("Неверный email или пароль", 401)
  if (user.status === UserStatus.INACTIVE) throw new HttpError("Пользователь заблокирован", 403)

  const credentials = await prisma.credentials.findUnique({ where: { userId: user.id } })
  if (!credentials) throw new HttpError("Неверный email или пароль", 401)

  const matches = await comparePassword(payload.password, credentials.password)
  if (!matches) throw new HttpError("Неверный email или пароль", 401)

  return buildTokens(user.id, user.role)
}

export async function refreshService(payload: { id: string }): Promise<TokenResponse> {
  const user = await prisma.user.findUnique({ where: { id: payload.id } })
  if (!user) throw new HttpError("Пользователь не найден", 404)
  if (user.status === UserStatus.INACTIVE) throw new HttpError("Пользователь заблокирован", 403)

  return buildTokens(user.id, user.role)
}
