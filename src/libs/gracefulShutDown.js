import db from '@src/db/models'
import RedisClient from '@src/libs/redisClient'
import Logger from './logger'
import bot from './telegramBot'

export default async function gracefulShutDown (signal) {

  try {
    await db.sequelize.close()
    await Promise.all([
      RedisClient.client.quit(),
      bot.stop(),
      RedisClient.publisherClient.quit(),
      RedisClient.subscriberClient.quit(),
    ])
    Logger.custom('verbose', `Received ${signal}`)
  } catch (error) {
    Logger.error('Error occurred while closing the Database server connection', { message: error })
  }
  process.exit(0)
}
