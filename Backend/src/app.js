
import express from 'express'
// import cors from 'cors'
import TodoRoutes from './routes/todo.route.js'
import morgan from 'morgan'
const app = express()

// app.use(cors({
//     origin: 'http://localhost:5173',
//     credentials: true
// }))
app.use(express.json())
app.use(morgan('dev'))
app.use('/todo', TodoRoutes)

export default app