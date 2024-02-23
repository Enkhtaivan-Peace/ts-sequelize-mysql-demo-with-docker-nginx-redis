import { Request, Response } from 'express'
import { createRandomCategories } from '../../utils/seed'
import { Category } from './category.model'

export async function getCategories(req: Request, res: Response): Promise<Response>  {
    const allDogs: Category[] = await Category.findAll()
    return res.status(200).json(allDogs)
}

export async function getCategoryById(req: Request, res: Response): Promise<Response> {
    const { id } = req.params
    const dog: Category | null = await Category.findByPk(id)
    return res.status(200).json(dog)
}

export async function addCategory(req: Request, res: Response): Promise<Response>  {
    const dog: Category = await Category.create({ ...req.body })
    return res.status(201).json(dog)
}

export async function editCategoryById(req: Request, res: Response): Promise<Response>  {
    const { id } = req.params
    await Category.update({ ...req.body }, { where: { id } })
    const updatedDog: Category | null = await Category.findByPk(id)
    return res.status(200).json(updatedDog)
}

export async function deleteCategory(req: Request, res: Response): Promise<Response> {
    const { id } = req.params
    const deletedCategory: Category | null = await Category.findByPk(id)
    await Category.destroy({ where: { id } })
    return res.status(200).json(deletedCategory)
}

export async function getCategorySeeds(req:Request, res: Response):Promise<Response> {
    const catSeeds = createRandomCategories(12)
    return res.status(200).json(catSeeds)
}