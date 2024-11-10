import db from '@src/db/models'
import ajv from '@src/libs/ajv'
// import Logger from '@src/libs/logger'
import { AppError } from '@src/errors/app.error'
import { Errors } from '@src/errors/errorCodes'
import BaseHandler from '@src/libs/serviceBase'
import ShortUniqueId from 'short-unique-id'
import { AddReferralBonusService } from '../bonus/addReferralBonus'
import { encryptPassword } from '@src/utils/common'
import { createAccessToken } from '@src/helpers/authentication.helpers'

const constraints = ajv.compile({
  type: 'object',
  properties: {
    firstName: { type: 'string', maxLength: 50 },
    lastName: { type: 'string', maxLength: 50 },
    password: { type: 'string', minLength: 6 },
    language: { type: 'string', default: 'EN' },
    username: { type: 'string' },
    // referralCode: { type: 'string' },
    referralCode: { type: ['string', 'null'] }
  },
  required: ['username', 'password']
})

export class UserSignUpService extends BaseHandler {
  get constraints() {
    return constraints
  }

  static async run() {
    let { firstName, lastName, language, username, password, referralCode } = this.args
    let refParentId
    const transaction = await this.context.sequelizeTransaction
    try {
      const checkUsername = await db.User.findOne({
        where: { username },
        attributes: ['username', 'userId'],
        transaction
      })
      if (checkUsername) return new AppError(Errors.USER_ALREADY_EXISTS)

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
      const user = await db.User.create(
        {
          password: encryptPassword(password),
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
      if (referralCode && refParentId) await AddReferralBonusService.execute({ user, transaction })
      delete user.dataValues.password
      const accessToken = await createAccessToken(user)
      user.dataValues.token = accessToken
      return { user }
    } catch (error) {
      console.log(error)
      // Logger ("User signup error ", { message: error })
      this.handleError(error)
    }
  }
}
