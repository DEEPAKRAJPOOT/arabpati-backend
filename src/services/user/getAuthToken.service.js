import { Errors } from "@src/errors/errorCodes"
import { AppError } from "@src/errors/app.error"
import db from '@src/db/models';
import { createAccessToken } from '@src/helpers/authentication.helpers';
import ajv from '@src/libs/ajv';
import ServiceBase from '@src/libs/serviceBase';
import { comparePassword } from "@src/utils/common";

const schema = {
  type: 'object',
  properties: {
    username: { type: 'string' },
    password: { type: 'string' },
  },
  required: ['username', 'password']
};

const constraints = ajv.compile(schema)

export class GetAuthTokenService extends ServiceBase {
  get constraints() {
    return constraints
  }

  static async run() {
    const { username, password } = this.args
    try {
      const user = await db.User.findOne({
        where: { username },
        attributes: ['userId', 'username', 'firstName', 'lastName', 'password', 'createdAt', 'referralCode'],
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
      if (!user) return new AppError(Errors.USER_NOT_EXISTS)
      if (!await comparePassword(password, user.password)) return new AppError(Errors.WRONG_PASSWORD_ERROR)
      const accessToken = await createAccessToken(user)

      return { user, accessToken }
    } catch (error) {
      this.handleError(error)
    }
  }
}
