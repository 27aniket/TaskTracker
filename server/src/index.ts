import express, { Application, Request, Response} from "express"
import "dotenv/config"

const app: Application = express()
const PORT = process.env.PORT || 5000;


app.get("/", (req: Request, res: Response) => {
        return res.send("Server is working...")
})

app.listen(PORT, () => {
        console.log(`Server is runing on port:- ${PORT}`)
})