import jwt from 'jsonwebtoken'
import config from '@src/configs/app.config'
import { JWT_TOKEN_TYPES } from '@src/utils/constant'
import Redis from '@src/libs/redisClient'

export const createAccessToken = async (user) => {
    console.log(config.get('jwt.tokenExpiry'), typeof(config.get('jwt.tokenExpiry')))
    const accessToken = jwt.sign({
        userId: user.userId,
        username: user.username,
        type: JWT_TOKEN_TYPES.LOGIN
    },
        config.get('jwt.tokenSecret'), {
        expiresIn: config.get('jwt.tokenExpiry') * 100
    })
    await Redis.client.set(`${user.userId}:ACCESS_TOKEN`, accessToken, 'EX', config.get('jwt.tokenExpiry'))
    return accessToken
}