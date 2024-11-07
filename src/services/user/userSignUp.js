import db from '@src/db/models'
import ajv from '@src/libs/ajv'
import Logger from '@src/libs/logger'
import ServiceBase from '@src/libs/serviceBase'
import ShortUniqueId from 'short-unique-id'
import { AddReferralBonusService } from '../bonus/addReferralBonus'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    firstName: { type: 'string', maxLength: 50 },
    lastName: { type: 'string', maxLength: 50 },
    telegramId: { type: 'number' },
    language: { type: 'string', default: 'EN' },
    username: { type: 'string' },
    // referralCode: { type: 'string' },
    referralCode: { type: ['string', 'null'] }
  },
  required: ['telegramId']
})

export class UserSignUpService extends ServiceBase {
  get constraints() {
    return constraints
  }

  async run() {
    let { firstName, lastName, language, username, telegramId, referralCode } = this.args
    let refParentId
    const transaction = await db.sequelize.transaction()
    try {
      const checkUsername = await db.User.findOne({
        where: { telegramId: String(telegramId) },
        attributes: ['username', 'userId'],
        transaction
      })
      if (checkUsername) return

      const currencies = (await db.Currency.findAll({
        where: { isActive: true },
        attributes: ['currencyId', 'isPrimary']
      })).map((obj) => ({
        currencyId: obj.currencyId,
        isPrimary: obj.isPrimary
      }))

      const walletObjects = currencies.map(currency => ({
        currencyId: currency.currencyId,
        isPrimary: currency.isPrimary,
        amount: 0,
        nonCashAmount: 0,
        winningAmount: 0
      }))

      if (referralCode) {
        const refUser = await db.User.findOne({
          where: { referralCode },
          attributes: ['userId']
        })
        refParentId = refUser?.userId
      }
      const uid = new ShortUniqueId({ length: 12 })
      const createUser = await db.User.create(
        {
          telegramId,
          firstName,
          lastName,
          username,
          refParentId,
          referralCode: uid.rnd(),
          isEmailVerified: false,
          locale: language,
          Wallets: walletObjects,
        },
        {
          include: { model: db.Wallet },
          transaction
        })
      if (referralCode && refParentId) await AddReferralBonusService.execute({ user: createUser, transaction })

      await transaction.commit()
      return { createUser }
    } catch (error) {
      console.log(error)
      Logger.error("User signup error ", { message: error })
      await transaction.rollback()
      this.addError('InternalServerErrorType', error)
    }
  }
}
