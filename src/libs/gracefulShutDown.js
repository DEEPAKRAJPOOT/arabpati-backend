import db from '@src/db/models'
import RedisClient from '@src/libs/redisClient'
import { Logger } from './logger'

export default async function gracefulShutDown(signal) {

  try {
    // console.log(db.sequelize, ":---")
    await db.sequelize.close()
    await Promise.all([
      RedisClient.client.quit(),
      RedisClient.publisherClient.quit(),
      RedisClient.subscriberClient.quit(),
    ])
    Logger.custom('verbose', `Received ${signal}`)
  } catch (error) {
    console.log(error)
    Logger.error('Error occurred while closing the Database server connection', { message: error })
  }
  process.exit(0)
}
