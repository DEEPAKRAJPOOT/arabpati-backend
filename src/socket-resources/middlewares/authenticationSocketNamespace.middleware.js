import jwt from 'jsonwebtoken'
import config from '@src/configs/app.config'
import { TokenRequiredErrorType, UserNotExistsErrorType } from '@src/libs/errorTypes'
import Logger from '@src/libs/logger'
import { error } from 'winston'
import db from '@src/db/models'

export default async function authenticationSocketNamespaceMiddleWare (socket, next) {
  try {
    const accessToken = socket.handshake.headers.cookie.split('accessToken=')[1]
    if (!accessToken) {
      next(TokenRequiredErrorType)
    }
    const payLoad = await jwt.verify(accessToken, config.get('jwt.tokenSecret'))

    // const isTokenExistInRedis = await socketServer.redisClient.get(`user:${payLoad.uuid}`)

    // if (isTokenExistInRedis !== accessToken) {
    //   return next(InvalidTokenErrorType)
    // }

    const findUser = await db.User.findOne({
      where:
    { userId: payLoad.id }
    })
    if (!findUser) {
      return next(UserNotExistsErrorType)
    }

    const operator = {}
    operator.userId = payLoad.id
    socket.operator = operator

    next()
  } catch (err) {
    Logger.error('Error in authenticationSocketMiddleware', {
      message: err.message,
      context: socket.handshake,
      exception: err
    })
    return next(error)
  }
}
