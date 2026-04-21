import express from 'express'
import dotenv from 'dotenv'
import connectDb from './config/db.js'
import productRouter from './routes/product.routes.js'
import userRouter from './routes/user.routes.js'
import orderRouter from './routes/order.routes.js'
import cardRouter from './routes/card.routes.js'
dotenv.config()

const app = express()
app.use(express.json());

app.use("/api/product",productRouter)
app.use("/api/user",userRouter)
app.use("/api/order",orderRouter)
app.use("/api/cart",cardRouter)

const port = process.env.PORT || 8080
app.listen(port,()=>{
    console.log(`server is Started ${port}`)
    connectDb()
})

export default app