import { Errors } from "@src/errors/errorCodes"
import { AppError } from "@src/errors/app.error"
import db from '@src/db/models';
import { createAccessToken } from '@src/helpers/authentication.helpers';
import ajv from '@src/libs/ajv';
import ServiceBase from '@src/libs/serviceBase';

const schema = {
  type: 'object',
  properties: {
    // query_id: { type: 'string' },
    // user: {
    //   type: 'object',
    //   properties: {
    //     first_name: { type: 'string' },
    //     last_name: { type: 'string' },
    //     telegramId: { type: 'string' },
    //     language_code: { type: 'string' },
    //     allows_write_to_pm: { type: 'boolean' }
    //   },
    //   // required: ['id', 'first_name', 'language_code', 'allows_write_to_pm']
    // },
    telegramId: { type: ['string', 'number'] },
  }
};

const constraints = ajv.compile(schema)

export class GetAuthTokenService extends ServiceBase {
  get constraints() {
    return constraints
  }

  async run() {
    // const webData = this.args.webData
    const telegramId = this.args.telegramId
    try {
      const user = await db.User.findOne({
        where: { telegramId },
        attributes: ['userId', 'username', 'firstName', 'lastName', 'telegramId', 'createdAt', 'locale', 'referralCode'],
        include: {
          model: db.Wallet,
          attributes: ['amount', 'walletId'],
          include: {
            model: db.Currency,
            attributes: ['code']
          }
        },
        order: [[{ model: db.Wallet }, 'isPrimary', 'DESC']]
      })
      if (!user) throw new AppError(Errors.USER_NOT_EXISTS)
      const accessToken = await createAccessToken(user)

      return { user, accessToken }
    } catch (error) {
      this.addError('InternalServerErrorType', error)
    }
  }
}
