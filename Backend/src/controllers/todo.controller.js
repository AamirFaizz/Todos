
import todoModel from '../models/todo.model.js'

export async function createTodos(req, res) {
    try {
        const { title, description } = req.body

        const isAlreadyExists = await todoModel.findOne({ $or: [{ title }, { description }] })

        if (isAlreadyExists) {
            return res.status(401).json({
                message: 'todo already exists',
                success: false
            })
        }

        const todo = await todoModel.create({ title, description })

        res.status(201).json({
            success: true,
            message: 'Todo Created Successfully',
            todo: {
                title: todo.title,
                description: todo.description
            }
        })
    } catch (error) {
        return res.status(401).json({
            message: 'Forbiden Content',
            success: false
        })
    }
}

export async function getAllTodos(req, res) {
    try {
        const todos = await todoModel.find()

        res.status(200).json({
            success: true,
            message: 'Todo Fetched Successfully',
            todos
        })
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: 'Forbiden'
        })
    }
}

export async function deleteTodos(req, res) {
    try {
        const todo = await todoModel.findByIdAndDelete(req.params.id)

        if (!todo) {
            return res.status(401).json({
                success: false,
                message: 'todo not found'
            })
        }

        res.status(200).json({
            success: true,
            message: 'todo delete successfully',
            todo: {
                title: todo.title,
                description: todo.description
            }
        })
    } catch (error) {
        return res.status(401).json({
            success: false,
            message: 'server error'
        })
    }
}

export async function updateTodos(req, res) {
    try {
        const { title, description } = req.body
        const todo = await todoModel.findByIdAndUpdate(req.params.id, { title, description },
            { returnDocument: 'after' })

        if (!todo) {
            return res.status(401).json({
                success: false,
                message: 'invalid user'
            })
        }

        return res.status(200).json({
            success: true,
            message: 'Todos Updates successfully',
            todo
        })

    } catch (error) {
        return res.status(401).json({
            success: false,
            message: 'update failed'
        })
    }
}