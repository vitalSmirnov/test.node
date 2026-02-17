import express, { type Request, type Response } from "express"
import { JwtAuth } from "../lib/utils/authHelpers"
import { requireAdmin, requireSelfOrAdmin } from "../middlewares/rolesMiddleware"
import { HttpError } from "../lib/error"
import type { ErrorResponse } from "../lib/utils/ErrorResponse"
import type { BlockUserResponse, GetUserResponse, ListUsersResponse } from "./interfaces/users"
import { blockUser, getUserById, listUsers } from "../services/usersService"

const router = express.Router()

router.use(JwtAuth)

router.get("/", requireAdmin, async (_req: Request, res: Response<ListUsersResponse | ErrorResponse>) => {
  try {
    const users = await listUsers()
    res.status(200).json(users)
  } catch (error) {
    const errorMessage =
      error instanceof HttpError
        ? { message: error.message, status: error.statusCode }
        : { message: "Что-то пошло не так, попробуйте позже", status: 500 }
    return res.status(errorMessage.status).json({ error: errorMessage.message })
  }
})

router.get("/me", JwtAuth, async (req: Request, res: Response<GetUserResponse | ErrorResponse>) => {
  try {
    const id = req.auth?.id ?? ""
    const user = await getUserById(id)
    res.status(200).json(user)
  } catch (error) {
    const errorMessage =
      error instanceof HttpError
        ? { message: error.message, status: error.statusCode }
        : { message: "Что-то пошло не так, попробуйте позже", status: 500 }
    return res.status(errorMessage.status).json({ error: errorMessage.message })
  }
})

router.get(
  "/:id",

  requireSelfOrAdmin,
  async (req: Request<{ id: string }>, res: Response<GetUserResponse | ErrorResponse>) => {
    try {
      const user = await getUserById(req.params.id)
      res.status(200).json(user)
    } catch (error) {
      const errorMessage =
        error instanceof HttpError
          ? { message: error.message, status: error.statusCode }
          : { message: "Что-то пошло не так, попробуйте позже", status: 500 }
      return res.status(errorMessage.status).json({ error: errorMessage.message })
    }
  }
)

router.patch(
  "/:id/block",

  requireSelfOrAdmin,
  async (req: Request<{ id: string }>, res: Response<BlockUserResponse | ErrorResponse>) => {
    try {
      const user = await blockUser(req.params.id)
      res.status(200).json(user)
    } catch (error) {
      const errorMessage =
        error instanceof HttpError
          ? { message: error.message, status: error.statusCode }
          : { message: "Что-то пошло не так, попробуйте позже", status: 500 }
      return res.status(errorMessage.status).json({ error: errorMessage.message })
    }
  }
)

export default router
