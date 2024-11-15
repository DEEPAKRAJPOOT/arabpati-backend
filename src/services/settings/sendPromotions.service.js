import db from '@src/db/models'
import ServiceBase from '@src/libs/serviceBase'
// import bot from '@src/libs/telegramBot'

export class SendPromotionsService extends ServiceBase {
  async run () {
    // const { image, content } = this.args

    try {
      // const users = await db.User.findAll({ attributes: ['telegramId'] })
      // for (const user of users) {
      //     await bot.telegram.sendPhoto(user.telegramId, image, { caption: content })
      // }

      const users = await db.User.findAll({ attributes: ['telegramId'] })
      const sendMessages = users.map((user) => {
        return {} // edited
        // return bot.telegram.sendPhoto(user.telegramId, image, { caption: content, parse_mode: 'HTML' })
      })

      await Promise.all(sendMessages)

      return { success: true }
    } catch (error) {
      this.addError('InternalServerErrorType', error)
    }
  }
}
