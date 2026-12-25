
import express from 'express'
import cors from 'cors'
import TodoRoutes from './routes/todo.route.js'
import morgan from 'morgan'
import path from 'path'

const app = express()

app.use(express.json())
app.use(morgan('dev'))

const publicDir = path.join(import.meta.dirname, '../public')

app.use(express.static(publicDir))
app.use(cors())
app.use('/todo', TodoRoutes)

app.use('/{*any}', (req, res) => {
    res.sendFile(path.join(publicDir, 'index.html'))
})

export default app