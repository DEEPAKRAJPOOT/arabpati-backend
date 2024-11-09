import { Errors } from "@src/errors/errorCodes"
import { AppError } from "@src/errors/app.error"
import { Op } from 'sequelize'
import Jwt from 'jsonwebtoken'

import ajv from '@src/libs/ajv'
import db from '@src/db/models'
import config from '@src/configs/app.config'
import { SUCCESS_MSG } from '@src/utils/success'
import ServiceBase from '@src/libs/serviceBase'
import { getOne, updateEntity } from '../helper/crud'
import { EMAIL_SUBJECTS, EMAIL_TEMPLATE_TYPES } from '@src/utils/constant'
import { sendEmail } from '../helper/email'

const schema = {
  type: 'object',
  properties: {
    email: { type: 'string' },
    origin: { type: ['string', 'null'] }
  },
  required: ['email']
}

const constraints = ajv.compile(schema)

export class ForgetPasswordService extends ServiceBase {
  get constraints () {
    return constraints
  }

  static async run () {
    let { email, origin } = this.args
    const transaction = this.context.sequelizeTransaction

    try {
      const checkUserExist = await getOne({
        model: db.User,
        data: { [Op.or]: { email: email.toLowerCase(), username: email } },
        attributes: ['userId', 'email', 'isEmailVerified', 'uniqueId', 'locale', 'username'],
        transaction
      })

      if (!checkUserExist) throw new AppError(Errors.EMAIL_NOT_EXISTS)
      if (!checkUserExist.isEmailVerified) throw new AppError(Errors.EMAIL_NOT_VERIFIED)

      const newPasswordKey = Jwt.sign({
        userId: checkUserExist.uniqueId
      }, config.get('jwt.resetPasswordKey'), { expiresIn: config.get('jwt.tokenExpiry') })

      if (!origin) origin = config.get('app.userFrontendUrl')

      const forgetPasswordEmailSent = await sendEmail({
        user: checkUserExist,
        emailTemplate: EMAIL_TEMPLATE_TYPES.RESET_PASSWORD,
        data: {
          link: `${origin}/reset-password?newPasswordKey=${newPasswordKey}`,
          subject: EMAIL_SUBJECTS[checkUserExist.locale].reset || EMAIL_SUBJECTS.EN.reset
        },
        message: SUCCESS_MSG.RESET_PASSWORD_EMAIL
      })

      if (forgetPasswordEmailSent.message.status === 200) {
        await updateEntity({
          model: db.UserDetails,
          data: { newPasswordKey, newPasswordRequested: new Date() },
          values: { userId: checkUserExist.userId },
          transaction
        })
      }

      return { forgetPasswordEmailSent, message: SUCCESS_MSG.CREATE_SUCCESS }
    } catch (error) {
      this.addError('InternalServerErrorType', error)
    }
  }
}
