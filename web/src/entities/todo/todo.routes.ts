import { Router, Express } from 'express'
import { getTodos, getTodoById, addTodo, deleteTodo, editTodoById, getTodoSeeds } from './todo.controller'
const router = Router()

router.route('/').post(addTodo)
router.route('/').get(getTodos)
router.route('/:id').get(getTodoById)
router.route('/:id').put(editTodoById)
router.route('/:id').delete(deleteTodo)

export function todoRoutes(app: Express){
    app.get('/api/v1/todos/seeds', getTodoSeeds)
    app.use('/api/v1/todos', router)
}