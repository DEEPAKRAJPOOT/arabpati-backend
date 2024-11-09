import { Errors } from "@src/errors/errorCodes"
import { AppError } from "@src/errors/app.error"
import db from '@src/db/models'
import ajv from '@src/libs/ajv'
import ServiceBase from '@src/libs/serviceBase'
import { isOver18 } from '@src/utils/common'

const schema = {
  type: 'object',
  properties: {
    userId: { type: 'number' },
    dateOfBirth: { type: ['string', 'null'] },
    // user: { type: 'object' },
    // firstName: { type: ['string', 'null'], maxLength: 50, minLength: 3 },
    // lastName: { type: ['string', 'null'], maxLength: 50 },
    // phone: { type: ['string', 'null'], pattern: '^[0-9]{0,12}$' },
    // phoneCode: { type: ['string', 'null'], minLength: 2, maxLength: 5, pattern: '^[+][0-9]+$' },
    // gender: {
    //   enum: ['Female', 'Male', 'F', 'M', 'Not to say', 'Other', 'null']
    // },
    // username: { type: ['string', 'null'], pattern: '^[A-Za-z][A-Za-z0-9_]{2,49}$' },
    // countryCode: { type: ['string', 'null'], minLength: 2, maxLength: 8 }
  },
  required: ['userId', 'dateOfBirth']
}

const constraints = ajv.compile(schema)

export class UpdateUserService extends ServiceBase {
  get constraints() {
    return constraints
  }

  async run() {
    let { userId, dateOfBirth } = this.args
    const transaction = this.context.sequelizeTransaction
    try {
      if (isOver18(dateOfBirth)) throw new AppError(Errors.AGE_IS_BELOW18)
      const user = await db.User.findOne({
        where: { userId },
        transaction
      })

      await user.set({ dateOfBirth: new Date(dateOfBirth) }).save({ transaction })

      return { success: true }
    } catch (error) {
      this.addError('InternalServerErrorType', error)
    }
  }
}
