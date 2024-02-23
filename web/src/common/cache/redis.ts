import * as redis from 'redis'

export const client = redis.createClient()

export class RedisService {
    private redis
    constructor() {
        this.redis = redis.createClient()
    }

    public getRedis() {
        return this.redis
    }
}



export function cache() {
    client.on('connect', () => {
        console.log('redis client connected')
    })

    client.on('error', (error) => {
        console.error('redis client error: ', error)
    })
}





