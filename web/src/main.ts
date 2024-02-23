import { RedisService } from './common/cache/redis'
import { ExpressServer } from './common/express/ExpressServer'
import { SocketService } from './common/socket/SocketService'
import { Server as HttpServer} from 'http'

const port = process.env.PORT
new RedisService()
const expressServer = new ExpressServer(port!)
const app: HttpServer = expressServer.getHttpServer()

new SocketService(app)
expressServer.startServer()