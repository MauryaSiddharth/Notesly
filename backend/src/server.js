import 'dotenv/config'
import cors from 'cors'
import express from 'express'
import notesRouter from './routes/notes.routes.js'
import { connectDB } from './db/db.js'
import rateLimiter from './middleware/rateLimiter.js'
const PORT= process.env.PORT || 8000


const app= express()

app.use(express.json())
app.use(cors({
    // origin: ["http://localhost:5173", "http://127.0.0.1:5173"],
    origin:"https://notesly-eight.vercel.app"
    
}))

app.use(rateLimiter)

app.use('/api/notes',notesRouter)


connectDB().then(()=>{
app.listen(PORT,()=>{
    console.log(`server is listening at ${PORT}`);
    
})
})


