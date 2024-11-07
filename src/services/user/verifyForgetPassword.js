import Jwt from 'jsonwebtoken'

import db from '@src/db/models'
import ajv from '@src/libs/ajv'
import config from '@src/configs/app.config'
import { SUCCESS_MSG } from '@src/utils/success'
import ServiceBase from '@src/libs/serviceBase'
import { encryptPassword } from '@src/utils/common'
import { getOne, updateEntity } from '../helper/crud'

const schema = {
  type: 'object',
  properties: {
    newPasswordKey: { type: 'string' },
    password: {
      type: ['string', 'null']
    },
    uuid: {
      type: ['string', 'null']
    }
  },
  required: ['newPasswordKey']
}

const constraints = ajv.compile(schema)

export class VerifyForgetPasswordService extends ServiceBase {
  get constraints () {
    return constraints
  }

  async run () {
    let { newPasswordKey, password, uuid } = this.args
    let newPasswordKeyData

    try {
      try {
        newPasswordKeyData = Jwt.verify(newPasswordKey, config.get('jwt.resetPasswordKey'))

        if (!newPasswordKeyData) return this.addError('ResetPasswordTokenErrorType')
        if (!password && !uuid) return { tokenValid: true, uuid: newPasswordKeyData.userId, newPasswordKey, message: 'Reset your password' }

        uuid = newPasswordKeyData.userId
      } catch (error) {
        return this.addError('ResetPasswordTokenErrorType', error)
      }

      const userData = await db.User.findOne({
        where: { uniqueId: newPasswordKeyData.userId },
        attributes: ['userId', 'uniqueId'],
        include: {
          model: db.UserDetails,
          as: 'userDetails',
          where: { newPasswordKey },
          required:true
        }
      })

      if (!userData?.userDetails) return this.addError('ResetPasswordTokenErrorType')
      if (!userData) return this.addError('UserNotExistsErrorType')
      if (uuid !== newPasswordKeyData.userId) return this.addError('ResetPasswordTokenErrorType')

      await updateEntity({
        model: db.User,
        data: { password: encryptPassword(password) },
        values: { uniqueId: newPasswordKeyData.userId },
      })
      await updateEntity({
        model: db.UserDetails,
        data: { newPasswordKey: '' },
        values: { userId: userData.userId },
      })

      return { success: true, message: SUCCESS_MSG.PASSWORD_RESET }
    } catch (error) {
      this.addError('InternalServerErrorType', error)
    }
  }
}
