import config from '@src/configs/app.config'
import db from '@src/db/models'
import { InvalidTokenErrorType } from '@src/libs/errorTypes'
import Logger from '@src/libs/logger'
import Redis from '@src/libs/redisClient'
import { JWT_TOKEN_TYPES } from '@src/utils/constant'
import Jwt from 'jsonwebtoken'


export async function isUserAuthenticated(req, res, next) {
  try {
    const accessToken = req.headers.authorization.split('Bearer ')[1]
    if (!accessToken) return next(InvalidTokenErrorType)

    const decodedToken = Jwt.verify(accessToken, config.get('jwt.tokenSecret'))
    if (decodedToken.type !== JWT_TOKEN_TYPES.LOGIN) return next(InvalidTokenErrorType)
    const token = await Redis.client.get(`${decodedToken.userId}:ACCESS_TOKEN`)
    if (token !== accessToken) return next(InvalidTokenErrorType)
    const user = await db.User.findOne({
      where: { userId: decodedToken.userId, isActive: true }
    })
    if (!user) next(InvalidTokenErrorType)
    req.body.userId = decodedToken.userId
    req.body.username = decodedToken?.username

    next()
  } catch (error) {
    Logger.error("isUserAuthenticated Error", { exeption: error})
    next(InvalidTokenErrorType)
  }
}
