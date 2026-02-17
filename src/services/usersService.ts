import { HttpError } from "../lib/error"
import { UserStatus } from "../generated/prisma/enums"
import prisma from "../app/prisma"

export async function getUserById(id: string) {
  const user = await prisma.user.findUnique({ where: { id } })
  if (!user) throw new HttpError("Пользователь не найден", 404)
  return user
}

export async function listUsers() {
  return prisma.user.findMany({ orderBy: { createdAt: "desc" } })
}

export async function blockUser(id: string) {
  const user = await prisma.user.findUnique({ where: { id } })
  if (!user) throw new HttpError("Пользователь не найден", 404)

  if (user.status === UserStatus.INACTIVE) return user

  return prisma.user.update({
    where: { id },
    data: { status: UserStatus.INACTIVE },
  })
}
