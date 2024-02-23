// @/connection.ts
import { Sequelize } from 'sequelize-typescript'
import dotenv from 'dotenv'
import { Todo } from '../../entities/todo/todo.model'
import { Course } from '../../entities/course/course.model'
import { User } from '../../entities/user/user.model'
import { Admin } from '../../entities/admin/admin.model'
import { Category } from '../../entities/category/category.model'

dotenv.config()
const connection = new Sequelize({
    dialect: 'mysql',
    host: process.env.HOST,
    username: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    logging: false,
    models: [ User, Admin, Category ,Course, Todo ],
    pool: {
        max: 10,
        min: 0,
        acquire: 60000,
        idle: 10000
    }
})

export default connection