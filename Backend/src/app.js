
import express from 'express'
import cors from 'cors'
import TodoRoutes from './routes/todo.route.js'
import morgan from 'morgan'
import path from 'path'

const app = express()

app.use(express.json())
app.use(morgan('dev'))

const publicDir = path(express.static(path.join(import.meta.dirname, '../public')))

app.use(cors())
app.use('/todo', TodoRoutes)

app.use('/{*any}', (req, res) => {
    res.sendFile(path.join(__dirname, '../public/index.html'))
})

export default app