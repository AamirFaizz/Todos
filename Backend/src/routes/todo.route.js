
import Router from 'express'
import { createTodos, getAllTodos, deleteTodos, updateTodos } from '../controllers/todo.controller.js'
const router = Router()

router.post('/createtodo', createTodos)
router.get('/gettodo', getAllTodos)
router.delete('/deletetodo/:id', deleteTodos)
router.patch('/updatetodo/:id', updateTodos)

export default router