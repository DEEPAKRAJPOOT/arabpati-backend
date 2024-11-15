import { Errors } from '@src/errors/errorCodes'
import { AppError } from '@src/errors/app.error'
import db from '@src/db/models'
import BaseHandler from '@src/libs/serviceBase'

export class GetUserDetailsService extends BaseHandler {
  static async run () {
    const userId = this.args.userId
    try {
      const user = await db.User.findOne({
        where: { userId },
        attributes: ['userId', 'username', 'firstName', 'lastName', 'createdAt', 'dateOfBirth', 'referralCode'],
        include: [{
          model: db.Wallet,
          attributes: ['amount', 'walletId', 'isPrimary'],
          include: {
            model: db.Currency,
            attributes: ['code']
          }
        }],
        order: [[{ model: db.Wallet }, 'isPrimary', 'DESC']] // Place the order outside the include
      })
      if (!user) return new AppError(Errors.USER_NOT_EXISTS)

      return user
    } catch (error) {
      this.handleError(error)
    }
  }
}
