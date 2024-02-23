import { Router, Express } from 'express'
import { getCourses, getCourseById, addCourse, deleteCourse, editCourseById, getCourseSeeds } from './course.controller'
const router = Router()

router.route('/').post(addCourse)
router.route('/').get(getCourses)
router.route('/:id').get(getCourseById)
router.route('/:id').put(editCourseById)
router.route('/:id').delete(deleteCourse)

export function courseRoutes(app: Express){
    app.get('/api/v1/courses/seeds', getCourseSeeds)
    app.use('/api/v1/courses', router)
}