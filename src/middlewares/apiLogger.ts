import type { Request, Response, NextFunction } from "express"

export function apiLogger(req: Request, res: Response, next: NextFunction) {
  const start = process.hrtime.bigint()
  const startedAt = new Date().toISOString()

  res.on("finish", () => {
    const durationMs = Number(process.hrtime.bigint() - start) / 1_000_000
    const method = req.method
    const url = req.originalUrl
    const statusCode = res.statusCode
    const ip = req.ip || req.socket.remoteAddress || "unknown"

    console.log(`[API] ${startedAt} ${method} ${url} ${statusCode} ${durationMs.toFixed(2)}ms ip=${ip}`)
  })

  next()
}
