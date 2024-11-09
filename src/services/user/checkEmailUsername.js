import { Errors } from "@src/errors/errorCodes"
import { AppError } from "@src/errors/app.error"
import db from '@src/db/models'
import ajv from '@src/libs/ajv'
import { getOne } from '../helper/crud'
import ServiceBase from '@src/libs/serviceBase'
import { SUCCESS_MSG } from '@src/utils/success'

const schema = {
  type: 'object',
  properties: {
    username: {
      type: ['string', 'null']
    },
    email: {
      type: ['string', 'null']
    }
  }
}

const constraints = ajv.compile(schema)

export class CheckUniqueEmailUsername extends ServiceBase {
  get constraints () {
    return constraints
  }

  static async run () {
    let { email, username } = this.args

    try {
      if (email) {
        email = email.toLowerCase()
        const emailCheck = await getOne({
          model: db.User,
          data: { email },
          attributes: ['email']
        })

        if (emailCheck) throw new AppError(Errors.EMAIL_ALREADY_EXISTS)
      }

      if (username) {
        const usernameCheck = await getOne({
          model: db.User,
          data: { username },
          attributes: ['username']
        })

        if (usernameCheck) throw new AppError(Errors.USER_NAME_EXISTS)
      }

      return { checkUniqueConstraint: true, message: SUCCESS_MSG.GET_SUCCESS }
    } catch (error) {
      this.addError('InternalServerErrorType', error)
    }
  }
}
