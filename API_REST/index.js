import express from "express"
import usuarioRoute from "../API_REST/src/routes/usuario.routes.js"

const app = express()
const PORT = 8080

app.use(express.urlencoded({extended: true}))
app.use(express.json())

app.use("/api", usuarioRoute)

app.listen(PORT, () => console.log("Server running..."))