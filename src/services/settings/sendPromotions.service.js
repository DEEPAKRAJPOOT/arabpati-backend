import db from '@src/db/models'
import ajv from '@src/libs/ajv'
import ServiceBase from '@src/libs/serviceBase'
// import bot from '@src/libs/telegramBot'

const constraints = ajv.compile({
    type: 'object',
    properties: {
        image: { type: 'string' },
        content: { type: 'string' }
    },
    required: ['image', 'content']
})

export class SendPromotionsService extends ServiceBase {
    get constraints() {
        return constraints
    }

    async run() {
        const { image, content } = this.args

        try {
            // const users = await db.User.findAll({ attributes: ['telegramId'] })
            // for (const user of users) {
            //     await bot.telegram.sendPhoto(user.telegramId, image, { caption: content })
            // }

            const users = await db.User.findAll({ attributes: ['telegramId'] })
            const sendMessages = users.map((user) => {
                // return bot.telegram.sendPhoto(user.telegramId, image, { caption: content, parse_mode: 'HTML' })
            })

            await Promise.all(sendMessages)


            return { success: true }
        }
        catch (error) {
            this.addError('InternalServerErrorType', error)
        }
    }
}

