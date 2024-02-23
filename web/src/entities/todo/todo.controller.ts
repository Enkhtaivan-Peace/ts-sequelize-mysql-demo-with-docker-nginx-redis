import { Request, Response } from 'express'
import asyncHandler from 'express-async-handler'
import { prepareRequest } from '../../common/request/request.utils'
import { deleteModel, getModel, getModels, saveModel, updateModel } from '../../utils/crud'
import { createRandomTodos } from '../../utils/seed'
import { Todo } from './todo.model'

export const  getTodos = asyncHandler(async (req: Request, res: Response): Promise<any> => {
    const queryOBJ = { ...req.query }
    const { query, paginate } = await prepareRequest(queryOBJ, Todo)
    console.log('aaaa', query)
    const { data, success, statusCode, message } = await getModels(Todo, query)
    const responseData = {
        success,
        message,
        // statusCode,
        data,
        paginate
    }
    return res.status(statusCode).json(responseData)
})

export const getTodoById = asyncHandler(async (req: Request, res: Response): Promise<any> => {
    const { id } = req.params
    const where = { where: { id } }
    const { data, success, statusCode } = await getModel(Todo, where)
    const message = success ? 'Todo дэлгэрэнгүй' : 'Todo дэлгэрэнгүйг авахад алдаа гарлаа!'
    const responseData = { success, message, data }
    return res.status(statusCode).json(responseData)
})

export const addTodo = asyncHandler(async (req: Request, res: Response): Promise<any> => {
    const newTodo = req.body
    const { data, success, statusCode } = await saveModel(Todo, newTodo)
    const message = success ? 'Todo амжилттай нэмлээ!' : 'Todo нэмэх үйлдэл амжилтгүй!'
    const responseData = {
        data,
        message,
        success,
        statusCode,
    }
    return res.status(statusCode).json(responseData)
})

export const editTodoById = asyncHandler(async (req: Request, res: Response): Promise<any> => {
    const { id } = req.params
    const where = { where: { id } }
    const editedTodo = { ...req.body }
    const { success, statusCode } = await updateModel(Todo, where, editedTodo)
    const message = success ? 'Todo засагдлаа!' : 'Todo засахад алдаа гарлаа!'
    const responseData = { success, message }
    return res.status(statusCode).json(responseData)
})

export const deleteTodo = asyncHandler(async (req: Request, res: Response): Promise<any> => {
    const { id } = req.params
    const where = { where: { id } }
    const { success, statusCode } = await deleteModel(Todo, where)
    const message = success ? 'Todo устгагдлаа!' : 'Todo устгахад алдаа гарлаа!'
    const responseData = {
        success,
        statusCode,
        message
    }
    return res.status(200).json(responseData)
})

export async function getTodoSeeds(req: Request, res: Response): Promise<Response> {
    const todoSeeds = createRandomTodos(100)
    return res.status(200).json(todoSeeds)
}