import db from '@src/db/models'
// import Logger from '@src/libs/logger'
import { AppError } from '@src/errors/app.error'
import { Errors } from '@src/errors/errorCodes'
import BaseHandler from '@src/libs/serviceBase'
import ShortUniqueId from 'short-unique-id'
import { AddReferralBonusService } from '../bonus/addReferralBonus'
import { encryptPassword } from '@src/utils/common'
import { createAccessToken } from '@src/helpers/authentication.helpers'

export class UserSignUpService extends BaseHandler {
  static async run () {
    const { firstName, lastName, language, username, password, referralCode } = this.args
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
        attributes: ['code']
      })).map((obj) => ({
        code: obj.code
      }))

      const walletObjects = currencies.map(currency => ({
        currencyCode: currency.code,
        balance: 0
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
          userWallet: walletObjects
        },
        {
          include: { model: db.Wallet, as : 'userWallet' },
          transaction
        })
      if (referralCode && refParentId) await AddReferralBonusService.execute({ user, transaction })
      delete user.dataValues.password
      const accessToken = await createAccessToken(user)
      user.dataValues.token = accessToken
      return { user }
    } catch (error) {
      // console.log(error)
      Logger ("User signup error ", { message: error })
      return this.handleError(error)
    }
  }
}
