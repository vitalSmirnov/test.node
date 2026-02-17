import express from "express"
import cookieParser from "cookie-parser"
import routes from "./routes"
import { apiLogger } from "../middlewares/apiLogger"

export const app = express()
const PORT = parseInt(process.env.PORT || "8000")
app.use(cookieParser())

app.use(express.json())

app.use("/api", apiLogger, routes)

app.listen(PORT, "0.0.0.0", 0, () => {
  console.log(`Server running on port ${PORT}`)
  console.log(`link: http://localhost:${PORT}/api`)
})
