import { Router, Express  } from 'express'
import { getCategories, getCategoryById, addCategory, deleteCategory, editCategoryById, getCategorySeeds } from './category.controller'
const router = Router()

router.route('/').post(addCategory)
router.route('/').get(getCategories)
router.route('/:id').get(getCategoryById)
router.route('/:id').put(editCategoryById)
router.route('/:id').delete(deleteCategory)

export function categoryRoutes(app: Express){
    app.get('/api/v1/categories/seeds', getCategorySeeds)
    app.use('/api/v1/categories', router)
}