import db from '@src/db/models'
import ajv from '@src/libs/ajv'
import { SUCCESS_MSG } from '@src/utils/success'
import ServiceBase from '@src/libs/serviceBase'
import { comparePassword, encryptPassword } from '@src/utils/common'
import { sendEmail } from '../helper/email'
import { EMAIL_SUBJECTS, EMAIL_TEMPLATE_TYPES } from '@src/utils/constant'

const schema = {
  type: 'object',
  properties: {
    password: {
      type: ['string', 'null']
    },
    newPassword: {
      type: ['string', 'null']
    },
    user: {
      type: ['object', 'null']
    }
  },
  required: ['newPassword', 'password', 'user']
}

const constraints = ajv.compile(schema)

export class ChangePasswordService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    const { newPassword, password, user } = this.args

    try {
      const userDetails = await db.User.findOne({
        where: { userId: user.userId },
        attributes: ['userId', 'isEmailVerified', 'email', 'locale', 'username'],
      })
      if (!userDetails) return this.addError('UserNotExistsErrorType')

      if (!(await comparePassword(password, user.password))) return this.addError('IncorrectPasswordErrorType')

      if(password === newPassword) return this.addError('CurrentAndNewPasswordSameErrorType')

      await user.set({ password: encryptPassword(newPassword) }).save()
     // await socketServer.redisClient.del(`user:${user.uniqueId}`)

      await sendEmail({
        user: userDetails,
        emailTemplate: EMAIL_TEMPLATE_TYPES.UPDATE_PASSWORD,
        data: { subject: (userDetails.locale) ? EMAIL_SUBJECTS[userDetails.locale].passwordUpdated || EMAIL_SUBJECTS.EN.passwordUpdated : EMAIL_SUBJECTS.EN.passwordUpdated },
        message: SUCCESS_MSG.EMAIL_SENT
      })

      return { success: true, message: SUCCESS_MSG.UPDATE_SUCCESS }
    } catch (error) {
      this.addError('InternalServerErrorType', error)
    }
  }
}
