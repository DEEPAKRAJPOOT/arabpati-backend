import { Errors } from "@src/errors/errorCodes"
import { AppError } from "@src/errors/app.error"
import db from '@src/db/models'
import ajv from '@src/libs/ajv'
import ServiceBase from '@src/libs/serviceBase'

const schema = {
  type: 'object',
  properties: { userId: { type: 'number' } },
  required: ['userId']
}

const constraints = ajv.compile(schema)

export class GetUserDetailsService extends ServiceBase {
  get constraints() {
    return constraints
  }

  async run() {
    const userId = this.args.userId
    try {
      const user = await db.User.findOne({
        where: { userId },
        attributes: ['userId', 'username', 'firstName', 'lastName', 'telegramId', 'createdAt', 'locale', 'dateOfBirth', 'referralCode'],
        include: [{
          model: db.Wallet,
          attributes: ['amount', 'walletId', 'isPrimary'],
          include: {
            model: db.Currency,
            attributes: ['code']
          },
        }],
        order: [[{ model: db.Wallet }, 'isPrimary', 'DESC']] // Place the order outside the include
      })
      if (!user) throw new AppError(Errors.USER_NOT_EXISTS)

      return user
    } catch (error) {
      this.addError('InternalServerErrorType', error)
    }
  }
}
