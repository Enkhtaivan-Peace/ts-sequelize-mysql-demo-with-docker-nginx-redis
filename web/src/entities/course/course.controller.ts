import { Request, Response } from 'express'
import { prepareRequest } from '../../common/request/request.utils'
import { deleteModel, getModel, getModels, saveModel, updateModel } from '../../utils/crud'
import { createRandomCourses } from '../../utils/seed'
import { slugger } from '../../utils/string'
import { Course } from './course.model'

export async function getCourses(req: Request, res: Response): Promise<Response> {
    const queryOBJ = { ...req.query }
    const { query, paginate } = await prepareRequest(queryOBJ, Course)
    const { data, success, statusCode, message } = await getModels(Course, query)
    const responseData = {
        success,
        message,
        // statusCode,
        data,
        paginate
    }
    return res.status(statusCode).json(responseData)
}

export async function getCourseById(req: Request, res: Response): Promise<Response> {
    const { id } = req.params
    const where = { where: { id } }
    const { data, success, statusCode } = await getModel(Course, where)
    const message = success ? 'Курс хичээлийн дэлгэрэнгүй' : 'Курс хичээлийн дэлгэрэнгүйг авахад алдаа гарлаа!'
    const responseData = { success, message, data }
    return res.status(statusCode).json(responseData)
}

export async function addCourse(req: Request, res: Response): Promise<Response> {
    const newCourse = req.body
    const { data, success, statusCode } = await saveModel(Course, newCourse)
    const message = success ? 'Курс хичээл амжилттай нэмлээ!' : 'Курс хичээл нэмэх үйлдэл амжилтгүй!'
    const responseData = {
        data,
        message,
        success,
        statusCode,
    }
    return res.status(statusCode).json(responseData)
}

export async function editCourseById(req: Request, res: Response): Promise<Response> {
    const { id } = req.params
    const where = { where: { id } }
    const slug = slugger(req.body.name)
    const editedCourse = { ...req.body, slug }
    const { success, statusCode } = await updateModel(Course, where, editedCourse)
    const message = success ? 'Курс хичээл засагдлаа!' : 'Курс хичээлийг засахад алдаа гарлаа!'
    const responseData = { success, message }
    return res.status(statusCode).json(responseData)
}

export async function deleteCourse(req: Request, res: Response): Promise<Response> {
    const { id } = req.params
    const where = { where: { id } }
    const { success, statusCode } = await deleteModel(Course, where)
    const message = success ? 'Курс хичээл устгагдлаа!' : 'Курс хичээлийг устгахад алдаа гарлаа!'
    const responseData = {
        success,
        statusCode,
        message
    }
    return res.status(200).json(responseData)
}

export async function getCourseSeeds(req: Request, res: Response): Promise<Response> {
    const courseSeeds = createRandomCourses(100)
    return res.status(200).json(courseSeeds)
}