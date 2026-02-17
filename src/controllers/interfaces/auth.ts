import type { LoginCredentials, RegisterCredentials, TokenResponse } from "../../types/auth"

export type RegisterPayload = RegisterCredentials

export type RegisterResponse = TokenResponse

export type LoginPayload = LoginCredentials

export type LoginResponse = TokenResponse

export type RefreshResponse = TokenResponse
