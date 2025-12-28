import express from 'express'   
import cors from 'cors' 
import dotenv from 'dotenv'
import connectDB from './config/db.js'
import personroutes from './routes/personroutes.js'

dotenv.config()

const app =express()
app.use(cors())
app.use(express.json())

app.use("/api/v1/",personroutes)

app.listen(process.env.PORT, () => {
    console.log(`Server is running on port ${process.env.PORT}`)
    connectDB()
})