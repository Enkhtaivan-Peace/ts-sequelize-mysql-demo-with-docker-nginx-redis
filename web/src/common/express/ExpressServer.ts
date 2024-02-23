import express, { Express } from 'express'
import http, { Server as HttpServer } from 'http'
import { start } from './core'
import { cache } from '../cache/redis'
import file from '../file/file'
import logger from '../logger/morgan'
import globalCors from '../cors/cors'
import request from '../request/request'
import cookie from '../cookie/cookie'
import securities from '../security/security'
import { categoryRoutes } from '../../entities/category/category.routes'
import { courseRoutes } from '../../entities/course/course.routes'
import { userRoutes } from '../../entities/user/user.routes'
import { adminRoutes } from '../../entities/admin/admin.routes'
import { error } from '../error/error'
import { todoRoutes } from '../../entities/todo/todo.routes'

export class ExpressServer {
    private app: Express
    private httpServer: HttpServer
    private port: number | string

    constructor(port: number | string) {
        this.app = express()
        this.httpServer = http.createServer(this.app)
        this.port = port
        this.middlewares()
        this.allApis()
        this.errorHandlers()
    }

    public getHttpServer():HttpServer {
        return this.httpServer
    }

    public startServer(): void {
        void start(this.httpServer, this.port)
    }

    public middlewares() {
        cache()
        file(this.app, express)
        logger(this.app)
        globalCors(this.app)
        request(this.app)
        cookie(this.app)
        securities(this.app)
    }

    public allApis() {
        todoRoutes(this.app)
        categoryRoutes(this.app)
        courseRoutes(this.app)
        userRoutes(this.app)
        adminRoutes(this.app)
    }

    public errorHandlers() {
        //errors
        // apis - ийн дараа error middleware - ийг тавьж өгөх хэрэгтэй
        error(this.app)
    }
}