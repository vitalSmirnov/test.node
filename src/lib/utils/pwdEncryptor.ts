import bcrypt from "bcrypt"

const SALT_ROUNDS = process.env.SALT_CRYPT ? parseInt(process.env.SALT_CRYPT) : 10

export const hashPassword = async (password: string): Promise<string> => {
  const salt = await bcrypt.genSalt(SALT_ROUNDS)
  return bcrypt.hash(password, salt)
}

export const comparePassword = async (unhashedPassword: string, hashedPassword: string): Promise<boolean> => {
  return bcrypt.compare(unhashedPassword, hashedPassword)
}
