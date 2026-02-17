import type { UserRole } from "../generated/prisma/enums"

export type RegisterCredentials = {
  email: string
  password: string
  role: UserRole
  fullName: string
  birthDate: Date
}

export type LoginCredentials = {
  email: string
  password: string
}

export type TokenResponse = {
  accessToken: string
  refreshToken: string
}

export type AuthTokenPayload = {
  id: string
  role: UserRole
}

export type RequestAuthContext = AuthTokenPayload & TokenResponse
